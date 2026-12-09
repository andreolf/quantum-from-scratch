/**
 * Mach-Zehnder interferometer lab.
 * A single photon meets a beam splitter, takes both arms, picks up a phase on one,
 * and recombines. Detector odds are cos²(φ/2) and sin²(φ/2).
 *
 * The diagram is drawn on an "optical table" and laid out from the canvas size,
 * so components and labels keep their spacing from 360px phones up to wide screens.
 */
export function mountMachZehnderLab(container) {
  const presentMode = new URLSearchParams(location.search).get('present') === '1';
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  container.innerHTML = `
    <div class="lab mz-lab ${presentMode ? 'present-mode' : ''}">
      ${presentMode ? '<div class="present-title">Mach-Zehnder Interferometer</div>' : ''}
      <div class="mz-stage">
        <canvas id="mz-canvas" role="img" aria-label="Mach-Zehnder interferometer: laser, two beam splitters, two mirrors, a phase shifter on the lower arm and two detectors"></canvas>
      </div>
      <div class="lab-controls mz-controls">
        <div class="control-row mz-slider-row">
          <label for="mz-phase-slider">Phase shift φ <span class="mz-phase-val"><span id="mz-phase">0</span>°</span></label>
          <input type="range" id="mz-phase-slider" class="mz-slider" min="0" max="360" step="1" value="0" />
          <div class="mz-ticks" aria-hidden="true"><span>0°</span><span>90°</span><span>180°</span><span>270°</span><span>360°</span></div>
        </div>
        <div class="mz-meters" aria-live="polite">
          <div class="mz-meter">
            <div class="mz-meter-head"><span>Detector D0</span><span id="mz-d0">100%</span></div>
            <div class="mz-meter-track"><div class="mz-meter-fill" id="mz-d0-bar"></div></div>
          </div>
          <div class="mz-meter">
            <div class="mz-meter-head"><span>Detector D1</span><span id="mz-d1">0%</span></div>
            <div class="mz-meter-track"><div class="mz-meter-fill" id="mz-d1-bar"></div></div>
          </div>
        </div>
        ${!presentMode ? '<button class="btn btn-small btn-quiet" id="mz-present">Present Mode</button>' : ''}
      </div>
    </div>
  `;

  const canvas = container.querySelector('#mz-canvas');
  const ctx = canvas.getContext('2d');
  const slider = container.querySelector('#mz-phase-slider');
  const YELLOW = '238, 255, 65';

  let width = 0, height = 0, L = null;
  let phase = 0;
  let t0 = performance.now();
  let rafId = null;

  function probs() {
    const a = (phase * Math.PI) / 180;
    return [Math.cos(a / 2) ** 2, Math.sin(a / 2) ** 2];
  }

  // Work out where everything goes for the current canvas size
  function layout() {
    const narrow = width < 480;
    const pad = Math.max(16, width * 0.04);
    const s = Math.max(16, Math.min(28, width * 0.045)); // component size
    const font = narrow ? 11 : 13;
    const srcW = Math.max(44, width * 0.11);
    const xL = pad + srcW + s * 1.6;                     // BS1 and M2 column
    const xR = width - pad - Math.max(70, width * 0.2);  // M1 and BS2 column
    const yT = pad + font * 2 + s * 2.6;                 // top arm (leaves room for D1 above)
    const yB = height - pad - font * 2.6;                // bottom arm (leaves room for labels)
    return {
      narrow, pad, s, font, srcW,
      src: { x: pad, y: yB },
      bs1: { x: xL, y: yB }, m2: { x: xL, y: yT },
      m1: { x: xR, y: yB }, bs2: { x: xR, y: yT },
      d0: { x: width - pad - s * 0.6, y: yT },
      d1: { x: xR, y: pad + font * 1.4 + s * 0.6 },
      ps: { x: (xL + xR) / 2, y: yB },
    };
  }

  function resizeCanvas() {
    const wrap = canvas.parentElement;
    width = Math.min(wrap.clientWidth, presentMode ? 900 : 760);
    height = Math.round(width < 480 ? width * 0.86 : width * 0.56);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    L = layout();
    draw(performance.now());
  }

  function table() {
    const g = ctx.createRadialGradient(width * 0.5, height * 0.45, 0, width * 0.5, height * 0.5, Math.max(width, height) * 0.75);
    g.addColorStop(0, '#191919');
    g.addColorStop(1, '#0a0a0a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);
    // Breadboard holes
    const step = L.narrow ? 18 : 24;
    ctx.fillStyle = 'rgba(255,255,255,0.045)';
    for (let x = step / 2; x < width; x += step) {
      for (let y = step / 2; y < height; y += step) {
        ctx.beginPath();
        ctx.arc(x, y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // A beam segment whose glow scales with how much light it carries
  function beam(a, b, intensity) {
    if (intensity < 0.003) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.setLineDash([4, 6]);
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      ctx.restore();
      return;
    }
    ctx.save();
    ctx.lineCap = 'round';
    ctx.globalCompositeOperation = 'lighter';
    const layers = [[14, 0.06], [8, 0.12], [4, 0.28], [1.6, 0.95]];
    for (const [w, a0] of layers) {
      ctx.strokeStyle = `rgba(${YELLOW}, ${a0 * Math.min(1, 0.25 + intensity)})`;
      ctx.lineWidth = w * (0.55 + 0.45 * intensity);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    ctx.restore();
  }

  // Photon packets travelling along a path, only drawn where light flows
  function photons(points, intensity, now, offset) {
    if (reduceMotion || intensity < 0.02) return;
    const segs = [];
    let total = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const len = Math.hypot(points[i + 1].x - points[i].x, points[i + 1].y - points[i].y);
      segs.push(len); total += len;
    }
    const speed = Math.max(60, width * 0.22); // px per second
    const gap = Math.max(46, width * 0.12);
    const shift = ((now - t0) / 1000 * speed + offset) % gap;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let d = shift; d < total; d += gap) {
      let rem = d, i = 0;
      while (i < segs.length && rem > segs[i]) { rem -= segs[i]; i++; }
      if (i >= segs.length) break;
      const p = points[i], q = points[i + 1], f = rem / segs[i];
      const x = p.x + (q.x - p.x) * f, y = p.y + (q.y - p.y) * f;
      const r = 7 * (0.5 + 0.5 * intensity);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255,255,240,${0.9 * intensity})`);
      g.addColorStop(0.4, `rgba(${YELLOW},${0.5 * intensity})`);
      g.addColorStop(1, `rgba(${YELLOW},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function beamSplitter(c, label, labelSide) {
    const s = L.s;
    ctx.save();
    ctx.translate(c.x, c.y);
    // glass cube
    const g = ctx.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(255,255,255,0.22)');
    g.addColorStop(1, 'rgba(255,255,255,0.05)');
    ctx.fillStyle = g;
    ctx.strokeStyle = 'rgba(255,255,255,0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(-s / 2, -s / 2, s, s, 3) : ctx.rect(-s / 2, -s / 2, s, s);
    ctx.fill(); ctx.stroke();
    // half-silvered diagonal coating
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-s / 2 + 2, s / 2 - 2); ctx.lineTo(s / 2 - 2, -s / 2 + 2); ctx.stroke();
    ctx.restore();
    tag(label, c, labelSide);
  }

  function mirror(c, angle, label, labelSide) {
    const s = L.s;
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(angle);
    const g = ctx.createLinearGradient(0, -4, 0, 4);
    g.addColorStop(0, '#f2f2f2');
    g.addColorStop(0.5, '#9a9a9a');
    g.addColorStop(1, '#5a5a5a');
    ctx.fillStyle = g;
    ctx.fillRect(-s * 0.7, -3, s * 1.4, 6);
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(-s * 0.7, 3, s * 1.4, 3);
    ctx.restore();
    tag(label, c, labelSide);
  }

  // Small label kept inside the canvas
  function tag(text, c, side) {
    ctx.save();
    ctx.font = `600 ${L.font}px Archivo, sans-serif`;
    ctx.fillStyle = '#9a9a9a';
    const w = ctx.measureText(text).width;
    const off = L.s * 0.9 + 4;
    let x = c.x, y = c.y;
    if (side === 'below') { y += off + L.font * 0.6; ctx.textAlign = 'center'; }
    if (side === 'above') { y -= off; ctx.textAlign = 'center'; }
    if (side === 'left') { x -= off; ctx.textAlign = 'right'; }
    if (side === 'right') { x += off; ctx.textAlign = 'left'; }
    // Inside the loop, tucked into the corner between the two beams
    if (side === 'inner-ur') { x += off * 0.75; y -= off * 0.75; ctx.textAlign = 'left'; }
    if (side === 'inner-ll') { x -= off * 0.75; y += off * 0.75; ctx.textAlign = 'right'; }
    if (ctx.textAlign === 'center') x = Math.min(width - 4 - w / 2, Math.max(4 + w / 2, x));
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function laser() {
    const { src, srcW, s } = L;
    const h = s * 1.1;
    ctx.save();
    const g = ctx.createLinearGradient(0, src.y - h / 2, 0, src.y + h / 2);
    g.addColorStop(0, '#3a3a3a');
    g.addColorStop(1, '#1e1e1e');
    ctx.fillStyle = g;
    ctx.strokeStyle = '#4a4a4a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(src.x, src.y - h / 2, srcW, h, 4) : ctx.rect(src.x, src.y - h / 2, srcW, h);
    ctx.fill(); ctx.stroke();
    // aperture glow
    const ax = src.x + srcW, ay = src.y;
    const ag = ctx.createRadialGradient(ax, ay, 0, ax, ay, s * 0.6);
    ag.addColorStop(0, `rgba(${YELLOW},0.9)`);
    ag.addColorStop(1, `rgba(${YELLOW},0)`);
    ctx.fillStyle = ag;
    ctx.beginPath(); ctx.arc(ax, ay, s * 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    tag(L.narrow ? 'Source' : 'Photon source', { x: src.x + srcW / 2, y: src.y }, 'below');
  }

  function phaseShifter() {
    const { ps, s } = L;
    const w = s * 0.7, h = s * 1.5;
    const k = phase / 360;
    ctx.save();
    ctx.fillStyle = `rgba(${YELLOW}, ${0.08 + 0.32 * k})`;
    ctx.strokeStyle = `rgba(${YELLOW}, ${0.5 + 0.5 * k})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(ps.x - w / 2, ps.y - h / 2, w, h, 3) : ctx.rect(ps.x - w / 2, ps.y - h / 2, w, h);
    ctx.fill(); ctx.stroke();
    ctx.font = `700 ${L.font + 2}px Archivo, sans-serif`;
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`φ = ${Math.round(phase)}°`, ps.x, ps.y - h / 2 - 6);
    ctx.restore();
  }

  function detector(c, name, p, labelSide) {
    const r = L.s * 0.62;
    ctx.save();
    // glow proportional to click probability
    if (p > 0.005) {
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, r * 3.2);
      g.addColorStop(0, `rgba(${YELLOW},${0.55 * p})`);
      g.addColorStop(1, `rgba(${YELLOW},0)`);
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(c.x, c.y, r * 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.fillStyle = '#141414';
    ctx.strokeStyle = p > 0.5 ? `rgb(${YELLOW})` : '#6a6a6a';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = `rgba(${YELLOW}, ${0.15 + 0.85 * p})`;
    ctx.beginPath(); ctx.arc(c.x, c.y, r * 0.45, 0, Math.PI * 2); ctx.fill();

    // Name and percentage, kept inside the canvas
    const pct = `${(p * 100).toFixed(1)}%`;
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${L.font}px Archivo, sans-serif`;
    const nameW = ctx.measureText(name + ' ').width;
    ctx.font = `600 ${L.font}px ui-monospace, Menlo, Consolas, monospace`;
    const pctW = ctx.measureText(pct).width;
    const total = nameW + pctW;
    let x, y;
    if (labelSide === 'below') { x = c.x - total / 2; y = c.y + r + L.font; }
    else { x = c.x + r + 8; y = c.y; }
    x = Math.min(width - 4 - total, Math.max(4, x));
    ctx.textAlign = 'left';
    ctx.font = `700 ${L.font}px Archivo, sans-serif`;
    ctx.fillStyle = '#fff';
    ctx.fillText(name, x, y);
    ctx.font = `600 ${L.font}px ui-monospace, Menlo, Consolas, monospace`;
    ctx.fillStyle = `rgb(${YELLOW})`;
    ctx.fillText(pct, x + nameW, y);
    ctx.restore();
  }

  function draw(now) {
    if (!L) return;
    const [p0, p1] = probs();
    ctx.clearRect(0, 0, width, height);
    table();

    const srcOut = { x: L.src.x + L.srcW, y: L.src.y };
    // Beams: full power in, half in each arm, interference decides the outputs
    beam(srcOut, L.bs1, 1);
    beam(L.bs1, L.m1, 0.5);
    beam(L.m1, L.bs2, 0.5);
    beam(L.bs1, L.m2, 0.5);
    beam(L.m2, L.bs2, 0.5);
    beam(L.bs2, L.d0, p0);
    beam(L.bs2, L.d1, p1);

    photons([srcOut, L.bs1], 1, now, 0);
    photons([L.bs1, L.m1, L.bs2], 0.5, now, 0);
    photons([L.bs1, L.m2, L.bs2], 0.5, now, 0);
    photons([L.bs2, L.d0], p0, now, 0);
    photons([L.bs2, L.d1], p1, now, 0);

    laser();
    phaseShifter();
    beamSplitter(L.bs1, 'BS1', 'inner-ur');
    beamSplitter(L.bs2, 'BS2', 'inner-ll');
    mirror(L.m2, -Math.PI / 4, 'M2', 'left');
    mirror(L.m1, -Math.PI / 4, 'M1', 'below');
    detector(L.d0, 'D0', p0, 'below');
    detector(L.d1, 'D1', p1, 'right');
  }

  function loop(now) {
    if (!canvas.isConnected) { rafId = null; return; }
    draw(now);
    rafId = requestAnimationFrame(loop);
  }

  function update() {
    phase = parseFloat(slider.value);
    const [p0, p1] = probs();
    container.querySelector('#mz-phase').textContent = phase.toFixed(0);
    container.querySelector('#mz-d0').textContent = `${(p0 * 100).toFixed(1)}%`;
    container.querySelector('#mz-d1').textContent = `${(p1 * 100).toFixed(1)}%`;
    container.querySelector('#mz-d0-bar').style.width = `${p0 * 100}%`;
    container.querySelector('#mz-d1-bar').style.width = `${p1 * 100}%`;
    slider.style.setProperty('--fill', `${(phase / 360) * 100}%`);
    if (reduceMotion) draw(performance.now());
  }

  slider.addEventListener('input', update);

  const presentBtn = container.querySelector('#mz-present');
  if (presentBtn) {
    presentBtn.addEventListener('click', () => {
      window.open(`${location.pathname}?present=1${location.hash}`, '_blank');
    });
  }

  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(canvas.parentElement);
  resizeCanvas();
  update();
  if (!reduceMotion) rafId = requestAnimationFrame(loop);

  return () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
    resizeObserver.disconnect();
  };
}
