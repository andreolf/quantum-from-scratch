// "Add a job, add a company or sponsor a role": the text and a short form
// that is forwarded by email (see ../data/hire.js). Also takes over the form
// already on the static page.
import { logEvent } from '../events.js';
import { HIRE_ENDPOINT, HIRE_EMAIL, HIRE_KINDS, HIRE_TEXT as T, hireBody } from '../data/hire.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function renderHire(container, initialKind) {
  let kind = HIRE_KINDS.some(([id]) => id === initialKind) ? initialKind : 'job';
  container.innerHTML = `
    <div class="wrap page-wrap jobs-page hire-page">
      <h1 tabindex="-1">${T.title}</h1>
      <p class="lede course-intro">${T.lede}</p>
      ${hireBody({ kind })}
    </div>`;

  const $ = (sel) => container.querySelector(sel);
  const form = $('#hire-form');
  const ok = $('#hire-ok'); const err = $('#hire-err'); const send = $('#hire-send');
  const fail = (text) => { err.textContent = text; err.hidden = false; };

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
    try {
      const r = await fetch(HIRE_ENDPOINT, {
        method: 'POST',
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
      fail(`That did not go through. Write to ${HIRE_EMAIL} directly.`);
    } finally {
      send.disabled = false; send.textContent = 'Send message';
    }
  });
}
