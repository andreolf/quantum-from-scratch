// "Add a job, add a company or sponsor a role" at /hire: the same text and
// form as the app's page (site/src/data/hire.js). The app wires the form up
// when it takes the page over.
import { HIRE_TEXT as T, hireBody } from '../../../src/data/hire.js';

export default async function pages(ctx) {
  return [{
    route: '/hire',
    kind: 'hire',
    title: ctx.pageTitle('Post a quantum job, add your company or sponsor a role'),
    label: 'Add a job',
    description: 'Hiring in quantum computing? Getting your roles on this jobs board is free. Add a job, add your company, or sponsor a role to pin it to the top.',
    html: `<div class="jobs-page hire-page">${ctx.staticPage({ title: T.title, lede: ctx.esc(T.lede), body: hireBody() })}</div>`,
    data: {},
    lastmod: ctx.lastmod(['site/src/data/hire.js', 'site/src/views/hire.js']),
    priority: 0.5,
  }];
}
