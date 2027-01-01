// Sharing a certificate: the public link that shows it, the buttons that post
// that link, and a picture of the certificate to attach to a post.
import { logEvent } from './events.js';
import { CORE_STAGES } from './stages.js';

const SITE = 'https://quantumfromscratch.com/';
const TAGLINE = 'a free quantum computing course';

// what: { stage } for a stage certificate, or { course: true } for the whole course.
// The link opens /certified/... which checks the code against the name.
export function sharedCertUrl(what, cert, via) {
  const slug = what.course ? 'course' : `stage-${what.stage.id}`;
  const q = new URLSearchParams({ name: cert.learnerName, code: cert.code });
  if (what.course) {
    q.set('completed', String(cert.lessonsCompleted));
    q.set('points', String(cert.totalPoints));
  }
  if (via) {
    q.set('utm_source', via);
    q.set('utm_medium', 'certificate');
  }
  return `${SITE}certified/${slug}/?${q}`;
}

export function certName(what) {
  return what.course ? 'Quantum from Scratch: complete course' : `Quantum from Scratch: ${what.stage.title} (stage ${what.stage.id} of ${CORE_STAGES.length})`;
}

function postText(what) {
  return what.course
    ? `I finished Quantum from Scratch, ${TAGLINE}: 193 lessons and 16 phase tests, from complex numbers to Shor's algorithm and error correction.`
    : `I earned the ${what.stage.title} certificate (stage ${what.stage.id} of ${CORE_STAGES.length}) in Quantum from Scratch, ${TAGLINE}.`;
}

export function shareTargets(what, cert) {
  const issued = new Date(cert.earnedAt || cert.completedAt || Date.now());
  const add = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: certName(what),
    organizationName: 'Quantum from Scratch',
    issueYear: String(issued.getFullYear()),
    issueMonth: String(issued.getMonth() + 1),
    certUrl: sharedCertUrl(what, cert, 'linkedin-profile'),
    certId: cert.code,
  });
  return {
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(sharedCertUrl(what, cert, 'linkedin'))}`,
    'linkedin-profile': `https://www.linkedin.com/profile/add?${add}`,
    x: `https://twitter.com/intent/tweet?${new URLSearchParams({ text: postText(what), url: sharedCertUrl(what, cert, 'x') })}`,
  };
}

export function shareBlockHtml(what, cert) {
  const t = shareTargets(what, cert);
  const link = (via, label) => `<a class="btn btn-quiet btn-small" href="${t[via].replace(/&/g, '&amp;')}" target="_blank" rel="noopener" data-share="${via}">${label}</a>`;
  return `
    <section class="cert-share" data-testid="cert-share" aria-labelledby="cert-share-title">
      <h2 id="cert-share-title">Share it</h2>
      <p>Your link shows this certificate with your name on it. Nothing is posted until you confirm on the other site.</p>
      <div class="cert-share-actions">
        ${link('linkedin', 'Post on LinkedIn')}
        ${link('linkedin-profile', 'Add to LinkedIn profile')}
        ${link('x', 'Post on X')}
        <button type="button" class="btn btn-quiet btn-small" data-share="copy">Copy link</button>
        <button type="button" class="btn btn-quiet btn-small" data-share="image">Download image</button>
      </div>
      <p class="cert-share-status" role="status"></p>
    </section>`;
}

export function wireShare(root, what, cert) {
  const box = root.querySelector('.cert-share');
  if (!box) return;
  const status = box.querySelector('.cert-share-status');
  const log = (via) => (what.course
    ? logEvent('Certificate shared', { via })
    : logEvent('Stage certificate shared', { stage: String(what.stage.id), via }));
  box.querySelectorAll('a[data-share]').forEach((a) => a.addEventListener('click', () => log(a.dataset.share)));
  box.querySelector('[data-share="copy"]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(sharedCertUrl(what, cert, 'link'));
      status.textContent = 'Link copied.';
    } catch {
      status.textContent = 'Could not copy. Use one of the buttons instead.';
    }
    log('copy');
  });
  box.querySelector('[data-share="image"]').addEventListener('click', async () => {
    try {
      const canvas = await drawCertificate(what, cert);
      const a = document.createElement('a');
      a.download = `quantum-from-scratch-${what.course ? 'course' : `stage-${what.stage.id}`}-certificate.png`;
      a.href = canvas.toDataURL('image/png');
      document.body.appendChild(a);
      a.click();
      a.remove();
      status.textContent = 'Image saved. Attach it to your post.';
    } catch {
      status.textContent = 'Could not make the image in this browser.';
    }
    log('image');
  });
}

// A 1200 x 630 picture of the certificate, the size social sites show.
export async function drawCertificate(what, cert) {
  const W = 1200, H = 630;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const c = canvas.getContext('2d');
  const family = getComputedStyle(document.body).fontFamily || 'sans-serif';
  try { await document.fonts.ready; } catch { /* draw with what is there */ }
  const YELLOW = '#EEFF41';

  c.fillStyle = '#0b0b0b';
  c.fillRect(0, 0, W, H);
  c.strokeStyle = YELLOW;
  c.lineWidth = 6;
  c.strokeRect(27, 27, W - 54, H - 54);

  c.textAlign = 'center';
  c.textBaseline = 'alphabetic';
  const line = (text, y, size, color, weight = 700, maxWidth = W - 160) => {
    let s = size;
    do { c.font = `${weight} ${s}px ${family}`; s -= 2; } while (c.measureText(text).width > maxWidth && s > 18);
    c.fillStyle = color;
    c.fillText(text, W / 2, y);
  };
  line(what.course ? 'CERTIFICATE OF COMPLETION' : `STAGE CERTIFICATE · ${what.stage.id} OF ${CORE_STAGES.length}`, 120, 26, YELLOW, 700);
  line(cert.learnerName, 235, 76, '#ffffff', 800);
  line(what.course ? 'completed the whole course' : 'completed', 300, 28, '#bdbdbd', 400);
  line(what.course ? 'Quantum from Scratch' : what.stage.title, 385, 60, YELLOW, 800);
  line(what.course ? '193 lessons · 16 phase tests' : 'Quantum from Scratch · free quantum computing course', 440, 26, '#ffffff', 400);
  const date = new Date(cert.earnedAt || cert.completedAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  line(`${date} · Code ${cert.code}`, 520, 24, '#bdbdbd', 400);
  line('quantumfromscratch.com', 565, 24, YELLOW, 700);
  return canvas;
}
