# Portfolio Design Suggestions

The site is clean and well built, with a warm rose and amber palette and neo-brutalist shadow buttons. It reads as a polished template, though, and nothing on it sounds like a specific person. These changes are ordered by impact.

## Biggest wins

### 1. Replace the hero headline with a voice
"I engineer elegant solutions to complex problems" could belong to any CS student. Use something specific, such as a line about what you've built.
- Example: "I build things that route trucks, classify 37 dog breeds, and help people pass interviews."
- Add a typewriter or rotating word, such as *routes / models / interfaces / pipelines*.
- Add a one-line "currently..." strip: building X, learning Y, listening to Z.

### 2. Make the hero visual a statement, not a plain circle photo
- Put the photo in a sticker-style frame: a tilted card with the same hard offset shadow as the buttons, a hand-drawn arrow and a "hi, that's me" note.
- Float a few tech chips around it with slow framer-motion drift.
- The hard-shadow buttons are already a strong signature. Apply that style to the photo, cards and badges so it becomes the site's identity.

### 3. Open projects with the outcome, not the stack
Project titles and descriptions are long and enterprise-sounding. Lead each card with a punchy result.
- Example: "Cut delivery routes by X%" or "XX% accuracy with a CNN trained from scratch, 30 epochs max".
- Move the tech icons to a small footer row.
- Add a "Featured" larger card for GreenLink and compact cards for the rest.
- Put a GIF or a short looping video on hover instead of static screenshots.

### 4. Add personality sections
- A short "Beyond code" block covering sport, gaming and other interests. Journey already uses Volleyball, Gamepad and Forklift icons, so lean into that.
- A "Things I believe about software" row of three opinionated one-liners.
- Playful microcopy, for example on the 404 page, the footer and the "Download CV" hover text.

## Visual polish

### 5. Reduce the sameness of the palette
The rose, amber and slate scheme is pleasant but soft.
- Pick one bold accent, for example a saturated coral or electric yellow, and use it sparingly.
- Give the page background a subtle grain or dot grid so it stops looking flat.
- Alternate section backgrounds between off-white, a deep slate and the accent colour.

### 6. Add dark mode
`app/globals.css` already defines dark variables that the components ignore. A theme toggle in the navbar is a small feature that signals care.

### 7. Add scroll-driven motion
- Use framer-motion's `whileInView` for staggered section reveals.
- Add a scroll progress bar under the navbar.
- Highlight the active nav link as you scroll.
- Add a custom cursor, or a hover-follow glow on cards.

### 8. Use a distinctive typeface
The CSS references a serif font, but it is not loaded in `app/layout.jsx`. Load a real pairing with `next/font`, such as a characterful display serif for headings (Fraunces or Instrument Serif) and a clean sans for body text.

## Small things that read as craft
- Add stats near the top, such as "3 shipped projects, 2 internships, 37 breeds classified".
- Add Open Graph and Twitter preview images so shared links look good. The metadata currently has only a title and description.
- Replace the plain `<img>` in Hero with `next/image` and add alt text and priority loading.
- Add an easter egg, such as a Konami code or a `Ctrl+K` command palette to jump between sections.
- Fix the navbar brand. `Arnav's Portfolio` is a label. Make it a wordmark or monogram like `aj.` or `Arnav J.`.

## If only three changes
1. A new hero headline with a rotating word and a currently-doing strip.
2. A hard-shadow sticker frame for the photo.
3. Result-first project cards with one featured project.
