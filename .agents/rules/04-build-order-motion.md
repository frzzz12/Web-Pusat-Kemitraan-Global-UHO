---
trigger: model_decision
description: "Follow this build order when constructing any web page from scratch or redesigning an existing one — covers tokens, sections, imagery, motion, and the look-and-fix loop."
---

# Build Order & Motion Layer

## Build Order (Step by Step)

Build with **motion switched off in your head**. A page that needs animation to look finished is not finished.

### 1. Tokens First
Colour and type roles as CSS custom properties. Everything downstream references tokens only. No ad-hoc values in components.

### 2. The Hero
Exactly as the blueprint describes it, at desktop and at phone width. **Get the big thing big and the small things small** before anything else exists.

### 3. Each Section from Its Blueprint
With this project's real content. Keep the geometry, change the subject. **Neighbouring sections must not share a layout.** Carry the idea into every section — pricing, FAQ and footer included. The commonest failure: a distinctive first screen followed by stock blocks.

### 4. Imagery
In preference order:
1. The project's own
2. Generated (if tool available)
3. Real pictures from open collections (Openverse, Wikimedia Commons, Art Institute of Chicago, the Met)
4. Drawn in code from the subject itself
5. Honestly generic only where it truly fits
6. Type and colour alone

**Floor:** at least four real pictures, usually six to twelve.

### 5. The Live Thing
Built into the section where it proves the claim (often hero or booking), with real content, a thumb-sized phone version, and a plain fallback.

### 6. Fullness Check
Look at each desktop screen as a poster: **one dominant thing and the content it carries.** A screen that is mostly empty ground is an underbuilt section, not a rest. One deliberate rest per page is the limit.

### 7. The Frame
- One pair of equal outer margins at every width
- Every section uses the full width the page has set up
- Asymmetry lives inside the grid, never in the frame
- Sections are 120–240px apart on desktop
- Every section has a heading; the first screen carries the page's `h1`

### 8. States and Semantics
Real links and buttons, visible focus, alt text, a phone layout that is its own composition.

## Motion Layer (Build After the Page Works)

Required. More than one fade. The inspector counts elements that really move and fails a page under 8 (warns under 16).

### The Four Parts:

**1. The Signature Move** — one, done well.

**2. Entrance for every section's parts:**
- The heading, then the text, then the picture
- Staggered by 60–90ms
- Rising 16–32px with opacity
- Triggered once as the section enters
- Not one fade for the whole block
- Never content that stays hidden if the script fails

**3. Feedback on every control:**
Press, hover and focus on buttons, links, cards, and the live thing.

**4. One Moving Picture:**
A found clip as a muted loop, a slow scale or drift on a photograph, or a scroll-linked move on the hero picture.

### Motion Rules:
- **Transform and opacity only** — no colour or layout changes mid-scroll (unless it is a designed composition built in the build step)
- Every move has a `prefers-reduced-motion` fallback that **keeps the content and drops the travel**
- A move that changes the colour of whole screens is part of the composition — build it early so every look round sees it

## The Look-and-Fix Loop

After passing the gate (no `FAIL` in the inspector):

1. Open every screenshot at every viewport
2. Critique using the 14-pass rubric (composition, type scale, colour discipline, imagery, fullness, frame, idea, states, motion, copy, the live thing, footer, phone, semantics)
3. Fix the **top three problems**
4. Run the inspector again, look again
5. **Three rounds at most**

**Judge only the pictures.** If a problem is visible in a screenshot, it is real, whatever the code says.

## Report Checklist

Do not report until all are true:
- [ ] Inspector shows **0 FAIL** at 1440, 768 and 390
- [ ] Every screenshot opened after the last change
- [ ] A stranger reading the first screen for 5 seconds can say what this is and what to do
- [ ] Every section has a heading; margins match on both sides; no stretch is empty
- [ ] Critique of the last round is written down

Tell the user: direction dealt + any redraws with reasons; the idea sentence and the live thing; final scores and what still falls short; every found picture with title, creator, licence and source; which photographs and drawings stand in for photography; any sample content that must be swapped before launch.
