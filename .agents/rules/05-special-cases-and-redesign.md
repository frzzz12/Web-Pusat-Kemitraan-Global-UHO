---
trigger: model_decision
description: "Rules for app screens, redesign/restyle workflows, existing brand integration, and edge cases (no checkout, no backend, missing assets)."
---

# Special Cases, App Screens & Redesign

Rules for app screens (working views), modifying existing codebases, integrating existing brand constraints, and handling fallbacks.

## App Screens vs. Scrolled Pages

Decide first which of two kinds of work this is:

- **A page** is read and scrolled (landing page, portfolio, product site, event, restaurant). Follow the craft laws and build order.
- **An app screen** is worked in (dashboard, admin, analytics, settings, billing, inbox, filterable list, editor, builder).

### App Screen House Rules
1. **Quiet borders, small labels, and repeated panels** are normal and expected in app screens.
2. **Gradients, glows, icons in tinted squares, rainbow charts, and invented vanity numbers are strictly forbidden.**
3. **Real data that adds up:** Every number, chart, and metric must make sense and tell a clear story. No fake `Lorem ipsum` numbers or grey placeholder bars.
4. **App fragments on marketing pages:** Any live screen or feature crop shown on a landing page must be built as a genuine fragment of that app (`data-ui` attribute), using clean panels, tables, and functional controls.

---

## Redesign, Restyle, or Review of an Existing Page

When asked to redesign, restyle, or audit an existing page or component, follow this 5-step process:

### 1. Record the Before
- Inspect and document the current state before touching code.
- Read the existing stack: framework (React, Vue, Vite, Next.js), styling approach (vanilla CSS, Tailwind, CSS modules), existing routes, forms, data, and brand assets that must survive.

### 2. A Review Stops Here
- If the prompt is an audit or review, critique the current state against the 14-pass rubric.
- List measured defects (contrast, typography scale, alignment, decorative clutter) and identify the top three changes that would create the highest impact.

### 3. Keep the Stack, Content, and What Works
- **No unrequested framework or styling-library migrations.**
- Preserve functional forms, active routes, API logic, and validated behaviour.
- A **restyle** keeps layout and refines type, colours, and tokens.
- A **redesign** rebuilds section blueprints while preserving the project's real content and architecture.

### 4. Order of Work (Highest Impact to Least Risk)
1. **Type:** Family selection, bold display scale, readable body, correct leading/tracking.
2. **Colour:** One ground, one ink, one accent; remove assistant palettes and muddy gradients.
3. **The Frame:** Equal outer margins, section vertical rhythm (120–240px gap), prominent `h1` title, heading on every section.
4. **States:** Hover, active, focus-visible, loading, empty, and error states.
5. **Ornament Removal:** Replace icon cards, pill badges, and hairlines with clean layout blueprints.

### 5. Prove It
- Verify the result across viewports (desktop 1440px, tablet 768px, mobile 390px).
- Verify every interactive element (links, tabs, modals, forms) still works as expected.
- Report before and after improvements clearly.

---

## Working with an Existing Brand or Design System

1. Map existing brand colors and typefaces into CSS tokens/properties (`--ground`, `--ink`, `--accent`, etc.).
2. The house rules still apply. If a brand asset strictly requires an exception (e.g. logo with a specific gradient, established brand color), keep the asset, document the exception, and apply the rules everywhere else.

---

## Component or Single Section Scope

- If asked to build or edit only a single section or component, match the surrounding page design.
- Apply the house rules, craft laws, and state feedback to that component without breaking external layout or global tokens.

---

## Forms, Checkout & Backend Constraints

- **Never fake a payment form.**
- The primary button goes to the real destination when one exists.
- If no backend exists:
  - Use a clean `mailto:` with prefilled subject/body reflecting user choices, OR
  - Point to `#checkout` / `#contact` and document in the report that it must be wired before launch.

---

## Missing Assets & Fallbacks

1. **No Project Photography:**
   - Draw the object or interface cleanly in code using the palette's colours.
   - Search open public domain / CC-commercial collections (Openverse, Wikimedia Commons, Met, Art Institute) for real historical, geographic, or contextual imagery of the subject's world. Always credit sources in the footer.
2. **No Video Clip:**
   - Use a slow, subtle CSS scale/drift on a hero still, or a scroll-linked image treatment instead of fake looping footage.
3. **No Network:**
   - Draw precise SVG illustrations or clean editorial typography/composition rather than using generic placeholder images.
