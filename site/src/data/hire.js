// "Work with the jobs board": add a role, add a company, sponsor a role or
// just write. One text for the app's view (../views/hire.js) and the static
// page (scripts/seo/pages/hire.mjs). Being listed is free; paid placement is
// always labelled and never changes what the board shows or how it is sorted.

// Messages go through FormSubmit (formsubmit.co), which forwards them by
// email. Nothing is stored on this site.
// Free requests (a job, a company) can also be opened as a public GitHub issue,
// through the forms in .github/ISSUE_TEMPLATE. The email address is never put in it.
export const HIRE_ISSUES = 'https://github.com/andreolf/quantum-from-scratch/issues';
export const HIRE_ISSUE_TEMPLATE = { job: 'add-job.yml', company: 'add-company.yml' };
// The inbox is not shown anywhere on the site. FormSubmit needs it in the
// address the form posts to, so it is stored encoded and decoded when the form runs: that
// keeps it out of the page text and away from scrapers that read the files,
// but anyone who watches the request can still see it. Swap this for
// FormSubmit's random alias (sent once the inbox is confirmed) to hide it fully.
export const HIRE_ENDPOINT = 'https://formsubmit.co/ajax/' + atob('ZnJhbmNlc2NvQHN3aXNzaW50ZWNoLmNvbQ==');

// [id, button label, heading, text, placeholder for the message box]
export const HIRE_KINDS = [
  ['job', 'Add a job', 'You have a quantum role to fill',
    'Free. If your company is already on the board, its roles appear by themselves within a day of being posted. If it is not, send the link to the opening and we will add it.',
    'Link to the opening, and anything we should know about it.'],
  ['company', 'Add a company', 'Your company should be on the board',
    'Free. We list companies that build quantum computers, the parts and software around them, or post-quantum security. Send the careers page and we will add every open role and keep it in step daily.',
    'Link to your careers page, and one line on what the company builds.'],
  ['sponsor', 'Sponsor a role', 'You want more people to see a role',
    'Paid. A sponsored role sits at the top of the list and of its category, with a clear "Sponsored" label. Tell us the role and for how long, and we will reply with a price.',
    'Which role, and for how long you would like it at the top.'],
  ['other', 'Something else', 'Something else',
    'A correction to a listing, a role that should come down, a course your team wants to use, press, or an idea that does not fit a box.',
    'What do you have in mind?'],
];

export const HIRE_TEXT = {
  title: 'Add a job, add a company or sponsor a role',
  lede: 'The jobs board reads the public careers pages of quantum companies every day. Being listed is free. If you are hiring, here is how to get your roles in front of people learning the field.',
  freeTitle: 'What stays free',
  free: [
    'Being listed. Roles are read from each company\'s own careers page and link back to it to apply.',
    'Corrections. If a listing is wrong, out of date or should not be here, say so and it is fixed.',
    'The course itself, for everyone.',
  ],
  paid: 'Sponsored roles are always labelled as sponsored. They never change which companies are listed, how a role is rated or what the course teaches.',
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// hireBody({ kind }) -> everything under the page's title and lede.
export function hireBody({ kind = 'job' } = {}) {
  const T = HIRE_TEXT;
  const placeholder = (HIRE_KINDS.find(([id]) => id === kind) || HIRE_KINDS[0])[4];
  return `<div class="hire-kinds">
${HIRE_KINDS.map(([id, , h, text]) => `<section class="hire-kind" id="hire-kind-${id}" aria-labelledby="hire-kind-${id}-h">
<h2 id="hire-kind-${id}-h">${esc(h)}</h2>
<p>${esc(text)}</p>
</section>`).join('\n')}
</div>
<form class="hire-form" id="hire-form" data-testid="hire-form" novalidate onsubmit="return false">
<h2 id="hire-form-h">Write to us</h2>
<div class="hire-seg" role="group" aria-label="What is this about?">
${HIRE_KINDS.map(([id, label]) => `<button type="button" class="jobs-chip${id === kind ? ' active' : ''}" data-kind="${id}" aria-pressed="${id === kind}">${esc(label)}</button>`).join('\n')}
</div>
<label class="jobs-field"><span>Your email</span><input type="email" id="hire-email" name="email" required placeholder="you@company.com" autocomplete="email"></label>
<label class="jobs-field"><span>Company</span><input type="text" id="hire-company" name="company" maxlength="120" placeholder="Acme Quantum" autocomplete="organization"></label>
<label class="jobs-field"><span>Link <em>(the opening or your careers page)</em></span><input type="url" id="hire-link" name="link" maxlength="300" placeholder="https://"></label>
<label class="jobs-field"><span>Message</span><textarea id="hire-message" name="message" rows="5" maxlength="4000" required placeholder="${esc(placeholder)}"></textarea></label>
<label class="hire-trap" aria-hidden="true">Leave this empty <input type="text" id="hire-honey" name="_honey" tabindex="-1" autocomplete="off"></label>
<label class="hire-human" id="hire-human-row" hidden><input type="checkbox" id="hire-human"> <span>I am not a robot</span></label>
<div class="hire-actions">
<button type="button" class="btn btn-primary" id="hire-issue" data-testid="hire-issue"${HIRE_ISSUE_TEMPLATE[kind] ? '' : ' hidden'}>Open a GitHub issue</button>
<button type="submit" class="btn ${HIRE_ISSUE_TEMPLATE[kind] ? 'btn-small' : 'btn-primary'}" id="hire-send" data-testid="hire-send">${HIRE_ISSUE_TEMPLATE[kind] ? 'Send privately by email' : 'Send message'}</button>
</div>
<p class="hire-note" id="hire-issue-note"${HIRE_ISSUE_TEMPLATE[kind] ? '' : ' hidden'}>A GitHub issue is public, so anyone can follow the request, and needs a GitHub account. Your email address is left out of it. <a href="${HIRE_ISSUES}?q=label%3Ajobs-board" target="_blank" rel="noopener">See requests so far</a>.</p>
<p class="hire-note" id="hire-note">Email is sent privately through FormSubmit, a form-to-email service. Nothing is stored on this site.</p>
<p class="hire-ok" id="hire-ok" role="status" hidden>Message sent. We will reply to your email.</p>
<p class="hire-err" id="hire-err" role="alert" hidden></p>
</form>
<section class="jobs-about" aria-labelledby="hire-free-h">
<h2 id="hire-free-h">${esc(T.freeTitle)}</h2>
<ul>
${T.free.map((li) => `<li>${esc(li)}</li>`).join('\n')}
</ul>
<p class="hire-paid">${esc(T.paid)}</p>
</section>
<p class="job-back"><a href="#/jobs">All quantum jobs</a> · <a href="#/engineer">Become a quantum engineer</a></p>`;
}
