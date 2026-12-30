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

- `index.html`: hero line-up of fourteen products on two shelves (the mask sits on a head, because alone it reads as a dumbbell), a colour section plus a prototype band for each of the fourteen, More projects list, About, contact, footer.
  Styled by `home.css` only. Its images are in `img/home/`.
- `projects/<slug>.html`: one page per project
- `bottle.css`: the bottle case study only, rebuilt in the home page style. It also uses cut-outs from `img/home/`.
- `case.css`: the Red Light, ARAH, Photo Album, Air Sampling Vest, Breathing Mask, Baby Monitor, Breathing Trainer, Low Temperature Heating Device Wearable Drinks Dispenser, Backyard Chicken Coop, Air Sample Tester, Motorised Hair Brush and Foldable Medical Trolley case studies, scoped by a body class (`rl`, `ar`, `al`, `av`, `mk`, `bm`, `bt`, `ht`, `ds`, `cp`, `at`, `hb`, `ty`).
  `.mats` is the shared section for the photo of every part laid out on the green mat.
- `style.css`: styles for the project pages, design tokens at the top
- `main.js`: click a photo to enlarge it (`<dialog class="viewer">`)
- `img/<slug>/NN.webp`: project images; `img/lab/`: Prototypes section
- `.nojekyll`: keep it

Header and footer markup is copied into every page. Change it in all of them.

Project order, which also sets the previous/next links (they loop):
bottle, redlight, arah, album, baby-monitor, breathing-trainer, rolli, dispenser, coop, hair-brush, air-tester, trolley, games, vest, heater, vcrs, mask, rachio, bathtub.
The home page shows baby monitor and mask before the vest, then the heating device and the trainer, so picture sides alternate.
Most impressive first, bottle at the top. Haris asked for this order by quality.
The home page ends with coop, hair brush, air tester, trolley.
The breathing trainer page keeps its images in `img/breathing/`.

## Design direction

It must look like a competent human designer made it: professional and structured,
with no template look.

What was tried:
1. Inter/JetBrains Mono, numbered sections, pills, grid-paper background: rejected as generic.
2. Bare Helvetica on white with no decoration: rejected as too simple.
3. Studio style with huge type and offset images: rejected. Version 2 was better, minus the white background.
4. Version 2 on warm off-white, plus a header, banners, section bands and footer: good, but the spacing was uneven.
5. The same layout on a strict spacing, type and grid system: still used on the project pages.
6. Home page rebuilt in December 2026 to match the Canva portfolio: huge type, one full-colour section per product,
   cut-outs, then a band of real prototypes. Case studies open only from a button. **Current for the home page.**
   Haris wants only strong renders and prototype photos there. The vest joined the top four once it had good renders.
   The baby monitor and breathing mask joined it on 27 December, as wide renders (`img/home/*-wide.webp`). The heating device and breathing trainer joined on 28 December. The dispenser, coop, hair brush, air tester and trolley followed on 29 December. The rest are a plain text list.
   When a project page gets new renders, check whether the home page needs them too. Haris judges the site by its home page.
   The design system below covers the project pages. They keep the old look until he asks for a restyle.
7. Bottle case study rebuilt in the same style: selling points first (caps, writing panel), then concepts, prints and base,
   very short text, one colour per section, a large next-project banner. Each other case study should get its own layout
   and colours at this quality, not a copy of this one. Mock up and show Haris first.
8. Red Light, ARAH and Photo Album rebuilt the same way, each with its own layout.
9. Air Sampling Vest rebuilt the same way with the Canva Blender renders.
10. Breathing Mask and Baby Monitor rebuilt the same way. 
11. Breathing Trainer rebuilt and Low Temperature Heating Device added on 28 December, both from his CAD. Haris then asked for both in the big home sections. The other five case studies keep the old look.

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
- Wrong crops are what Haris hates most. The whole prototype must be in frame, centred, and fill most of it.
  No cut-off products, no big empty areas. Check every image by eye at 390px and 1440px.
- For each version show the complete assembled prototype first, then the parts.
- **Must have, on every platform (site, home page, both Canva decks, both PDFs):** the photo of the green mat loaded with every prototype and part,
  for every project that has one. Bottle, Red Light, album, trainer, heating device, air tester and hair brush have one. ARAH's spread is on a white table.
  The rest have none. When Haris sends one, add it everywhere. Next in line: the product in a hand, then assembled photos. Never pick loose sensor or board shots over these.
- Never write about the mat ("every round on one mat", "every part, laid out"). Haris hates it. The headline or caption is just "Prototypes".
- If Haris supplied renders or photos, use those. Don't make new ones. He gave his own trolley renders and was furious that new ones on blue were made instead.
- No template layouts. Plan each page around the photos that project has: their shape, what they show, and the story. Prototype photos lead, few renders.
  No product cut by the edge of a photo, and no product pushed to one side with empty space on the other.
- `img/redlight/mat.webp` is turned upright on purpose. Don't rotate it back.
- Every photo must make sense in two seconds. No photos of loose parts that explain nothing.
  Never use the bottle base lids photo (old `img/bottle/35.webp`) again. Same for the Red Light snap-fit test rings
  (old `25.webp`) and the button and USB-C seal photos (old `28.webp`, `29.webp`). The Red Light page has no Sealing section.
- Variants of one thing (such as the three writing panels) go side by side in one image, so they don't stack on phones.
- Lead images keep their shape on phones. Use `whole` on `.lead-img` for a photo that isn't 16:9.
- Cards 4:3, lead images 16:9, prototype tiles 1:1.
- Renders on a plain or transparent background: add `fit` to the wrapper (contain plus padding).
  `top` on a card thumb anchors the crop to the top.
- Galleries: `.g-row` rows of 2 or 3 at equal height. Set `grid-template-columns` to each
  image's width/height ratio in `fr`. No masonry, no lone leftover image.
- Be selective. Haris hates photo dumps. One strong lead render, then one row per step, about 12 to 20 images a page.
  Skip near-duplicates and anything that doesn't move the story on. Don't upload images that no page uses;
  the ones dropped in December 2026 are in the git history.
- When a better render is made for Canva, bring it to the site too. Lead images need the subject centred, since no text sits over them.
- Video: MP4 plus WebM, poster frame, normal controls, no autoplay.

## Copy

- Plain, specific, first person where it fits. Short and confident, not salesy.
- No slogans, hype words, emojis, em dashes or "not X but Y" lines.
- Spell the name "Haris". Contact is email and LinkedIn only.

## Adding a project

1. Add images to `img/<slug>/`.
2. Copy an existing page such as `projects/rolli.html`. For the newer style, copy `projects/heater.html` and give it its own layout and colours.
3. Page order: title banner (breadcrumb, h1, subtitle, facts), lead image, Overview plus
   Challenges panel, gallery, previous/next cards.
4. Add it to the More projects list in `index.html` and fix the previous/next links on both neighbouring pages.

## Check before pushing

Screenshot changed pages at 1440, 1024, 768 and 390px wide. Check for broken images, console
errors, sideways scroll and uneven spacing. Scroll first, because lazy images look blank in
full-page screenshots, and the sticky header can appear mid-page in them.
The cloud browser may lack H.264, so an MP4 failure there is not a site bug.

## Open items

- More projects are coming.
- Every new project goes everywhere without being asked twice: site page, home page, both Canva decks, both PDFs.
- Motorised hair brush page (`projects/hair-brush.html`): built from his photos, CAD and report images. The belt and bristles in the renders are drawn for the picture.
  Leave out report images of stock brush belts, supplier orders, the circuit board and company logos. In the clip, crop out the monitor and desk clutter.
  Still to ask him: did the softer remade belt work, and who designed the circuit board. Claim neither.
- 3D model viewers for projects: planned for later. Don't start until asked.
- The ARAH client photo is in Canva only. Don't put it on the public site unless Haris confirms the client agrees.
- Only the breathing trainer, red light, album, bottle, dispenser and baby monitor pages list Role and Tools. The others need that info from Haris.
- Dispenser page: rebuilt on 29 December with renders from his STEP files, on wine red, and added to the home page. The colours and drinks are invented for the render.
  Tier rotation is tested. The doors and tube valve need another prototype. Cooling, insulation and straps are not built, so never claim them.
- Backyard Chicken Coop page (`projects/coop.html`, images in `img/coop/`): renders from his SolidWorks assembly, on moss green, tan and rust brown.
  Haris designed, modelled and drew it: 12 drawing sets, 88 sheets, one of them blank. Never name the client and never show the drawings.
  Don't say it was built, and don't use photos of or links to the shop-bought coop it was based on, because that is another company's product.
  The wood and roof colours are chosen for the render. Haris confirmed on 30 December that the real design has a sliding, removable floor in the main house and metal mesh round
  all four sides of the open bottom, so the chickens can roam inside it. Neither is in his CAD, so they are added in the renders
  and the CAD views. Every coop picture on the site, both decks and both PDFs was redone with them on 30 December. Don't bring back the open version.
  The mesh size (about 25 mm squares) and the floor sliding out through the back door are guesses until Haris confirms them.
  Role is not listed until he gives it.
- Air Sample Tester page (`projects/air-tester.html`, images in `img/air-tester/`): Haris knows little about this project and asked for a best reading of the CAD.
  The particle sensor is confirmed by the photos: same fan grille and four holes as the CAD. The PM2.5 number on the screen and the colours in the render are examples.
  The white fronts carry another company's logo and approval marks, and the wireless module has a code: cover, blur or crop them everywhere.
  Nothing shows it was certified. The screen is off in every photo, so don't claim it was shown working. No role, tools, accuracy or app claims until he gives them.
  Lead with the hand-held photo, the assembled fronts and backs, and the loaded mat. He called an earlier version built on sensor close-ups an abomination.
- Hair brush exploded view: handle on the left, its cover and the buttons on top. An early render was upside down and Haris caught it.
  The first supplier belts were too stiff, and softer ones were next.
- Foldable medical trolley (`projects/trolley.html`, images in `img/trolley/`): never prototyped. The files were sent to the client, so the page runs on renders from his CAD and must not say it was built.
  It is a sheet metal project and must look like one: his own dark and sunlit renders, the folding sketch, each CAD version, the sheet metal parts.
  Haris found the first page, with new renders on blue, too bland. Skip the renders with another brand's bottle and the price sheet.
  In Canva the open, halfway and folded trolleys are cut-outs straight on the page, no panel or box behind them.
  The parts list drawing is in Canva and the PDFs only, without its title block. Drawings stay off this site.
- Drinks dispenser is worn on the chest, with straps through the mounts in his CAD. The straps are a concept.
- Red light and album pages: keep them general, as they are now. Ask Haris before adding technical detail or numbers.
- Baby monitor page: the renders use Haris's real case CAD (v7). Only the strap is modelled by eye, because it wasn't in the files.
  The grille is two straight slots. The light is one small, sharp red point beside the button. The soft glow in the video is a prototype flaw, so never render it diffused. Haris hated the old CAD and concept screenshots.
  The circuit board and battery in the open-case render are modelled from his photos. The board's wireless module is plain metal on purpose: no brand, model number or QR code. The battery has no maker print either.
  Since 30 December the site, both decks and both PDFs use the cot rail and sleepsuit renders and the headline "Hooks on the cot. Clips on the clothes." The old wooden cot render is gone, so don't bring it back.
  The strap is not tested on rails or with the real electronics, so never claim it was. Haris doesn't want a "still has to be tested" line in Canva either: leave the subject out.
  The demo clip shows the case working with the electronics. The app's product name is blurred in it, so keep that name off the site.
- Baby monitor role: a separate team designed the circuit board. Haris did product design: concepts, detailed CAD, and help placing parts on the board.
  Never say the case was built around a finished board.
- Bottle writing panel: magnets in the bottle's surface hold a magnetic whiteboard, and a hook on the bottle carries the pen. The base stores treats.
- The breathing trainer's six settings are confirmed by the numbers engraved in his CAD.
- Low Temperature Heating Device (LTHD; the page file and folder are still `heater`). Haris chose this name over "Tattoo Syringe Warmer". It warms tattoo syringes, the target is 37 °C
  and each channel takes three syringe sizes. How a channel does that isn't in any report, so don't explain it until he does.
  His report's ten-heater test was set to 36 °C, so the page gives 37 as the target and 36 as the test.
  Flexible film heaters, a thermistor per channel, PWM. The syringes in the render are generic: clear barrels with cobalt ink (red ink looked like blood).
  Renders are black and white like the real one, on dusty pink `#dcaabd`. The old cream and orange version is gone, so don't bring it back.
  Keep chip brands and the monitor behind the prototype off the site.
  Haris asked for CAD views here (`cad-*.webp`, rendered grey with edge lines from his STEP file). The Canva cover has the syringe render.
- Breathing trainer: the mouthpiece is clear. Never render it white or solid. The body is one colour, orange `#ff8a12`, on deep teal `#14505c`.
  Haris hated two-tone bodies. Trainers must rest where gravity puts them and never cover each other.
  Assembly order from his CAD, mouth end first: mouthpiece, ring, housing, valve plate (six holes), wheel. The valve plate clips into the back
  of the housing, on the wheel side. An early exploded render had those two swapped and Haris caught it.
  In the home page line-up three stand together (two in front, one on a cream stand) at the same width as the other products.

## Finding his photos and files

His uploads are sorted into one folder per project, kept outside this public repo, with an `INDEX.md` and a `SHEET.jpg` contact sheet in each.
When Haris names a project, open that project's folder only. Never trawl everything, and never bring up another project.

## PDF portfolios

- His own version: packed pages, CAD and prototype photos first, one or two renders at most, project order unchanged. He likes this one.
- Technical version: problem, fix and evidence for each project.

## Canva portfolio (separate from the website)

Chats don't share memory. Record Canva decisions here.

- Old deck `DAHetFCI5uY` "Haris A. B. Ashraf - Product Portfolio" (12 pages): finished. Don't touch it.
- New style, following a reference PDF portfolio Haris supplied. Three files. **Version 3 is the one to build on** (Haris picked it):
  - Version 1: `DAHet2vLnto` "previous version" (6 pages, two per project).
  - Version 2: `DAHetVHiH1w` "bottle sample" (6 pages, two per project, https://canva.link/0hos534zd5mw6vz).
    Haris found the ARAH and Red Light second pages too empty and liked version 1 better there.
  - Version 3: `DAHet0JiSZ4` "version 3" (35 pages: bottle 3, ARAH 2, Red Light 2, Photo Album 2, breathing trainer 3, drinks dispenser 3, chicken coop 3, hair brush 3, trolley 3, baby monitor 2, heater 3, air tester 2, vest 2, breathing mask 2). His idea, and his pick.
    Every new project goes into this file. Versions 1 and 2 are kept for reference only, so don't edit them.
- Never edit an older version to make a new one. Copy the file first.
- Projects so far, in order: Inspire water bottle, ARAH, Red Light, Digital Photo Album, Breathing Trainer, Wearable Drinks Dispenser, Backyard Chicken Coop, Motorised Hair Brush, Foldable Medical Trolley, Baby Monitor, Low Temperature Heating Device, Air Sample Tester, Air Sampling Vest, Industrial Breathing Mask.
  On 30 December Haris moved the ones he finds less impressive to the end (baby monitor, heating device, air tester, vest, mask) and removed the "Worn on the chest" dispenser page. Don't add it back.
  A deck with a contents page needs its page numbers fixed whenever pages move.
- Loaded mat photos are on pages 3, 7, 9, 12, 20, 29 and 31. Haris wants the air tester at exactly two pages.
- Next: other projects, only after Haris says go.
  - 4-in-1 Games Set: previews shown, not approved. He didn't ask for a rebuilt green box. Use the real black box, or his STEP file if he sends it.
  - Breathing trainer and Low Temperature Heating Device: done, three pages each.

Style, from the bottle pages:
- Page 1588 x 1123. Font `YAFdJvSyp_k,3`.
- Page bg `#e9ebea`, teal `#43a098`, tint `#b4d8d3`, ink `#1f2b2b`.
- Title 148px bold white, line height 1.05, letter spacing -0.03, at (64,44). Blurb 22px.
  Photos radius 22. No status, version or year pills ("Prototyped", "2025"): Haris doesn't want them.
- Each project gets its own accent. ARAH uses an amber hero page `#eeb04c`, petrol blue `#123540` for the title.
- Not every project needs all three page types. Haris cut the yellow ARAH hero and the Red Light and Photo Album cinematic pages.
  When he says "add", keep everything already on the page. Show a mockup in chat before changing Canva.
- Cinematic doesn't mean window light. It got repetitive, so take the idea from the product's own story.
- Don't reuse one third-page layout across projects, and avoid uniform photo grids. Photos rounded, cut-outs transparent (he hated white cards behind them).
- Last pages of the bottle, Red Light and Photo Album are white with a soft fade of the project colour in one corner, dark text
  and soft shadows on the cut-outs. The album keeps its navy diagonal, the bottle keeps its yellow circle. ARAH stays petrol blue
  on purpose: Haris saw it in white and chose bottle only. Covers stay in full colour.
- Red Light is sealed against water. Haris confirmed it.
- Page types in version 3:
  1. Hero: title, short blurb, cut-out products.
  2. Cinematic: one full-page image, a headline and one or two short paragraphs. Dark is fine here.
  3. How it was built: his strongest material. Never title or name this page "Prototypes" or "Prototyping".
     Project colour plus one big shape behind the products, a different shape for each project. Flat colour alone looked plain.
     One large focal product or group, backgrounds removed. Around it, two or three rounded photos with their backgrounds kept.
     Every photo has a reason to be there and one short line saying it. No reason, no photo.
     Near-identical prototypes never stand side by side. Group them as one overlapping cluster, or vary size and angle.
     Whole products only, nothing cut by the page edge or by the source photo. Headline top left. Fill the page.
     Rejected: edge-to-edge tiles of raw green cutting-mat photos ("ugly"), flat line-ups of near-twins,
     and small captioned photos floating in empty space.
- Copy sells Haris to clients: one end-to-end designer who takes an idea to an Amazon-ready product.
  No process headlines such as "From CAD to a full print". Don't claim a product is on sale unless he confirms it.
- The pages need real text. Haris said the reference portfolio "isn't empty with zero text".
- Every project gets its own composition. Haris rejected one template for all (circle in the middle,
  small photos and captions around it). No black covers.

What Haris liked and rejected:
- The bottle hero stays: a prototype in hand plus three scattered bottle cut-outs. A full-page render banner was rejected.
- Renders in new colours (navy, coral, yellow), with handwriting on the text pad. The pad and swappable caps are the bottle's selling points.
- No exploded view of the bottle. Haris hated it.
- Name it "Inspire water bottle", not "reusable water bottle".
- No AI-looking sketches or images. Use only his real sketches, photos and renders.
- Be selective: few images, the same aspect ratio, ones that tell the story. Lots of prototypes are good.
  It should be an articulate portfolio, not a pile of random photos.
- Version 3 third page: seven bottles overlapped as one group on a yellow circle, with a column of photos on each side.
  Left: caps on white, two bottles with spare caps. Right, all the same size: caps on the mat, two bottles, base cup.
  Captions must say what the photo shows. He rejected "Size checked in the hand", "Every part comes off" and
  "Two colours, one design". Show him a preview in chat before changing this page. Haris wants this page dense, with no empty space.
  Use the circle and photo columns only on this page.
- Bottle page 2 in version 2: teal diagonal, navy bottle running off the bottom with three caps floating above it,
  cap concepts and three prototype photos on the right. Version 3 uses a Blender render of the three bottles in window light.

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
- Version 3 cinematic page: Blender render of the lit device on a figure in the dark.
- The first version 3 third page (since replaced) followed the ARAH page of his own older portfolio PDF (version 5), which he prefers:
  exploded drawing on a pale V down the left, short "What I solved" list, black render, green CAD, 3D body strip,
  back straps, warm and white light photos, and a large photo of the client wearing it, captioned "My client wearing it."
  Don't bring back the four grey hinge side views. For other third pages, check that PDF's layout first.
  The LED-board and diffuser photos (old `boards-in`, `boards-lid`) cut off the right arm tip, so don't cut those out.
- Story page 4 in version 2: full amber page, sketches drawn on the colour, concept cut-outs, two photos, and a large
  exploded render from his Blender file on the right.
- The old hero (the site lead image, no longer in version 3) is a Blender render from his file: petrol blue device and straps on a
  line-drawn figure. Haris asked for it, and said the colour doesn't have to be black. The real prototype is black.
- Version 3 now: the dark page carries the ARAH name and opens the project. The third page is petrol blue `#1c4d5c` with one
  huge amber V across the whole page, the line figure cut out at the top and a large exploded drawing. He finds plain yellow
  backgrounds ugly. The black render and green CAD were dropped from it.

Red Light notes:
- Version 3 uses Blender renders from his STEP file only on the cinematic page, which he has since cut. Not for the hero:
  Haris wants the real white and black prototypes there, cut out on the red `#e8473a` diagonal.
- The cut cinematic page was: the lit device lying on a dark table, plus an exploded render of the four moulded parts.
- Version 3 last page now: white fading to soft pink, dark plum text `#2b1230`, four prototypes growing across the middle, one strip of the
  three light modes, CAD and mouthpiece as large cut-outs, two stacked photos on the right. No arch, no lights close-up photo.
- The earlier last page (replaced) followed the two Red Light pages of his older portfolio PDF (version 5): "What I solved" list,
  four prototypes growing in size, CAD and the detached mouthpiece on a dark red arch, shells, laid-out parts,
  lights close up, and a row of red and blue, blue, red. Haris hated the earlier emptier version.
- Version 2 (reference only) keeps the older photo layouts.
- Copy kept as general as the site page. No numbers, materials or dimensions, and no competitor teardown photos.
- The site page opens with the real white and black prototypes on the red diagonal. The supplied concept image is not on the site. Don't bring it back.

Air Sampling Vest notes:
- Two pages. Haris rejected the first mockup (old green model, sketch and small photos joined by an orange tube).
  He asked for a Blender remake on the ARAH figure, and approved that version.
- Page 1: pale sage `#d5e3cb`, dark green `#16351f` strip at the bottom with the first sketch and the two white-shirt photos.
- The harness follows his green 3D model, sized by eye. The pump, tube and sampler are generic stand-ins, not his parts.
- The white-shirt photos are only about 360px wide, so keep them small. In the jumper photos the straps
  only show from the back.
- Page 2, "Less fabric. Better fit.": white fading to green, the harness floating with no body, concept sketches 2 and 3,
  the jumper back photo, and close-ups of the tube channel and the pump.
- The site page uses the same renders: sage hero, floating harness, sketches on dark green, back view on sand, sewn photos.
- Leave out the company name and logo, the stock photos from the reports, and anything about patents.

Breathing Mask notes:
- Lilac, indigo and coral. Renders use his STEP file on the ARAH head. That file is the version before the front valve,
  so the valve cap and rubber disc are modelled by eye from his photos, and the filter pads are plain generic discs.
- Nothing here backs filtration performance, so never claim it. No certification, brand comparison, client name or pad brand.
- Canva page 2 puts the parts and three prototypes over a coral curve. His fabric mask Blender file has a hood and a pad assembly not used yet.

Baby Monitor notes (Canva):
- Two pages. Haris cut the mint cover and called the old cot render ugly and unrealistic.
- Page 1: "Baby monitor" is the big title and "No camera. No screen." the smaller line under it. Haris asked for that order, everywhere. White cot in window light, gooseneck wound round the rail.
- Page 2: "Hooks on the cot. Clips on the clothes." with a render of the case clipped to a sleepsuit collar, then the clip, the gooseneck and prototype photos.
  He hated "From concepts to detailed CAD.": the copy has to win clients, so say what the product does and what was solved.

Digital Photo Album notes:
- Last page now: the switched-on album is a cut-out tilted up to the right, above the navy, with the status text on one screen blurred.
  Haris saw it tilted the other way and preferred this. The site uses the same blurred cut-out, upright (`img/album/switched-on.webp`).
- The site renders match Canva: light blue `#bcd3ea`, his own products on the screens. No wooden table.
- Light blue `#bcd3ea` pages, navy `#14284b` text, orange album. Renders come from his STEP file.
- The photos on the rendered screens are his own projects,
  one product per photo on a flat colour. No busy crops.
- Hero: one Blender scene, open album standing behind a closed one, real shadows on light blue. Cinematic: open album standing
  in window light on deep blue, about the hinge. Haris hated the earlier flat renders and the dark wooden table. Third page: navy diagonal, real album
  open and closed, the album switched on, the inside of the case, and the exploded render.
  Haris rejected the printer, grey hinge test and bare red tray photos here.
- Never put the STEP files or 2D drawings in this repo.
