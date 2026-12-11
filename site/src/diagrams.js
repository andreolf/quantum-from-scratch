// The hand-drawn diagrams (SVG files in public/diagrams) and the lessons they
// belong to. The list itself is generated: see scripts/diagrams/README.md.
import { DIAGRAMS } from './diagram-list.js';

export { DIAGRAMS };

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export const diagramsFor = (lessonId) => DIAGRAMS.filter((d) => d.lessons.includes(lessonId));

// One diagram as a figure. A tap opens the drawing full size.
export function diagramFigure(d, extra = '') {
  return `<figure class="qfs-figure qfs-diagram" data-fig="${d.id}"><a href="diagrams/${d.id}.svg" target="_blank" rel="noopener" aria-label="Open the diagram full size"><img src="diagrams/${d.id}.svg" alt="${esc(d.alt)}" width="800" height="480" loading="lazy"></a><figcaption>${d.caption}${extra}</figcaption></figure>`;
}

// Beginner mode: the Advanced diagrams of this lesson, shown after the text.
export function beginnerDiagramsHtml(lessonId) {
  const list = diagramsFor(lessonId);
  if (!list.length) return '';
  return `<section class="beginner-diagrams" aria-label="A closer look"><h3>A closer look</h3><p class="beginner-diagrams-note">${list.length > 1 ? 'These drawings come' : 'This drawing comes'} from the Advanced version of this lesson. No need to follow every label.</p>${list.map((d) => diagramFigure(d)).join('')}</section>`;
}
