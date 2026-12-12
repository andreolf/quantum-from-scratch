// "Meet the cast" at /cast: every character card (site/src/cards.js) with its
// drawing, its line, a description of the drawing and the lesson behind the joke.
import { CARDS, cardSvg } from '../../../src/cards.js';
import { CAST_TITLE, castLede } from '../../../src/data/cast.js';

export default async function pages(ctx) {
  const { esc, link, asset } = ctx;
  const lessons = new Map(ctx.lessons.map((l) => [l.id, l]));

  const card = (c, i) => {
    const lesson = lessons.get(c.lesson);
    return `<figure class="cast-card" id="card-${c.slug}" role="group" aria-label="${esc(`${c.title}. ${c.alt}`)}">
<h2 class="cast-title"><i aria-hidden="true"></i>${esc(c.title)}</h2>
${cardSvg(c, i)}
<figcaption>${esc(c.quote)}<br><small class="cast-alt">Drawing: ${esc(c.alt)}</small></figcaption>
<p class="cast-links">${lesson ? `<a href="${link(lesson.route)}">Read the lesson: ${esc(lesson.title)}</a>` : ''}<a href="${asset(`cards/${c.slug}.png`)}" download="${c.slug}.png">Save the card</a></p>
</figure>`;
  };

  return [{
    route: '/cast',
    kind: 'cast',
    title: ctx.pageTitle(`Quantum computing cartoons: meet the cast of ${CARDS.length}`),
    label: 'Meet the cast',
    description: `${CARDS.length} cartoon characters from the course, from Superposition Guy to Headline Guy, each with one line and a link to the lesson behind the joke.`,
    html: `<div class="cast-page">${ctx.staticPage({
      title: CAST_TITLE,
      lede: esc(castLede(CARDS.length)),
      body: `<div class="cast-grid">\n${CARDS.map(card).join('\n')}\n</div>`,
    })}</div>`,
    data: { cards: CARDS.map(({ slug, title, quote, alt, lesson }) => ({ slug, title, quote, alt, lesson })) },
    lastmod: ctx.lastmod(['site/src/cards.js', 'site/src/data/cast.js']),
    priority: 0.5,
  }];
}
