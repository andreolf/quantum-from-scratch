// "Add a job, add a company or sponsor a role": the text and a short form
// that is forwarded by email (see ../data/hire.js). Also takes over the form
// already on the static page.
import { logEvent } from '../events.js';
import { HIRE_ENDPOINT, HIRE_EMAIL, HIRE_KINDS, HIRE_TEXT as T, hireBody } from '../data/hire.js';

const FIELDS = ['email', 'company', 'link', 'message'];
// Tests shorten the wait with window.__hireTimeoutMs.
const SEND_TIMEOUT_MS = (typeof window !== 'undefined' && window.__hireTimeoutMs) || 15000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function renderHire(container, initialKind) {
  let kind = HIRE_KINDS.some(([id]) => id === initialKind) ? initialKind : 'job';
  // Opened directly, the static page's form is on screen first. Keep whatever
  // was already typed into it when this view replaces it.
  const typed = {};
  for (const id of FIELDS) { const el = document.getElementById(`hire-${id}`); if (el && 'value' in el) typed[id] = el.value; }
  container.innerHTML = `
    <div class="wrap page-wrap jobs-page hire-page">
      <h1 tabindex="-1">${T.title}</h1>
      <p class="lede course-intro">${T.lede}</p>
      ${hireBody({ kind })}
    </div>`;

  const $ = (sel) => container.querySelector(sel);
  const form = $('#hire-form');
  const ok = $('#hire-ok'); const err = $('#hire-err'); const send = $('#hire-send');
  for (const id of FIELDS) if (typed[id]) $(`#hire-${id}`).value = typed[id];
  const fail = (text) => { err.textContent = text; err.hidden = false; };
  // When the service does not answer: the same message, ready in the reader's own email app.
  const failWithMail = ({ label, company, link, message }) => {
    const subject = `[Quantum jobs] ${label}${company ? `: ${company}` : ''}`;
    const body = [message, link && `Link: ${link}`, company && `Company: ${company}`].filter(Boolean).join('\n\n');
    err.innerHTML = `That did not go through. <a id="hire-mailto" href="mailto:${HIRE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">Send it from your email app</a>, with your message already filled in, or write to ${HIRE_EMAIL}.`;
    err.hidden = false;
  };

  form.querySelectorAll('[data-kind]').forEach((b) => b.addEventListener('click', () => {
    kind = b.dataset.kind;
    form.querySelectorAll('[data-kind]').forEach((x) => {
      const on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-pressed', String(on));
    });
    $('#hire-message').placeholder = HIRE_KINDS.find(([id]) => id === kind)[4];
  }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    ok.hidden = true; err.hidden = true;
    const val = (id) => $(`#hire-${id}`).value.trim();
    const email = val('email'); const company = val('company'); const link = val('link'); const message = val('message');
    if (!EMAIL_RE.test(email)) { fail('Add an email address we can reply to.'); $('#hire-email').focus(); return; }
    if (link && !/^https?:\/\/\S+\.\S+/.test(link)) { fail('The link should start with https://'); $('#hire-link').focus(); return; }
    if (message.length < 10) { fail('Add a line or two about what you need.'); $('#hire-message').focus(); return; }
    if (val('honey')) { ok.hidden = false; form.reset(); return; }   // a bot filled the hidden box: pretend, send nothing

    const label = HIRE_KINDS.find(([id]) => id === kind)[1];
    send.disabled = true; send.textContent = 'Sending…';
    // Never leave the button on "Sending…": give up after a while and offer email.
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), SEND_TIMEOUT_MS);
    try {
      const r = await fetch(HIRE_ENDPOINT, {
        method: 'POST',
        signal: stop.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          about: label, email, company, link, message,
          _subject: `[Quantum jobs] ${label}${company ? `: ${company}` : ''}`,
          _replyto: email, _captcha: 'false', _template: 'table',
        }),
      });
      const j = await r.json();
      if (!r.ok || !(j.success === true || j.success === 'true')) throw new Error('not sent');
      ok.hidden = false; $('#hire-note').hidden = true; form.reset();
      // Which kind of message, never who sent it or what it said.
      logEvent('Hire form sent', { kind });
    } catch {
      failWithMail({ label, company, link, message });
      logEvent('Hire form failed', { kind });
    } finally {
      clearTimeout(timer);
      send.disabled = false; send.textContent = 'Send message';
    }
  });
}
