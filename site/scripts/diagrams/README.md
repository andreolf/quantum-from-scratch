# Hand-drawn diagrams

One drawing per lesson, in the style of the first 24: black background, Virgil
handwriting, rough strokes, yellow for the thing to look at, coral for the
warning or the contrast, grey for everything secondary.

## How it works

- `specs/pNN.mjs` describes the drawings of one phase. Each exports a list of
  objects (see `specs/p01.mjs` for three complete examples).
- `node scripts/diagrams/build.mjs pNN --check` (run from `site/`) writes
  `public/diagrams/<id>.svg`, puts the figure into the lesson's Standard text,
  saves a PNG preview in `scripts/diagrams/preview/` and reports labels that
  overlap or leave the picture. Running it again updates everything in place.
- Beginner mode and the Diagrams page pick the drawings up from
  `src/diagram-list.js`, which the build rewrites from the lesson files.

## A spec

```js
{
  id: 'euler-unit-circle',        // file name, unique across the course, kebab-case
  lesson: 'p01-l07',
  after: 'Special cases',         // start of a ## or ### heading in the Standard text; the figure
                                  // goes at the end of that section. Leave out to put it at
                                  // the end of the Standard text.
  title: "Euler's formula is a point on a circle",   // drawn top left, max ~40 characters
  subtitle: 'turn by an angle: go cos across and sin up',  // max ~60 characters
  footer: 'lesson p01-l07',       // add the source after ' · ' when the numbers come from a paper
  caption: 'One or two plain sentences shown under the picture.',
  alt: 'A full description for someone who cannot see it, at least 40 characters.',
  draw(d) { /* drawing calls, see kit.mjs */ },
}
```

The canvas is 800 x 480. Title and subtitle take the top 95 pixels and the
footer sits at y = 464, so draw between y = 110 and y = 440, x = 30 to 770.

Drawing calls (`d.` in `kit.mjs`): `rect`, `circle` (takes a diameter),
`ellipse`, `line`, `poly`, `polygon`, `curve`, `arc`, `path`, `arrow`, `dashed`,
`text`, `lines`. Colours: `d.c.ink`, `d.c.dim`, `d.c.hi` (yellow), `d.c.no`
(coral). Pass `{ fill: colour }` for hatching and `fillStyle: 'solid'` for a
flat fill.

## Rules for a good one

1. **One idea per picture.** If the title needs "and", it is two pictures.
2. **Readable by a beginner.** Plain words on the picture. No Dirac notation,
   Greek letters or formulas unless the lesson is about that formula, and then
   at most one short one. The same drawing is shown in Beginner mode.
3. **True.** Every number, name and date must come from the lesson text. Draw
   quantities to scale where they are compared, or say clearly that it is not
   to scale. Do not invent data.
4. **Do not repeat what is already there.** Look at the lesson's Beginner
   sketch (`src/sketches/pNN.js`) and any figure already in the lesson, and
   draw something that adds to them.
5. **Keep text to what Virgil can draw**: letters, digits and common
   punctuation, plus × → ≈. Write "pi", "theta", "sqrt(2)", "x squared" in
   words. Nothing smaller than size 13; body labels 15 to 22.
6. **Look at the preview.** `--check` only finds text on text. Open every PNG
   and check that no label sits on a line or shape, nothing is cramped, the
   picture uses the space, and the yellow marks the one thing that matters.
7. British spelling, no hype, no exclamation marks.
