---
trigger: always_on
description: "House rules for every frontend build — banned patterns, layout laws, and what to do instead."
---

# House Rules — No Exceptions

These hold on every build, whatever the direction.

## Banned Patterns

| Rule | Instead |
| --- | --- |
| **Headlines: two lines or fewer, at every width.** Every h1–h6, and the main line of the first screen. | Cut words. Then widen the measure. Size last. |
| **A clear title on the first screen**, in the page's one `h1`, and a heading on every section. | Say what this is: the name with what it does, the product with what it is for. |
| **Equal outer margins; no section huddled on one side** with the other half empty. | Close every void with something on its far side: picture, second column, list, figure. |
| **No blank stretches** taller than about half a screen. | The normal section gap. A deliberate rest is a placed picture or field of colour, once per page. |
| **Statements are paragraphs.** An intro sentence set large is `<p>` or `<blockquote>`, max ~25 words, three lines. | Larger than that it is a headline and the two-line rule applies. |
| **No eyebrows.** No small label above a heading, no pill badge, no "New ·" chip. | Put the information in the heading or the first sentence, or drop it. |
| **No monospace** outside real code blocks. | The text face. Tabular figures where numbers align. |
| **No index numbering.** No 01 / 02 / 03, no (001), no "Step 2". | Order shown by position, size, or the words. A real `<ol>` if order matters. |
| **No thin rules.** No hairline dividers, no 1px outlined boxes, no grid lines. | Space. A step in background tone. A change of scale. A filled shape. |
| **No gradients.** Not as backgrounds, not on buttons, not in text. | Flat colour, or a real photograph. A neutral scrim under text on a photo is the one exception. |
| **No shadows on things at rest.** No glows. | A tone step between surfaces. Shadows only on what truly floats: a menu, a dialog. |
| **No tiny uppercase letter-spaced labels.** | Sentence case at a readable size. |
| **No icon-topped feature cards, no rows of identical cards.** | A real section blueprint with its own composition. |
| **No glass.** No backdrop blur panels, no floating pill navigation. | A plain bar: wordmark, a few links, one action. |
| **No emoji, no gradient blobs, no decorative shapes, no fake dashboards of grey bars.** | A real picture, a real interface fragment, or nothing. |
| **No styled accent word** in a headline (italic, serif, coloured, underlined). | One face, one colour. The words carry the emphasis. |
| **Two typefaces at most,** usually one. | The decided type system. |

## Why These Rules Exist

Among 247 studied sites, those scored 7.5+ used:
- Icon feature cards: **1%** (vs 28% for weak sites)
- Pill badges: **14%** (vs 34%)
- Gradients: **22%** (vs 52%)
- Shadows: **24%** (vs 48%)
- Tiny tracked caps: **16%** (vs 57%)

Monospace labels, index numbers and hairline grids are *more* common on award sites — which is exactly why generators imitate them and why they now read as costume.

## Removing Ornament

Removing ornament leaves space. **Never fill it with another ornament.** Fill it with:
- Scale (make the main thing larger)
- The full content
- A picture made for this subject
- A field of flat colour
- Leave it empty on purpose — **once per page at most**
