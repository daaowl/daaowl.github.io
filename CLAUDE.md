# Portfolio site: daaowl.github.io

Personal portfolio of Haris A. B. Ashraf, mechanical and product design engineer.
Live at https://daaowl.github.io, served by GitHub Pages from the root of `main`.
Anything merged to `main` goes live within a minute or two.

This repo is public, and Pages serves this file too. Never put client names,
pricing, private messages or a phone number in any file here.

## Working rules

- Do only what was asked. No extra features or unrequested redesigns.
- Keep existing content, projects, photos and copy unless told to change them.
- Never invent facts. If role, tools, results or numbers for a project are unknown,
  leave them out and say what is missing.
- Keep replies short and blunt, with no filler.

## Structure

Plain static HTML, CSS and JS. No framework, build step or web fonts. The old
generator scripts were never committed, so edit the HTML directly.

- `index.html`: header, hero, info strip, Selected work, Prototypes, About, contact banner, footer
- `projects/<slug>.html`: one page per project
- `style.css`: all styles, design tokens at the top
- `main.js`: click a photo to enlarge it (`<dialog class="viewer">`)
- `img/<slug>/NN.webp`: project images; `img/lab/`: Prototypes section
- `.nojekyll`: keep it

Header and footer markup is copied into every page. Change it in all of them.

Project order, which also sets the previous/next links (they loop):
breathing-trainer, vest, arah, rolli, album, bottle, redlight, dispenser, games, mask, vcrs, rachio, bathtub.
The breathing trainer page keeps its images in `img/breathing/`.

## Design direction

It must look like a competent human designer made it: professional and structured,
with no template look.

What was tried:
1. Inter/JetBrains Mono, numbered sections, pills, grid-paper background: rejected as generic.
2. Bare Helvetica on white with no decoration: rejected as too simple.
3. Studio style with huge type and offset images: rejected. Version 2 was better, minus the white background.
4. Version 2 on warm off-white, plus a header, banners, section bands and footer: good, but the spacing was uneven.
5. The same layout on a strict spacing, type and grid system: **current**. Build on this one.

Don't bring back: numbered sections or cards, monospace labels, `//` comment labels,
pill chips, gradient or grid-paper backgrounds, stat rows, decorative arrows,
card lift effects, bouncy animation, popups for projects.

## Design system

Use the CSS variables in `style.css`. Don't add one-off values.

- Spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px. Related items 8 to 16 apart, sections far apart.
- Section padding: 96px desktop, 64px mobile, the same for every band.
- Grid: 12 columns, 1200px max, 24px gutters, 32px side padding (20px mobile).
  All sections, the header and the footer share the same left and right edges.
- Type: Helvetica Neue/Arial. Main sizes 14, 16, 20, 28, 36, 52. Regular and semibold only.
- Colour: page `#f2efe9`, white cards, ink `#1c1c1a`, muted `#6b665e`, borders `#ddd8ce`.
  One accent, burnt orange `#c8501e`, for buttons, tags and the contact banner.
- 4px radius, 1px borders, no shadows.
- One style each for buttons, cards and section headers.
- Only one deliberate overlap: the project lead image over the title banner.
- Hover: border or colour change, or a slight image zoom.
- Breakpoints: 1024, 768, 480. No sideways scroll. Buttons at least 44px tall.

## Images

- WebP, lazy-loaded below the fold, with real alt text for content photos.
- Cards 4:3, lead images 16:9, prototype tiles 1:1.
- Renders on a plain or transparent background: add `fit` to the wrapper (contain plus padding).
  `top` on a card thumb anchors the crop to the top.
- Galleries: `.g-row` rows of 2 or 3 at equal height. Set `grid-template-columns` to each
  image's width/height ratio in `fr`. No masonry, no lone leftover image.
- Video: MP4 plus WebM, poster frame, normal controls, no autoplay.

## Copy

- Plain, specific, first person where it fits. Short and confident, not salesy.
- No slogans, hype words, emojis, em dashes or "not X but Y" lines.
- Spell the name "Haris". Contact is email and LinkedIn only.

## Adding a project

1. Add images to `img/<slug>/`.
2. Copy an existing page such as `projects/rolli.html`. For a long case study, copy `projects/breathing-trainer.html`.
3. Page order: title banner (breadcrumb, h1, subtitle, facts), lead image, Overview plus
   Challenges panel, gallery, previous/next cards.
4. Add a card to `index.html` and fix the previous/next links on both neighbouring pages.

## Check before pushing

Screenshot changed pages at 1440, 1024, 768 and 390px wide. Check for broken images, console
errors, sideways scroll and uneven spacing. Scroll first, because lazy images look blank in
full-page screenshots, and the sticky header can appear mid-page in them.
The cloud browser may lack H.264, so an MP4 failure there is not a site bug.

## Open items

- More projects are coming.
- 3D model viewers for projects: planned for later. Don't start until asked.
- Only the breathing trainer, red light, album, bottle and dispenser pages list Role and Tools. The other eight need that info from Haris.
- Red light and album pages: keep them general, as they are now. Ask Haris before adding technical detail or numbers.
- The breathing trainer page says six resistance settings, read from the wheel's 1 to 6
  numbering in photos. Not confirmed.

## Canva portfolio (separate from the website)

Chats don't share memory. Record Canva decisions here.

- Old deck `DAHetFCI5uY` "Haris A. B. Ashraf - Product Portfolio" (12 pages): finished. Don't touch it.
- New style, one file `DAHetVHiH1w` "Portfolio new style - bottle sample" (https://canva.link/0hos534zd5mw6vz).
  It follows a reference PDF portfolio Haris supplied. Every new project goes into this same file.
- Done so far: pages 1 and 2 are the Inspire water bottle (approved in principle). Pages 3 and 4 are ARAH, and pages 5 and 6 are Red Light (both built, waiting for Haris to check them).
- Next: other projects, only after Haris says go.

Style, from the bottle pages:
- Page 1588 x 1123. Font `YAFdJvSyp_k,3`.
- Page bg `#e9ebea`, teal `#43a098`, tint `#b4d8d3`, ink `#1f2b2b`.
- Title 148px bold white, line height 1.05, letter spacing -0.03, at (64,44). Blurb 22px.
  Section headings 24px bold. Captions 20px. Pills 40px tall, radius 20, 18px text, centred.
  Photos radius 22. Bottom photo strip y822, h262, x500 to 1527.
- Each project gets its own accent. ARAH uses an amber hero page `#eeb04c`, petrol blue `#123540` for the title and pills, and a warm amber tint `#f3dcae`.
- Layout: hero page, then a story page (sketches, concepts, exploded view, problem solved, prototype strip).

What Haris liked and rejected:
- The bottle hero stays: a prototype in hand plus three scattered bottle cut-outs. A full-page render banner was rejected.
- Renders in new colours (navy, coral, yellow), with handwriting on the text pad. The pad and swappable caps are the bottle's selling points.
- Name it "Inspire water bottle", not "reusable water bottle".
- No AI-looking sketches or images. Use only his real sketches, photos and renders.
- Be selective: few images, the same aspect ratio, ones that tell the story. Lots of prototypes are good.
  It should be an articulate portfolio, not a pile of random photos.

ARAH notes:
- Chest-worn light for makeup artists. Two arms on hinges light the face evenly, and both hands stay free.
- Hinge story: the arms leaned off the chest. He tried three hinges and picked config 3, which sits flush.
- Timeline from the full report set: LED strip prototypes in April 2025, hinge fix in May, custom LED boards and
  final assembly in June (ready to ship 20 June), numbered line drawings and parts list in July.
- The houndstooth-shirt photos are the April prototype. The white-shirt photos are the final one.
- Part names come from the 24 July 2025 report. The reports call the line drawings "technical drawings".
  Don't call them patent drawings, and don't claim high CRI, unless Haris shows proof.
- Left out on purpose: employer name and logo, PCB orders and prices, competitor photos, and
  unbacked claims (sweat resistance, weight, user trials).

- The hero (Canva page 3 and the site lead image) is a Blender render from his file: petrol blue device and straps on a
  line-drawn figure. Haris asked for it, and said the colour doesn't have to be black. The real prototype is black.

Red Light notes:
- Dark hero `#140f10`, accent red `#e8473a`, tint `#f6d3cc`. Hero photo is the glowing version 1 tray.
- Copy kept as general as the site page. No numbers, and no competitor teardown photos.

Open for Haris: the year and status of each project.
"2026" on the bottle is a guess.
