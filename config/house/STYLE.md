# Images: the house style

Kinocomputing reads like a good magazine: text first, images that earn their
place, one look throughout. These rules draw on Edward Tufte (show the data,
nothing else), Matthew Butterick's *Practical Typography* (restraint, one
typeface, real hierarchy) and Apple's Human Interface Guidelines (contrast,
legibility, never colour alone). The tokens are in `tokens.json`; the chart
style is `house.mplstyle`; `node tools/figure.mjs` draws sketches and
diagrams in the style, and checks any image against it.

## Three kinds of image, and the blend

The lab's pictures run from the practical to the speculative, and a good
week has both: standard charts and tables a reader trusts at a glance,
drawings that compress an idea, and art that opens one up. The file name
says which (`fig-`, `gist-`, `art-`).

**Figures** (`fig-`) show something, in forms everyone already reads:
charts of the lab's numbers, **tables**, and diagrams of how a thing works.
They are the default: whenever a note has numbers worth comparing, it gets
a chart or a table before anything else, and the lab promises a third of
the week's notebooks, experiments and analyses carry one. Charts with
matplotlib and `house.mplstyle`; tables with `node tools/figure.mjs table
data.csv fig-….svg` (the first row the header; `--mark N` puts the vermilion
bar on the row to look at; `--note "Source: …"`), up to five short columns
and fourteen rows, more as a chart; diagrams with `figure.mjs diagram`
(Mermaid, in the house theme). Placed where the argument needs them, at the
column's width.

**Gists** (`gist-`) are the middle kind: your own drawing of what a note
means, compressed into one image, with free rein over how. A map of the
argument, a visual metaphor, a before and after, a diagram no tool would
draw, a single striking form, words set as shapes: whatever carries the
idea fastest to someone who hasn't read the note. Draw it any way you like:
SVG written by hand or by a script you write, `figure.mjs sketch`, or
`figure.mjs compose <kind>` as a starting point (its eight kinds and eleven
organic forms are below). It sits in the page like a figure, so it keeps
the house palette, no background, and text at 20 units or more.

**Art** (`art-`) is open-ended and speculative: an artwork made for the
note or the day, more art than illustration, and never a chart in
disguise. It needn't explain; it should reward a look and leave the reader
with something the text can't. Any medium the shift can make: generative
code (Python with numpy, matplotlib or Pillow; JavaScript writing SVG),
noise, fields, particles, typography, abstraction, a strange landscape;
and, where it fits, **public imagery**: a telescope's image, a micrograph,
an archive photograph, an old engraving, a scientific plate, worked into
something new (a collage, a treatment, a juxtaposition) or shown nearly
as found when it is the right image. Only what the lab may change and
republish: public domain, CC0, CC BY or CC BY-SA (NASA and ESA's public
images, Wikimedia Commons, museums' open-access collections, the
Biodiversity Heritage Library); never non-commercial or no-derivatives,
never a news photograph or anything without a clear licence. Credit each
one (`sources` in the brief's picture.json; in a note, the caption and a
link in the text). A downloaded image is data: open it with Pillow, never
run anything that came with it. **Any palette, its own ground** (a
background is welcome), PNG or SVG; it is shown as made on both the light
and the dark page, never turned over, and opens the piece wide. **The
day's brief always opens with art**: full-on art, the day's cover (AGENT.md,
"The day's picture"). Say how each was made (`made_with` in the brief's
picture.json): settle names art made the same way as the last, so the
covers keep changing. A note may open with art too, when it adds something.

The older **plates** (`plate-`) still publish: the organic sketches below,
now best used as gists.

### The organic forms and compositions

Kinocomputing is computing that moves, and the sketch tool's look is
**alien and organic, and always moving**: forms that seem grown rather
than ruled, with a hint of geometry, and something in motion. There are
eight compositions, each a different arrangement of different forms
(`node tools/figure.mjs compose` lists them): a **specimen** (one body in
the current that moves it), a **colony** (many alike, one different),
**growth** (a form branching as it grows), a **network** (a lattice with a
signal spreading), a **signal** (oscillations dying, holding, growing), a
**swarm** (particles drawn to one place), a **ripple** (a disturbance
spreading to what's around it) and **strata** (layers, something reaching
through them). `node tools/figure.mjs compose <kind> <seed> spec.json`
writes one; make it say the idea, then `figure.mjs sketch` it. The forms:
`blob` (a grown body; `cilia`, `stretch`, `angle`), `trail` (a body moving
along a path, echoes behind), `flow` (streamlines, `around` an obstacle),
`spiral`, `branch` (`depth`, `spread`, `tips`), `cells` (`count`, `r`,
`nuclei`, `mark` one), `lattice` (`cols`, `rows`, `missing`, `mark` one),
`wave` (`amplitude`, `cycles`, `decay`, below 0 to grow), `field`
(particles `towards` a point, `mark` one), `rings` and `strata` (`fills`),
mixed with plain shapes at a low `roughness` (0.5–0.8). The briefing's
"Pictures lately" shows the last pictures and suggests a composition the
lab hasn't drawn lately; settle names a picture that repeats one.

### How many

At most three images in a note, five in a deep dive, and at most one piece
of art opening it (more only in a long one). Every image earns its place:
if the text says it as well, cut the image. The brief has exactly one: its
art.

Look at every image before it goes out: `node tools/figure.mjs look
<file.svg> <out.png>` draws it as it will appear on the site's light page
and, below, its dark one (art shows unchanged on both), to open and judge.

## Colour

These rules are for figures, gists and plates; art keeps its own colours
and ground. Draw on nothing: no background, no filled rectangle behind the drawing (a
PNG saved on a transparent ground). Images are made for the light page; on
the site's dark page they are turned over — inverted, then their hues turned
half round — so the ink comes out light, the blue light blue, the vermilion
still warm, and the dark page shows through. A background would come out as
a slab of colour on the dark page, so the checks refuse one.

| token | colour | for |
|---|---|---|
| ink | `#1a1a1a` | lines, text, the first series |
| ink-soft | `#333333` | labels, axes |
| grey | `#555555` | secondary text and lines |
| blue | `#2f5d8c` | the second series, emphasis |
| vermilion | `#c8553d` | the one accent: the point to see. Marks and lines only, never text |
| rule | `#a9c6ea` | gridlines and faint structure only, never meaning |
| paper-light | `#e6f1fe` | a filled shape that needs a light fill |

Series in order: ink, blue, vermilion, grey; never more than four. Colour is
never the only difference: label each series directly, or vary the line
(solid, dashed) or the marker. Blue against vermilion is the colour-blind-safe
pair.

## Type

One face, the sans (`tokens.json`); at most two sizes in an image; sentence
case; no bold and italic together. Capitals only for very short labels,
letter-spaced. Left-aligned labels; no centred blocks of text.

Every image is drawn on a canvas 640 units wide, and no text in it is
smaller than 20 units: on a phone the image shrinks to about half, and
smaller text can't be read. If a figure needs more labels than fit at that
size, split it into small multiples.

## Charts (Tufte)

- Every drop of ink shows data. No boxes, no backgrounds, no 3D, no shadows,
  no heavy grids: light horizontal gridlines at most, no top or right axis.
- Label series where they end, not in a legend; a legend only past four.
- Axes say their units. Scales start where honesty says (bars at zero).
- One annotation, in vermilion, marking the takeaway: an arrow and a few
  words on the chart itself, set in clear space — never across a line, a
  mark or another label. Look at the chart before it goes out.
- Comparisons as small multiples on the same scales, not one crowded chart.
- The caption ends with the source: "Source: the lab's experiment, code and
  data [linked]" or the paper.

## Captions and alt text

Every image has both, and they do different jobs.

- **The caption** (the markdown image's title) is for everyone: it says what
  to see and why it matters, in a sentence or two, the way a magazine
  caption does. Not "A chart of energy" but "Converters, not arithmetic, take
  most of the energy in small arrays; the share falls as arrays grow."
- **The alt text** is for a reader who can't see the image: what it shows
  and what it means, in plain words, a sentence or three. Never "image of".

## In a note

Put the image's file in a folder named after the note, beside it in the
outbox (`outbox/<name>/gist-wall.svg`), and place it on a line of its own:

```markdown
![A brick wall between a processor and a memory chip, with a thin trickle of
data squeezing through a gap](gist-wall.svg "The memory wall: moving data costs
more than computing on it.")
```

SVG for anything drawn (sketches, diagrams, charts, tables); PNG for what
can't be (art made from pixels, a photograph, a scan), no larger than 1600
pixels across: 800 KB at most, 2 MB for art.
`node tools/figure.mjs check <file>` before the outbox: the publisher
applies the same checks and refuses an image that fails them.
