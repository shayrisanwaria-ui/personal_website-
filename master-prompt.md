# Master Prompt: Shayri Sanwaria, Resume Portfolio Website

You are building a personal resume portfolio for **Shayri Sanwaria**, a BBA Finance student at NMIMS whose work is sales, operations and go-to-market. The *experience* should feel like an award-winning creative-developer portfolio: minimal layout, huge type, WebGL distortion, liquid transitions and small interaction details. The *look* (Round 2) is three flat colours: Bluebonnet, Warm White and Blaze Orange (§3); the original mood-board direction is retired (§2).

Read this whole file before writing any code.

---

## 0. How to work

1. Read this file end to end, then open `reference/moodboard.jpg` and look at it closely. It is the visual source of truth for colour, texture and mood.
2. Reply with a short build plan (the phases in §13) and any questions where this brief is ambiguous. Wait for my go-ahead.
3. Build one phase at a time. At the end of each phase, run the dev server, check the pages yourself (no console errors, layout correct at 375 / 768 / 1440 / 1920 px), then tell me what to look at.
4. Never invent facts, numbers, clients or quotes. All copy lives in `/content` and comes from this brief. Copy I still have to write is marked `[TODO]`. Draft copy I need to approve is marked `[EDIT]`.
5. If something here conflicts with good accessibility or performance, flag it and propose an alternative. Don't silently drop it.
6. **Expect changes throughout.** This brief is where we start, not a final spec. I'll be changing colours, copy, layout, animations, images and structure all through the build, wherever needed. Changes can arrive at any phase, including after something is "done". When I ask for one:
   - Make it, and keep it consistent with the rest of the system (same tokens, eases, timing and `/content` files).
   - If it affects other parts of the site, tell me what else it touches before you change them.
   - Treat no earlier decision as locked once I ask to revisit it, including anything in this file.
   - Update this file so it stays the source of truth, and add a line to the change log in §16.
   - Build things so they're easy to change: tokens, copy and image paths live in `/content`, and effects are separate components with their settings exposed at the top.

### Files in this folder
| Path | What it is |
|---|---|
| `master-prompt.md` | This brief |
| `reference/moodboard.jpg` | Colour and texture mood board (do not deploy) |
| `reference/resume.pdf` | Source resume (do not deploy) |
| `public/resume.pdf` | Downloadable resume (deployed) |
| `public/images/...` | Images I will add over time (see §9) |

---

## 1. The reference: what to borrow

**Reference site:** https://www.dionpieters.dev (portfolio of a creative developer who worked at Active Theory).

The site is rendered in WebGL, so a text fetch won't show the motion. This is what it's known for, and what I want carried over:

- **Minimal structure, maximal type.** Name and a few meta lines up top, then a *Works* list of plain text rows. Each row links to its own `/work/[slug]` page. A separate About page has an *Experiences* list with date ranges and an *Awards* block of big counts. Contact is a mailto link.
- **Real-time distortion that reacts to the user.** Images are shader planes that warp and ripple with cursor movement.
- **Subtle chromatic aberration** (RGB channel split) on images, tied to motion.
- **"Buttery" distortion on scroll.** Images bend and stretch with scroll velocity, then settle.
- **Liquid transitions** between pages.
- **Small interaction details** everywhere: text roll-overs, a custom cursor, magnetic links.
- Stack (per public galleries): GSAP + WebGL / three.js, most likely on Next.js.

**Do not copy** its code, assets, copy or fonts (it uses commercial typefaces). Rebuild the *experience* from scratch in Shayri's palette and content.

### Additional animation references
`[TODO: Shayri will add more references here. Format: URL — what to borrow — where on the site.]`

---

## 2. Creative direction (Round 2: flat blue, three colours)

The original direction was "Glass, silk & citrus", taken from the mood board (aqua glass, opal mosaic, crackle tiles, silk, grapefruit, flowers as cut-out stickers). **Round 2 retires the mood-board palette and textures** in favour of three flat colours (§3). What carries over:

1. **Motion and WebGL language.** Distorting image planes, chromatic aberration (now Blaze-tinted), a warping name, liquid page transitions (now a three-card curtain).
2. ~~**Collage stickers.**~~ **Removed (Round 3).** No flowers, stickers or other decorative cut-outs anywhere on the site. Shayri rejected both the vector flowers and cut-outs from her board: "Please don't use any flowers." Do not add decorative elements she has not asked for.
3. ~~**The swatch chip is the signature motif.**~~ **Removed (Rounds 3–4):** no swatch / polaroid cards anywhere (`SwatchCard` and the `.chip` CSS are deleted). Never use the PANTONE® wordmark or logo.

Retired: refraction-through-glass fringes in palette colours, crackle / opal displacement textures, the silk hero shader, grain, the sky and cloud chapters, generated stand-in art.

Restraint rule: the reference is minimal. **Round 4:** exactly three colours and nothing else, split **about 60% Bluebonnet (the ground), 30% Warm White (cream panels, bands and cards with Bluebonnet text) and 10% Blaze Orange (highlights, only ever on blue)**. No tints, opacity mixes, greys, gradients or `color-mix()` anywhere. The richness comes from type (heavy Satoshi Bold), the stacked sections, motion and (when they arrive) her pictures, not from extra colours. Skills received in Round 4 (frontend-design, taste, impeccable, audit-ai-design-slop, ui-ux-pro-max, gsap, Emil Kowalski's animation rules, Three.js) are applied only where they agree with her brief; her palette, fonts and "no flowers / no polaroids / no decorative inventions" always win.

---

## 3. Colour system (Round 2: one palette for the whole site)

Define every colour as a CSS custom property and as a JS/GLSL constant from one source file (`/content/theme.ts`). From Round 2 there are **three colours, used everywhere**: every slide, the case studies, the footer, the preloader and the 404.

| Token | Name | Hex | Role |
|---|---|---|---|
| `--bluebonnet` | Bluebonnet (electric blue) | `#1400C3` | **About 60%.** The ground of the hero, About, the footer, case-page headers and the overlays: one flat colour, no gradient or texture. Also the ink on every cream panel. The last curtain card is this colour, so it lands on the page. |
| `--warm-white` | Warm White | `#F8F2D8` | **About 30%.** Text on blue, and the cream panels: the Experience band, the About card, the Work tiles and pills, the Education cards, the case-page facts band and "What I did" card, the footer marquee band, blank picture placeholders, filled shapes (button, tag, cursor label, logo disc, toast). Bluebonnet text on cream. 10.28:1 either way. |
| `--blaze` | Blaze Orange | `#FF4E02` | **About 10%.** Highlights, only ever on blue: the bio, the location, lane labels, door sublines, Education years and dots, key results on a blue hover state, hover and active states. **Blaze text is large text only: 24px or bigger, or 19px bold (3.49:1 on Bluebonnet).** Graphics (underline, border, dot) are fine at 3:1. |

Derived tokens (CSS, emitted by `cssVariables()`): `.theme-site` on `<body>`: `--bg` Bluebonnet · `--fg` Warm White · `--accent` Warm White · `--highlight` Blaze · **`--muted` and `--line` are now solid Warm White (Round 4: no 75% / 40% tints)** · `--ring` Warm White. **`.theme-cream` (Round 4)** on any cream panel: `--bg` Warm White · `--fg`, `--accent`, `--highlight`, `--muted`, `--line`, `--ring` all Bluebonnet (Blaze is never used on cream). Hierarchy comes from size and weight, never from a lighter colour. JS/GLSL consumers read `theme` and `glslConstants()`.

Rules:
- **Blaze never sits directly on Warm White, nor Warm White on Blaze (2.95:1).** Filled shapes are Warm White with Bluebonnet text. A Blaze ring around a Warm White button keeps a 3px Bluebonnet gap.
- **Round 4: no tints.** Image placeholders are solid Warm White with the slot label in Bluebonnet (DOM and GL texture). Chromatic-aberration fringes (shader and display type, only while scrolling fast) are Blaze. Focus rings are Warm White on blue (Bluebonnet on cream). Text selection is Warm White with Bluebonnet text. The custom cursor turns Bluebonnet over a cream panel (`.theme-cream` / `data-surface="light"`).
- A Blaze element on a cream panel needs a Bluebonnet rim or gap (e.g. the Education dot has a 4px Bluebonnet border; the door frame has a 0.6rem Bluebonnet rim).
- Preloader / transition cards: Warm White, then Blaze, then Bluebonnet last.
- `scripts/contrast-check.ts` prints and enforces the ratios above and fails if a retired hex appears anywhere outside `content/theme.ts` and `reference/`, **and (Round 4) if `color-mix(`, `rgba(` or `hsla(` appears in `app/`, `components/` or `gl/`.**

**Retired (kept under `// retired` in `content/theme.ts`, not emitted as CSS or GLSL, not to be used):** the original mood-board palette: raspberry `#7F2B4F`, atomizer `#99D3E9`, burnt `#C76633`, ketchup `#9A382D`, rooibos `#A23C26`, cordovan `#702F3B`, windsor `#582B36`, zinfandel `#5C2935`, sunburn `#B37256`, auburn `#A15843`, skylight `#C8E0E0`, bluetopaz `#78BDD4`, delphinium `#6198AE`, bluestone `#577284`, turbulence `#4E545B`, deepwell `#2C2A33`, doeskin `#BDAB9B`. The old section colour plan and the scroll colour morph (M8) went with them.

---

## 4. Typography

- **Display: ~~Fraunces~~ → Anton** (see §16, 2026-12-11: re-aligned to the reference look; Fraunces text below is the original brief). Original: Fraunces (Google Fonts, variable: `wght`, `opsz`, `SOFT`, `WONK`), loaded with `next/font/google` and all axes enabled. Use it huge for the name, work rows, big numbers and section titles. Set `opsz` high, `SOFT` 50–100 (the soft, slightly molten forms suit glass and silk) and letter-spacing around `-0.03em`. Use italic for single accent words.
- **The name (slide 1): Satoshi Bold, uppercase, tracking −0.04em** (interim). The brief asks for Rainer (a compressed display sans); that file was not available, so Shayri chose to use Satoshi for now. The font is set in one place (`lib/name.ts`: `family`, `weight`, `tracking`); to move to Rainer, add the file under `app/fonts/`, export a `localFont` from `lib/fonts.ts`, and change `family`. The fit, WebGL warp and fallbacks all measure whatever font is set. Note Satoshi is a normal-width face, so on one line it is shorter than the reference's compressed letters; `NAME.phoneMax` (currently 639) can be raised to stack the name on two lines on desktop too.
- **Slide titles (Round 2, G3): ABOUT and EXPERIENCE** use the name's face (Rainer when supplied, Satoshi Bold until then), caps, tracking −0.04em, Warm White. EXPERIENCE is fitted to the full width by its ink (equal margins of 2.5%); ABOUT is also fitted (Round 4), to the width of its column. Constants (tracking, margin, first-paint `em` and `dx`) are in `lib/name.ts` (`TITLE`); `components/home/SlideTitle.tsx` measures the real glyphs and re-measures on resize and when the font loads. Same face as the name, so a swap to Rainer is one edit in `lib/name.ts`.
- **Text / UI: Satoshi** (Fontshare, free for commercial use), self-hosted with `next/font/local` in 400 / 500 / 700. Meta labels are uppercase, 11–12px, tracking `+0.08em`.
- **Round 4: heavier type, no serif.** Fraunces (the Experience serif) is removed from the code (`lib/fonts.ts`, layout, all CSS). Satoshi Bold (700) is the weight for the name, slide titles, door names, tile names, lane labels, years, school names, bio, buttons, meta labels and list items; running text is Medium (500); Regular (400) is no longer used. Anton stays for the footer ("Let's talk.", the email, the marquee) and the case-page title (`.display`).
- **Fluid scale:**
  - Name: `clamp(4rem, 14vw, 16rem)`
  - Work rows: `clamp(2.5rem, 7vw, 8rem)`
  - Section titles: `clamp(2rem, 5vw, 5rem)`
  - Body: `1rem` to `1.125rem`, line-height 1.5
  - Meta: `0.75rem`
- Fallback pairing if Fraunces feels too soft once built: Instrument Serif + Geist. Ask me before switching.

---

## 5. Tech stack

- **Next.js** (latest stable, App Router, TypeScript), statically generated, deployed on **Vercel**
- **Tailwind CSS** for layout, with CSS variables for theme tokens
- **GSAP** (all plugins are free now): ScrollTrigger, SplitText, CustomEase, Draggable, InertiaPlugin
- **Lenis** (`lenis` package) for smooth scroll, driven by GSAP's ticker
- **three.js** via **@react-three/fiber** (+ drei where it helps), with hand-written GLSL shaders in `/gl/*.glsl`
- `next/image` for every DOM image

Architecture rules:
- **One persistent full-screen WebGL canvas** lives in the root layout, fixed behind the DOM, and survives route changes.
- **DOM-synced planes:** every `<GLImage>` renders a real `<img>` (for SEO, accessibility and fallback) plus a WebGL plane that copies its bounding rect each frame. When WebGL is active the DOM image is `opacity: 0`. Without WebGL it is visible.
- **Page transitions:** a `<TransitionLink>` component runs the out-animation, calls `router.push`, and the new page runs its in-animation.

---

## 6. Site map and content

All copy goes in `/content/site.ts`, `/content/works.ts` and `/content/images.ts`. Components never hard-code text.

### Global header (fixed, minimal)
- A solid Bluebonnet bar (Warm White text). Left: no visible wordmark (removed, Round 1); a visually hidden "Home" link remains for keyboard / screen-reader users
- Nav: **Work** (→ `/#experience`) · **About** (→ `/#about`) · **Contact** · **Resume ↓** (downloads `/resume.pdf`)
- Right: live clock `IST 19:02` + a small pulsing Blaze dot with "Open to work" `[TODO: confirm status]`
- Every nav label uses the letter roll-over (M10)
- Hidden while the hero or footer is under it (`data-hide-header`)

### Home `/`

Order (Round 4): **Hero → About → Experience → Footer**, as **stacked sections**. The Round 3 tunnel is **removed** (Shayri: "I hate the tunnel"); between slides nothing flies: each section simply slides up *over* the one before it, which stays put underneath (sticky cover; `components/home/Stack.tsx`; no scale, no dimming, no extra colour). About is Bluebonnet, Experience is a Warm White sheet with rounded top corners. Anchors (`#about`, `#experience`) land correctly through `scrollTarget()` in `lib/motion/lenis.ts`. Reduced motion / no JS: an ordinary page (no sticky). **Colour split of the page: about 60% blue, 30% cream, 10% orange.**

**1. Slide 1: the name** (flat Bluebonnet). One idea: `SHAYRI SANWARIA`, huge, edge to edge (2.5% margin each side), Warm White, the page's `<h1>`. Size is computed from the width with the real glyph widths (recomputed on resize and when the font loads); one line on desktop and tablet, two lines `SHAYRI` / `SANWARIA` under 640px, each fitted to the width. Drawn in WebGL (see M4); a real `<h1>` stays in the page. Left on the slide: the nav (Work · About · Contact · Resume ↓, Warm White, Blaze on hover; About → `#about`), "Open to work" bottom-left (Warm White, small), **Bengaluru, India** bottom-right (Blaze Orange, 24px bold), a "Scroll" cue (Warm White, jumps to About). Two fields exist in `content/site.ts` and show nothing while empty: `hero.heroGreeting` (to come; position and colour to be given) and `hero.heroBio` (to come; 5 to 6 words, Blaze Orange, ≥ 24px). Removed: header wordmark, "Most recent" text, the IST clock on the slide, the "Sales · Operations · Go-to-market" line, "Hi, I'm Shayri", the silk shader and cursor ripples, grain. The old second slide ("I learn a business from the floor up…") is removed; that line is kept in `hero.line` for the pen-portrait slide to come (and as the site description). The `hero.meta` "Studying" field (not shown) reads Mesa School of Business (2025–29) · BBA Finance, NMIMS (2025–28).

**2. Slide 2: About** (Round 4 layout). See "About" below: the portrait fills the left column; the right column stacks the title, the bio and one cream card.

**3. Slide 3: Experience** (Round 4: a **Warm White band**, Bluebonnet ink). Title **EXPERIENCE** (§4) in Bluebonnet, fitted to the full width. Two **big Bluebonnet arched doors** side by side, **Work** and **Education**, that stretch to fill the rest of the screen (no "Choose a door" line), and a links row (LinkedIn, Email, Resume ↓) in Bluebonnet. Inside each arch: the small logo discs (Warm White, ~3.4rem) in the middle, then the door name (Satoshi Bold caps, Warm White) and, under it, the **subline in Blaze Orange** (19.2px bold; hidden on phones and short screens): Blaze sits *inside* the blue arch, never on the cream. The arch has a 0.6rem Bluebonnet rim; on hover the leaf swings open (`rotateY(-34deg)`) onto a flat Blaze field that stays inside the rim. Press feedback `scale(.98)`.
  - **Work** opens a curved wall of tiles you drag or scroll along, in **four lanes (Round 4)**: **INTERNSHIPS & ROLES**, **PROJECTS**, **SKILLS**, **LANGUAGES**. All four lane labels are the same: **all caps, Satoshi Bold, Blaze Orange** (≥ 19.2px bold), no counts. A **work tile** is a Warm White card with Bluebonnet text: date pill + logo disc (top), name, role · sector. **Hover / focus flips it to Bluebonnet** (cream rim) and shows the headline result in Blaze + "View →"; on touch (no hover) the result is always shown in Bluebonnet (never orange on cream). **Fit rules (Round 4, after the screenshot with clipped circles):** work tiles are never narrower than their content (min 300px; the content is not scaled down), the date pill can truncate, the logo is `flex: none`; **skills and languages are Warm White pills with Bluebonnet text, no group labels** (no "Commercial / Research / People / Tools"), each as wide as its own text (measured from the DOM after the font loads, never guessed from a character count). Lane heights scale with the screen so all four lanes fit (u = (H−150)/750, clamped 0.62–1.1). Skills = the 16 skill items from About, in two rows; Languages = English · fluent, Hindi · native, French · beginner. Tiles no longer fade at the edges (that was an off-palette tint).
  - **Education** opens **four tall cream cards along a timeline (Round 4, replaces the winding path, which left the screen mostly empty)**, oldest first: The Millennium School (2022) → Christ (Deemed to be University) (2024) → NMIMS (2025) → Mesa School of Business (2025). Above each card its start year in **big Blaze Orange** (Satoshi Bold), then a Blaze dot (4px Bluebonnet rim) on a Warm White line that runs through all four; each card has the logo disc at the top and school name (bold), detail and dates at the bottom, filling ~56% of the screen height. The line and cards draw in once (0.4–0.45s each, 80ms stagger, `cubic-bezier(.23,1,.32,1)`); no dragging. Phones: the same thing as a vertical timeline in a scrolling column.
- `/#experience` lands on the slide; the header's Work item points there. Reduced motion / no JS: the same markup, static; doors still open the overlays.
- The header (solid Bluebonnet bar: nav, IST clock, "Open to work") is hidden only while the hero or footer is the **topmost** thing under it (the hero is still under About while covered, and must not hide it).

~~**4. By the numbers**~~ **Removed (Round 3).** The home "By the numbers" section (the polaroid-style swatch cards: INR 1.4M+, 600+, 40%+, INR 490K+, 1st of 30, 1,350+) is gone, because Shayri said to remove the polaroid cards "in every single thing". The figures stay in `content/site.ts` (`numbers`) unused; `SwatchCard.tsx` is deleted (Round 4).

**4. Contact** (flat Bluebonnet). See the footer below.

### Case study `/work/[slug]`
Template (generate static params from `works.ts`). Round 2: every case page is the same flat Bluebonnet with Warm White type and Blaze highlights; the per-project `accent` colour is gone.
1. Header: name, role, dates, sector and the website link (Round 3: `Visit site ↗`; MAST MAHEK shows `Instagram ↗`; `[TODO: website URL]` where none is given yet). **Round 4:** the giant title stays on blue; Role / Dates / Sector / link sit on a **full-width Warm White band** along the bottom of the header (Bluebonnet bold text, Bluebonnet underline).
2. Hero picture: a full-bleed WebGL plane (arrives via the shared-element transition, M6). Per project (`hero` in `works.ts`): `image` = picture or labelled placeholder, `blank` = empty picture space with **no label** (AarthaCrest, waiting for her picture), `none` = no hero at all (Fillo Bakes, no picture)
3. Context: 1–2 lines on what the company/project is (Shayri's own text; `[TODO]` where not yet given)
4. What I did: bullets (below), **on a Warm White card (Round 4)** with Bluebonnet rules. Context is large Satoshi Bold on blue; section gaps were tightened (Round 4) so the page has less empty blue.
5. ~~Numbers: stat polaroid cards~~ **Removed (Round 3)** on every case page ("just the little Polaroid situation… remove that in every single thing")
6. Gallery: 2–6 images with scroll distortion, only where `gallery: true` (not AarthaCrest, Fillo Bakes or Eluno)
7. Next project: a large row; clicking it runs the page-change curtain (M6)

Content per project (from the resume, keep the meaning exact):

**AarthaCrest Estate Advisors LLP**, Founder's Office · Real estate · Nov 2026 – Dec 2026 · website `[TODO]` · blank hero space (no label), no gallery
- Context: AarthaCrest is a Bengaluru-based real estate consultancy that helps first-time homebuyers, investors and sellers buy and sell new apartments, with simple, transparent, personalized guidance.
- Worked in the founder's office in a sales role at a real estate company.
- Made sales calls to 50+ buyers, converted two of them, and worked with DAMAC.
- Helped organize and host an investor event, which is still in process, bringing together around 100 to 150 hot leads of customers who want to either buy to live there or as an investment in Dubai properties.

**Mumbai Pav Co.**, Operations Trainee · Food & beverage · Sep–Nov 2026 · website https://www.mumbaipav.co/
- Context: Mumbai Pav Co. is a Bengaluru-based quick-service restaurant brand, founded in 2024, that serves Mumbai street food like vada pav and pav bhaji at mass-premium prices. It sells through its own store and delivery apps like Swiggy and Zomato, under the tagline "India ka Fast Food."
- Stepped in to run the outlet floor on day one of a staff strike.
- Built and launched two festival menus, scoring ideas on novelty, margin, average order value and brand fit.
- Collected feedback from 300+ customers to guide menu development.
- Took a private-label soda from brief to a shortlist of contract manufacturers.
- Rewrote 8–10 standard operating procedures (SOPs) to standardize kitchen and packaging work.

**Fillo Bakes**, Founder's Office Intern · Bakery · May–Jul 2026 · website https://www.fillobakes.com/ · no hero, no gallery (no picture yet)
- Context: Fillo Bakes is an eggless Japanese bakery in Bengaluru that bakes four kinds of shokupan (Japanese milk bread), from ₹200 a loaf. Customers order on its website and pick a two-hour delivery slot, and its range also includes fruit sandos and a Japanese curry strudel.
- Planned and executed go-to-market for new bakery launches, two mobile bakeries on bikes, and bakery activations aimed at travellers.
- Benchmarked four competing bakeries to shape launch decisions.
- Ran packing, dispatch and day-to-day operations of the bike-based bakery.
- Built brand visibility for the mobile format, earning newspaper coverage, and helped drive significant revenue and marketplace growth.

**Two Brothers Organic Farms case challenge** · Feb–Mar 2026
- Led a 5-week new product sprint from market diagnosis to product design, go-to-market and execution. Ranked 1st among 30 teams.
- Benchmarked competitors and mapped SKU price tiers to find white space, then defined the target segment, JTBD, pricing and packaging.
- Structured an INR 1 crore GTM budget by spend block and KPI (as part of the challenge).

**Eluno**, Sales Intern · Consumer / D2C · Feb–Mar 2026 · website https://eluno.co/ · hero picture, no gallery (only one picture)
- Context: Eluno is building India's premium eyewear destination, a design-first, fashion-forward alternative to Western luxury brands for the modern Indian consumer. It sells curated eyeglass and sunglass frames and lenses, now open at 9 stores in Bengaluru, with personalised in-store styling sessions and precision eye tests.
- Held one-on-one consultations with 600+ customer leads and converted 40%+ into sales, generating INR 1.4 million+ in revenue.

**MAST MAHEK**, Co-founder · Consumer / D2C · Aug–Oct 2025 · no website: Instagram `mastmahek.in` (link text `Instagram ↗` → `https://www.instagram.com/mastmahek.in/`, built from the handle; `[ASK]` to confirm)
- Context: MAST MAHEK is a premium traditional candle brand with Indian scents such as mogra and jasmine.
- Built the venture to INR 490,000+ in revenue at about 17% net margin, starting from 200+ in-person customer conversations.
- Closed 5 B2B deals (about 20% of revenue); website sales added about 10%.
- Ran sales and on-ground operations: evaluated 8+ vendors, onboarded the top 2, and managed deliveries to customers nationwide.

**Salad Days project** · 2025
- Spoke to 300 people to map high-impact offline touchpoints for health-conscious urban consumers, building recall and trust with zero added media spend. Placed 6th.
- Benchmarked wellness and food brands winning recall offline and turned the findings into hybrid online-offline visibility strategies. Selected to present to the founder.

### About (slide 2 of the home page; `/about` redirects to `/#about`)
- **Round 4 layout (built to leave no empty blue):** left column = the portrait **filling the column's whole height** (a 4:5 photo, cover-cropped; until it arrives a solid Warm White block with the slot label; a plain DOM image, `gl={false}`, because the section is opaque); on phones the portrait is a 4:5 block on top. Right column = title **ABOUT** (the name's face, fitted to the column), the **bio** (Satoshi Bold, Blaze Orange, `clamp(1.5rem, 2vw, 2.1rem)`, tight leading, 2 sentences), then **one Warm White card** (Bluebonnet text) holding: Studying + Previously (left) and Languages + Download resume (right), then Skills as a 3-column grid of groups (2 on tablet, 1 on phones).
- Bio (Shayri's own text; **Round 4: only the first and last sentences are kept**, the middle one is removed at her request; the phrase "who keeps ending up where the business actually happens" is kept verbatim): "I'm Shayri, a student at Mesa School of Business and a finance undergraduate at NMIMS, who keeps ending up where the business actually happens. My work sits where customers meet the numbers: research, selling, go-to-market, and the operations that keep it running."
- **Studying** (table): Mesa School of Business, 2025–2029 · NMIMS, BBA Finance, 2025–2028
- **Previously** (smaller): Christ (Deemed to be University), BBA Finance, 2024–2025 · The Millennium School, Grade 10 (2022), Grade 12 (2024)
- **Skills**, grouped (the group labels stay here on About; only the Work overlay's pills have no labels):
  - Commercial: Sales, Negotiation, Go-to-market strategy, Customer management
  - Research: Market research, Competitor analysis, Consumer research
  - Operations: Operations management, Problem solving
  - People: Leadership, Communication, Adaptability
  - Tools: Google Sheets, Canva, CapCut, Lovable
- **Languages:** English (fluent), Hindi (native), French (beginner)
- "Download resume" button (Round 4: Bluebonnet with Warm White text on the cream card, magnetic, press `scale(.97)`) → `/resume.pdf`
- No experience list here: that is slide 3. The About page is not a separate route any more.

### Footer / Contact (Bluebonnet, on every page; Round 4: tighter spacing)
- Giant line in the display face (Anton), Warm White: "Let's talk." `[EDIT]`
- Email as a huge link: **shayrisanwaria@gmail.com**. Click opens mailto (hover: Blaze). A small "Copy" button copies it and shows a toast.
- LinkedIn: https://www.linkedin.com/in/shayrisanwariam8/
- Phone +91 95553 90873, behind a flag `SHOW_PHONE` in `site.ts`, **default `false`**
- Slow marquee: "Sales · Operations · Go-to-market · Consumer research · Negotiation ·" (**Round 4: on a full-width Warm White band, Bluebonnet letters**)
- © 2026 Shayri Sanwaria · local time IST

---

## 7. Motion and interaction spec

Global defaults: eases `expo.out` / `power4.out` for reveals, `expo.inOut` for transitions. Durations 0.8–1.2s. Nothing bounces. Every distortion is **clamped** so content stays readable.

**M1 · Preloader** (≤ 2.2s; skipped on repeat visits in the same session)
- Three cards in the site palette rise over the page with a curved leading edge: **Warm White, then Blaze Orange, then Bluebonnet last**, so the final card is the colour of the page it lands on. A counter `000 → 100` in the corner is tied to real asset loading (fonts + first textures); counter and progress line are Warm White. (The same overlay is the page-transition curtain again since Round 4; the Round 3 tunnel is gone, M6.)
- On complete, the cards lift away (Bluebonnet first, then Blaze, then Warm White) and the name's letters rise in.
- Original brief (retired): three swatch cards dealt with random rotation, the top card scaling to fill the viewport.

**M2 · Smooth scroll**
- Lenis with `lerp ≈ 0.1`, driven by `gsap.ticker`. Call `ScrollTrigger.update` on Lenis scroll.
- Expose smoothed **scroll velocity** in a global store for the shaders.
- Same-page hash links (`#about`, `/#about`) glide via Lenis to the section's *stacked* position (`scrollTarget()`, Round 4); deep links to a `#hash` scroll to the target after init.

**M3 · Scroll distortion on all GL images**
- Vertex: bend the plane along Y in proportion to scroll velocity (a gentle curl), clamped.
- Fragment: chromatic aberration in proportion to velocity. Max UV offset ≈ 0.012. Fringes are tinted **Blaze Orange** (Round 2). Display type gets the same fringe in CSS (`--fx`) only while scrolling fast; at rest there is none.
- Images settle back to flat within about 0.6s once scrolling stops.
- Images also do a soft scale `1.15 → 1` parallax inside their frame as they cross the viewport.

**M4 · REPLACED (Round 1) by the name warp.** The silk shader and cursor ripples are removed (code deleted: `components/Silk.tsx`, `gl/SilkPlane.tsx`, `gl/trail.ts`, `silkFrag`). In their place, `components/home/HeroName.tsx`:
- The fitted name is drawn to a 2D canvas at device pixel ratio and used as a texture on a full-width plane in a small WebGL canvas of its own (the shared stage sits behind the opaque blue panel, so it cannot show it). `<h1>` stays in the DOM, visually hidden while WebGL runs. It draws only while the hero is on screen.
- Warp: letters bend and stretch around the cursor, more the faster it moves, and with scroll speed. A thin Blaze Orange fringe appears only on warped edges. Settles to crisp in about 0.6s (velocity decays with a 0.17s time constant); distortion is clamped so the name always reads.
- Entrance (once, after the preloader): each letter rises from behind a mask while a vertical stretch relaxes (`1.6 → 1`), stagger 0.04, 1.2s, `expo.out`. (Default; `reference/slide-1-motion/` frames, if added, win.) The slide titles (About, Experience) reuse this reveal without the cursor warp (§4).
- Fallbacks: reduced motion or no WebGL → the same name as live text in Warm White, fitted the same way, with a simple fade-in; no JS → CSS container-width sizing.

**(old) M4 · Hero: silk + ripples, no longer built**
- Full-bleed shader: domain-warped fbm noise blending skylight (base) with slow-drifting veins of atomizer, raspberry, burnt and sunburn. Low contrast, slow (about 30s loop feel), so the name stays highly readable.
- Cursor trail: draw the cursor path into a low-res offscreen buffer with decay and use it as a displacement / ripple map, like touching water over glass pebbles. On touch devices, tapping makes a ripple.
- Name micro-interaction: letters near the cursor shift Fraunces `wght` (300 → 700) and `SOFT`, eased by distance.

**M5 · Work hover reveal (the signature effect)**
- **Status (Round 2):** on the front page this is the Work wall's tile hover: the tile's border turns Blaze, name and role slide up, the headline result (Blaze, 19.2px bold) and a "View" link appear, and the cursor becomes a Warm White "View" disc. The crackle / opal displacement textures are retired, so the displacement-map bullet below is not built. The row-list version below is the original brief.
- On row hover, a GL image plane (4:5, framed like a swatch card with name/role/year in the label strip) appears near the cursor.
- It follows with lag (lerp 0.08–0.12), tilts/skews with horizontal cursor velocity, and its ripple + RGB-split strength scales with cursor speed.
- Moving between rows morphs the image with a **displacement-map transition** using the crackle-tile or opal texture (images shatter and re-form along mosaic lines).
- Row text: the hovered row's letters roll up (a duplicate line slides in from below). Other rows fade to 35% opacity. The metric slides in on the right.
- Cursor becomes a Warm White disc labelled "View" (Bluebonnet text).
- Keyboard focus on a row triggers the same reveal, with the image anchored to the row.

**M6 · Liquid page transitions**
- **Work → case study (shared element):** on click, the hover plane animates (about 1.1s, `expo.inOut`) from the cursor position to the case-study hero's rect while the list fades. The route changes under it, and the new page mounts with the plane already in place.
- **Other navigation (Round 4: the curtain is back):** every page change runs the **three-card curtain** again (Warm White, then Blaze Orange, then Bluebonnet last; curved leading edge; the destination's name in the middle), exactly as in Round 2; the same overlay is the preloader. The Round 3 tunnel transition is removed. In the static preview each page is its own document, so the curtain closes, the browser navigates, and the next page opens on the lifted curtain (`ss-in` flag).
- Browser back/forward: the new page is covered at once and the curtain lifts. Reduced motion: plain navigation.

**M7 · Text reveals**
- SplitText into lines with a mask. `yPercent 110 → 0`, stagger 0.08, about 1.1s, triggered at 85% viewport.
- Big headings split into characters. Meta labels fade in with a small y offset.

**M8 · Section colour morph: REMOVED (Round 2).** The background and text no longer change between sections; every section is flat Bluebonnet with Warm White text and Blaze highlights (§3).

**M9 · Count-up numbers**
- Stats count from 0 when they enter view (about 1.6s, `power3.out`), keeping prefixes and suffixes (`INR`, `+`, `%`, `1st of 30`).
- Each swatch card tilts slightly toward the cursor on hover (3D, ≤ 6°).

**M10 · Micro-interactions**
- Custom cursor (Round 2, G2): an **8px Warm White dot**, lerped; over links and buttons a **ring of at most 32px**; over things with a label a **disc of at most 64px** in Warm White with a Bluebonnet label (Satoshi 700, 12px: "Open", "View", "Drag", "Copy", "Mail", "Download"). On a Warm White surface (`data-surface="light"`) it flips to Bluebonnet with a Warm White label. Hidden on touch devices.
- Magnetic buttons and links (strength about 0.3, released with elastic ease).
- Link underlines draw in from the left on hover and exit to the right on leave.
- Letter roll-over on nav labels and buttons.
- Live IST clock in the header.
- Copy-email toast.

**M11 · Collage stickers: REMOVED (Round 3).** No flowers or stickers anywhere (`components/home/Stickers.tsx`, `public/images/stickers/` and the sticker slots in `content/images.ts` are deleted). Shayri: "Please don't use any flowers. I don't want flowers."

**M12 · Texture overlay: REMOVED (Round 2).** The film-grain overlay and the optional crackle texture are gone; the blue stays flat everywhere.

**M13 · Footer**
- The giant email reacts to the cursor (letter weight shift, as in M4).
- The marquee speeds up slightly with scroll velocity.

**Additional references** from §1 get added here as M14+ when I send them.

---

## 8. Responsive, accessibility, reduced motion

**M13 · Stacked sections (Round 4; replaces the Round 3 scroll tunnel)** (`components/home/Stack.tsx`, CSS in `app/home.css`)
- Hero and About are `position: sticky` covers; the next section slides up over them. A cover sticks at `top: min(0, innerHeight − its height)` (`--stick`, kept current by a ResizeObserver), so a section taller than the screen is read to its end before it is covered. Experience is the top sheet (Warm White, rounded top corners) and is not sticky.
- **Gotcha (documented in `home.css`):** a sticky section with a plain rectangular opaque fill makes Chromium cull the hero's WebGL canvas behind it, even above the section's top edge (the name vanishes while About slides up). About therefore has rounded top corners (blue on blue, so unseen), which avoids it. Do not remove the radius.
- Reduced motion and no JS: no sticky, an ordinary page.
- Removed with the tunnel: `TunnelGap.tsx`, `TunnelScene.tsx`, `lib/tunnel.ts`, `home.tunnel` copy, the tunnel CSS.

**M14 · Micro-interactions (Round 4, from the Emil Kowalski / taste skills)**
- One strong ease-out curve for UI motion: `--ease-ui: cubic-bezier(0.23, 1, 0.32, 1)`. UI transitions are under 300ms (the door swing and the Education draw-in are the only longer ones). No `transition: all`; no `ease-in` on UI; never `scale(0)`.
- Press feedback `:active { transform: scale(.97) }` (160ms) on buttons and links-as-buttons (Download resume, Close, Copy, door `.98`, room links). Hover on touch devices is not relied on.
- Underline links draw in (`text-decoration-color`, 200ms); work tiles flip colour (250ms); the cursor and reveals are unchanged. Reduced motion switches the transitions and the Education draw-in off.

**Mobile / touch**
- No custom cursor and no hover-follow.
- The Work wall is a drag-or-scroll strip with a fixed 150px label column (Round 4); the case-study list becomes stacked rows, each showing its 4:5 image inline. Scroll distortion stays but at about 50% strength.
- WebGL canvases render at reduced resolution. Device pixel ratio is capped at 1.5.

**`prefers-reduced-motion: reduce`**
- Native scroll (no Lenis), no distortion, no shader motion; the name and slide titles are static live text (Warm White).
- Preloader shows instantly. Reveals become opacity fades ≤ 200ms. Page transitions become a simple crossfade.

**No WebGL** (or a context loss): show the DOM images / flat placeholders and the name as live text on the flat blue. Everything still works.

**Accessibility**
- Semantic landmarks, one `h1` per page, real text in the DOM (never text drawn only in canvas).
- Visible focus rings (Warm White on the blue). Full keyboard navigation of the Work list.
- Alt text for every image from `images.ts`.
- Respect the contrast table in §3.

---

## 9. Image slots and placeholders

Images arrive over time, so the site must look intentional **before** they exist.

- `/content/images.ts` is the single manifest: slot id → path, alt text, aspect ratio, focal point.
- `<GLImage slot="...">` loads the file if it exists. Otherwise it renders a placeholder (**Round 4: solid Warm White, no tint**) with the slot id and the required size in Bluebonnet, small Satoshi Bold. GL planes get the same placeholder as a canvas texture. The About portrait is a DOM image (`gl={false}`) because About is opaque.
- Add `npm run images:check` to list every missing slot with its required size.
- Round 3: a case page's hero can be `blank` (an empty picture space with **no label text**, for a picture still to come: AarthaCrest) or `none` (no hero at all: Fillo Bakes); `gallery: false` hides the gallery (AarthaCrest, Fillo Bakes, Eluno).

| Slot | Path | Aspect | Min size | Used in |
|---|---|---|---|---|
| Portrait | `public/images/about/portrait.jpg` | 4:5 | 1600×2000 | About |
| Work covers (×7) | `public/images/work/[slug]/cover.jpg` | 4:5 | 1200×1500 | Hover reveal, mobile list, case-study hero |
| Work wide hero (optional ×7) | `public/images/work/[slug]/hero.jpg` | 16:9 | 2400×1350 | Case-study hero (if missing, use the cover in a split layout) |
| Work gallery (2–6 each) | `public/images/work/[slug]/gallery-01.jpg` ... | any | 1600px long side | Case studies |
| Logos (×11) | `public/images/logos/<id>.png` or `.svg` | 1:1 | 512×512 | Door faces, work tiles, education stops (ids: aarthacrest, mumbai-pav-co, fillo-bakes, eluno, mast-mahek, two-brothers, salad-days, mesa, nmims, christ-university, millennium-school) |
| Social card | `public/og.jpg` | 1.91:1 | 1200×630 | Open Graph (generate one from type + palette if I don't supply it) |

Round 2: the displacement textures and the generated stand-in art are retired (the transitions are the three-card curtain, back in Round 4; missing images are flat placeholders).

Image pipeline: AVIF/WebP via `next/image` for DOM images. GL textures preloaded and kept ≤ 300 KB each.

---

## 10. Performance budget

- LCP < 2.5s on a mid-range phone over 4G. The hero text must paint before WebGL finishes loading.
- Lighthouse targets: Performance ≥ 85 (desktop), Accessibility ≥ 95, SEO 100.
- Lazy-load the WebGL stage after first paint. Pause the render loop when the tab is hidden. Cap device pixel ratio at 2 on desktop.
- Dispose of textures and geometries on route change. No memory growth after 20 page transitions.

---

## 11. SEO and meta

- Title: "Shayri Sanwaria — Sales, Operations & Go-to-Market"
- Description from the hero line
- Open Graph and Twitter cards (`summary_large_image`) using `og.jpg`
- A per-project title and description on every case study
- JSON-LD `Person` schema (name, url, email, LinkedIn, **`alumniOf`: Mesa School of Business and NMIMS**, both `CollegeOrUniversity`, built from the education entries marked `studying` in `content/site.ts`)
- `sitemap.xml`, `robots.txt`
- Favicon: an "SS" monogram in Warm White on Bluebonnet; `theme-color` Bluebonnet

---

## 12. Project structure

```
app/
  layout.tsx            # fonts, Lenis provider, GL stage, cursor, header, footer, JSON-LD (no grain since Round 2)
  page.tsx              # Home: <Stack> Hero → About → Experience (+ footer from the layout)
  home.css              # all front-page styles (flat Bluebonnet slides, titles, About, doors, overlays)
  globals.css           # tokens, base, cursor, chip, curtain, header
  not-found.tsx         # 404
  work/[slug]/page.tsx  # generateStaticParams from content/works.ts
  # /about is a redirect to /#about (next.config.ts), not a page
components/
  home/                 # Stack, Hero, HeroName, SlideTitle, AboutSlide, ExperienceSlide, Overlay, WorkWall, EducationTimeline
  ...                   # GLImage, Curtain (preloader + page-change cards), Cursor, Header, Footer, Logo, Marquee, Clock... (Round 4 deleted: TunnelScene, TunnelGap, lib/tunnel.ts, SwatchCard, WorkList, WorkFX, FitName)
gl/                     # Stage, image planes, shaders (scroll distortion + Blaze fringe), registry
content/
  site.ts               # copy, links, flags (SHOW_PHONE), meta, about, home (portals, overlay copy)
  works.ts              # projects
  images.ts             # image manifest
  theme.ts              # palette tokens (shared by CSS + GLSL); old palette under `retired`
lib/                    # stores (scroll velocity, cursor), motion (lenis, reveals, interactions), name.ts (name + slide-title fit constants), utils
scripts/                # build-demo.sh (static preview), contrast-check.ts (palette + retired-hex guard), images-check.ts
public/                 # images, resume.pdf, og.jpg
reference/              # moodboard.jpg, resume.pdf, retired/ (generated art + scripts; not deployed)
```

---

## 13. Build phases (stop and report after each)

Changes can come at any point (see §0, step 6). Fold them into the current phase, or note them for a later one, and tell me which.

1. **Foundation.** Scaffold, fonts, theme tokens, content files, all routes with a static layout and the full copy. Image placeholders working. *Done when:* every page reads correctly with no animation at all.
2. **Motion layer 1.** Lenis, text reveals (M7), ~~section colour morph (M8)~~ (removed, Round 2), count-ups (M9), cursor + micro-interactions (M10), marquee.
3. **WebGL stage.** Persistent canvas, DOM-synced planes, scroll distortion + chromatic aberration (M3), ~~hero silk + ripples (M4)~~ (replaced by the name warp).
4. **Signature.** Work list hover reveal with displacement transitions (M5), liquid page transitions + shared element (M6), preloader (M1), ~~stickers (M11)~~ (removed, Round 3), ~~grain (M12)~~ (removed, Round 2), scroll tunnel (M13, Round 3).
5. **Hardening.** Mobile behaviour, reduced motion, no-WebGL fallback, accessibility pass, performance pass, SEO, `images:check`, deploy to Vercel.

**Definition of done:** no console errors; tested at 375 / 768 / 1440 / 1920 px; tested with reduced motion on and with WebGL disabled; Lighthouse targets met; every `[TODO]` and `[EDIT]` listed back to me in a final checklist.

---

## 14. Rules

- Don't copy the reference site's code, assets, text or fonts. **Exception (Round 1):** the hero name was asked for in the reference's own face (Rainer), to be supplied by Shayri; until that file arrives it is set in Satoshi Bold (see §4). The slide titles use the same face.
- Don't use the PANTONE® name, logo or wordmark in the design. Swatch cards carry Shayri's mark.
- Don't invent numbers, clients, testimonials or logos. Don't add sections I didn't ask for (no testimonials, blog or services page).
- No generic template look: no centred hero with a gradient blob, no three-card feature row, no stock icons.
- **Palette rule (Round 2):** only Bluebonnet, Warm White and Blaze, as in §3. No gradients, textures, clouds, grain or drop shadows; Blaze text only ≥ 24px (or 19px bold); Blaze and Warm White never touch. `npx tsx scripts/contrast-check.ts` must pass.
- Motion should feel like a single system: same eases, same timing family, clamped distortion.
- Keep every colour, string and image path in `/content` so I can edit without touching components.

---

## 15. Open items for Shayri

- `[TODO]` Availability / "Open to work" status (and from when)
- ~~`[TODO: city]`~~ **Bengaluru, India** (filled in: `hero.location`; shown on slide 1 in Blaze Orange).
- `[TO COME]` Rainer Bold font file (name and slide-title face; Satoshi Bold until then), the hero greeting line (position and colour to be given), the 5 to 6 word hero bio (Blaze, ≥ 24px), and `reference/slide-1-motion/` frames.
- `[TO COME]` Logos, 512×512 at `public/images/logos/<id>.png|svg` (11 ids: aarthacrest, mumbai-pav-co, fillo-bakes, eluno, mast-mahek, two-brothers, salad-days, mesa, nmims, christ-university, millennium-school); the About portrait (4:5, 1600×2000); `og.jpg` (1200×630); favicon; case photos; AarthaCrest's picture (hero space is waiting, no label) and website URL; Two Brothers and Salad Days websites (never guessed).
- `[TODO]` 1–2 context lines for Two Brothers and Salad Days (the other five are in; Round 3)
- `[EDIT]` Hero line and footer line. (The derived "1,350+ conversations" stat is no longer shown: the home numbers section is removed.) (The About bio is Shayri's own text, so its `[EDIT]` marker is removed.)
- Decide on `SHOW_PHONE` (default off); whether to keep the header clock / status / mark.
- Round 3 open items: ~~Skills label style~~ (done in Round 4: all four lane labels match); Instagram link wording (`Instagram ↗` → `instagram.com/mastmahek.in`, built from her handle, confirm it is the right profile).
- Round 4 open items: **more design skills were promised ("4 to 5 more"); four arrived, so any further one will be applied on arrival.** Confirm the stacked-section transition and the cream Experience band; the About bio font/size is my choice from the taste skill (Satoshi Bold, Blaze); the Rainer font would replace Satoshi in the name and slide titles only.
- More animation references for §1 / §7

---

## 16. Change log

This brief will change throughout the build. Record every change I ask for here (newest first), and update the section it affects.

| Date | Section | What changed | Why |
|---|---|---|---|
| 2026-12-14 | §6 Work overlay | Work tiles now always show their summary text (the existing `summary` line) between the role and the View link, so nobody has to open every tile. The hover-only result line and the touch special case are gone; tiles are taller (min 240px). **Undo:** git tag `before-work-text` marks the state before this change (`git revert` the commit after it, or `git reset --hard before-work-text`) | Shayri: nobody will click every experience, put the text in the blocks; and give me a way back |
| 2026-12-14 | §6 Hero | Hero simplified: name, one line (draft `hero.line`, Blaze, 24px+), "Bengaluru, India", and three links (Work, LinkedIn, Email). Scroll cue and "Open to work" dot removed from the hero. Hero and About are no longer sticky covers (plain flow, no scroll-over effect). Header hide check re-runs for the first 4s so it hides on load. | Shayri: first page should be simpler and direct (answers: name + one line + 3 links) |
| 2026-12-14 | §6 About | Languages and "Previously" removed (data, card and CSS). Card = Studying (Mesa, NMIMS) + resume button + skills. Bio unchanged: Shayri chose "rewrite the bio", options to be drafted and picked by her | Shayri: remove languages, remove previously |
| 2026-12-14 | §6 Work / Education overlays | Work wall: Languages lane removed (three lanes). Education overlay replaced: one big Mesa School of Business card with logo, then NMIMS, Christ, The Millennium School as small text with small logos. Education door subline is "Mesa · NMIMS" and shows the Mesa and NMIMS logos | Shayri: education text looked bad; Mesa on top, others small; no languages |
| 2026-12-14 | §6 Case pages | Poster title and wide hero image removed. One short page per role/project: small header (name, role, dates, sector, site), Context, What I did (cream card), Highlight (the existing `metric`), optional gallery, then the other roles and projects as plain rows below. `FitText` deleted | Shayri: smaller page, small words, follow-ups below on one page |
| 2026-12-12 | §2, §3, §9 | **Exactly three colours, 60 / 30 / 10.** Bluebonnet ground ~60%, Warm White panels ~30% (Bluebonnet text; `.theme-cream`), Blaze ~10% (only on blue). All tints removed: `--muted` / `--line` are solid, placeholders (DOM + GL) are solid Warm White, work tiles are solid cream cards, the door leaf is solid blue, the edge fade on tiles is gone, the Blaze text-shadow fringe is solid, `color-mix` / `rgba` are gone from the code; `contrast-check.ts` now fails on them. | "The primary colour has to be 60%, white 30%, orange 10%… please don't use any other colours other than these three" |
| 2026-12-12 | §4 | **Bolder type, no serif.** Fraunces removed entirely; Satoshi Bold for names, titles, labels, bio, buttons, list items; body Medium; Regular unused. | "Try to use more bold fonts" |
| 2026-12-12 | §6 Home, §7 M13, §12 | **Tunnel removed; stacked sections instead.** `TunnelGap`, `TunnelScene`, `lib/tunnel.ts`, `home.tunnel` copy and tunnel CSS deleted. Hero and About are sticky covers; About slides over the name and the cream Experience sheet slides over About. Anchors use `scrollTarget()`. Chromium canvas-culling gotcha handled with the radius on About. | "I hate the tunnel. Let's change that." (my suggestion 1 of 4, adopted) |
| 2026-12-12 | §7 M6, M1 | **Page changes use the three-card curtain again** (the tunnel transition is gone). Same overlay is the preloader. | Follows from removing the tunnel |
| 2026-12-12 | §6 Home (Experience) | Experience is a **full-width Warm White band** with a Bluebonnet title and **two large Bluebonnet doors** (name + Blaze subline inside the arch, bigger logo discs; the Blaze glow stays inside a blue rim). | 60/30/10 split; less empty blue; Blaze never touches cream |
| 2026-12-12 | §6 Home (Work overlay) | **Fit fixes:** tiles never narrower than their content (date pill + logo circle no longer spill out); skills pills sized from the measured DOM text, **group labels removed**; new **Languages lane** (English · fluent, Hindi · native, French · beginner) separate from Skills; **all four lane labels** (INTERNSHIPS & ROLES, PROJECTS, SKILLS, LANGUAGES) are caps Satoshi Bold Blaze; tiles are cream cards that flip to blue on hover. | Her screenshot: circles cut at the tile edge, chips overflowing; "remove commercial, research, people, tools… make another section for languages" |
| 2026-12-12 | §6 Home (Education) | **Education timeline redesigned:** four tall cream cards along a line, years in big Blaze, Blaze dots with a blue rim, draw-in animation; phones get a vertical timeline. The winding drag path (and its `path-*` CSS) is removed. | "I don't like how the education timeline looks… I don't like so much empty space" |
| 2026-12-12 | §6 About | **Bio cut to the first and last sentences** (the "I co-founded MAST MAHEK… four companies" sentence removed). **Layout rebuilt**: portrait fills the left column; ABOUT fitted to the right column; bio in Satoshi Bold Blaze (font left to the taste skill); one cream card for Studying / Previously / Languages / Download / Skills. | Her bio and font complaint; "a lot of blue and a lot of empty space" |
| 2026-12-12 | §6 Case page, Footer | Case header facts on a full-width cream band; "What I did" on a cream card; context set bolder; gaps tightened; footer spacing tightened, email scaled to fit one line on phones, marquee on a cream band. | Less empty blue; 60/30/10 |
| 2026-12-12 | §7 M14 | **Micro-interactions** from the supplied skills: one ease-out curve, <300ms UI transitions, `scale(.97)` press feedback, underline draw, no `transition: all`. | Emil Kowalski / taste skills |
| 2026-12-12 | §12 | Dead code deleted: `SwatchCard`, `WorkList`, `WorkFX`, `FitName` and their CSS (`.chip`, `.row*`, `.fit-name`). | Polaroid cards and the old list were already retired |
| 2026-12-11 | §7 M13 | Tunnel side walls (Blaze) no longer fade into the distance: the mask made them semi-transparent Blaze over blue, which read as pink/purple. Warm White floor/ceiling still fade. | Shayri's earlier "ugly pink" complaint |
| 2026-12-11 | §6 Home, §7 M6, M13, §12 | **Page changes use the tunnel too.** Opening a case page, going Next, going back to the home page, and browser back/forward now fly through the words-tunnel (iris open → route change → iris close) instead of the three-card curtain; the curtain stays for the preloader only. The destination-name label that the curtain showed is gone. Shared `TunnelScene` / `lib/tunnel.ts`; `TunnelGap` refactored onto them. | Shayri: "I want the tunnel animation by changing every single page." |
| 2026-12-11 | §6 Home | **Home "By the numbers" section removed** (its cards were the same polaroid cards; "remove that in every single thing"). The tunnel after Experience now leads into the footer. Data and `SwatchCard` kept, unused. | Shayri: "just the little Polaroid situation… Remove that in every single thing." (She had picked "keep it" on a clarifying card before re-sending the full request; the written request is followed. One-line revert.) |
| 2026-12-11 | §6 Work wall | **Flat number tiles removed from the Work overlay** (INR 1.4M+, 600+, 40%+, INR 490K+, 1st of 30, 1,350+) along with their CSS. The Projects lane now ends after Salad Days. Work tiles' hover headline (e.g. "Dubai property investor event") is unchanged. | Shayri: "Things like this, please remove in every experience." |
| 2026-12-11 | §6 Home, §7 M13, §12 | **Scroll tunnel on the home page.** `TunnelGap` between Hero → About, About → Experience and Experience → Footer: a scroll-scrubbed 3D tunnel of giant words (`home.tunnel.words`), Warm White floor/ceiling, Blaze walls, with an iris (clip-path circle) open/close instead of a fade (an opacity fade showed muddy purple/pink). Gap = 100svh + 170svh of scroll. Reduced motion / no-JS: gaps are 0 and nothing renders. Anchors (`#about`, `#experience`) land exactly at the section top. | Shayri: "The animation for the scrolls still has to be in a tunnel format… I want the tunnel animation by changing every single page." |
| 2026-12-11 | §2, §6, §7 M11, §9, §12 | **Flowers and stickers removed entirely.** I first cut real orchid/hibiscus/lily from her mood board, then removed everything (code, CSS, `public/images/stickers/`, three image-manifest slots) when she said no flowers. About portrait is a plain 4:5 picture space again. | Shayri: "Please don't use any flowers. I don't want flowers." (after rejecting the vector flowers) |
| 2026-12-11 | §6 About | Languages: **French (beginner)** added after English (fluent) and Hindi (native). | Shayri |
| 2026-12-11 | §6 Experience, home.css | Under the two doors, the sub-lines ("Internships, roles & projects"; Mesa • NMIMS • Christ • The Millennium School) are **Blaze Orange** (Satoshi Bold 19.2px). In the Work overlay the **INTERNSHIPS & ROLES** and **PROJECTS** row labels are **all caps Satoshi Bold in Blaze Orange** (the font of the name), and the counts (5 / 2) are removed. Phone label column widened 128 → 150px so "INTERNSHIPS &" fits. Skills label left as it was. | Shayri: make the text orange; "Remove numbers under internships, roles, and projects… written in all caps and the font I've given before for Shayri Sanwaria." |
| 2026-12-11 | §6 Case study, §9 | **Polaroid stat cards removed from every case page** (the "Numbers" block and `stats` data are deleted; SwatchCard no longer used on case pages). Hero is now `image` / `blank` / `none` per project and the gallery is optional per project: AarthaCrest = blank hero space with **no label**, no gallery; Fillo Bakes = no hero, no gallery; Eluno = hero, no gallery; the rest unchanged. Website link text comes from `websiteLabel` (MAST MAHEK: `Instagram ↗`). | Shayri: "remove the polaroid cards… remove that in every single thing", "no picture for Fillo Bakes, so remove the gallery and the hero", "remove gallery" for AarthaCrest and Eluno |
| 2026-12-11 | §6 Case study | **Case-study content from Shayri** (verbatim): AarthaCrest bullets 2–3 (50+ buyers, converted two; investor event "still in process", ~100–150 hot leads) and context; Mumbai Pav Co. website https://www.mumbaipav.co/, context, "two festival menus", "300+ customers", "8–10 SOPs"; Fillo Bakes website https://www.fillobakes.com/ and context; Eluno website https://eluno.co/, sector Consumer / D2C, context; MAST MAHEK sector Consumer / D2C, context, Instagram `mastmahek.in` (no website); MAST MAHEK "What I did" bullets unchanged on purpose. | Shayri |
| 2026-12-11 | §6 Work wall | **Mumbai Pav Co. tile metric** changed "250 customers surveyed" → "300+ customers surveyed" to match her new "300+ customers" (my consistency change, not asked; revert if she prefers). | Consistency |
| 2026-12-11 | §3 / globals.css | Case-page "Next role" title floor lowered (`--t-case: clamp(5rem…)` → `clamp(3rem…)`): a long single word (AARTHACREST) overflowed phones by ~50px and caused sideways scrolling on the MAST MAHEK page. Visible only on phones. | Bug found while testing Round 3 |
| 2026-12-11 | §6, §12, §7 M2 | **Architecture: the front page is now normal-flow, flat-blue sections** (Hero → About → Experience → By the numbers → Footer). The pinned sticky "journey" (sky shader, door, CSS-3D tunnel, chapter dots, jmark, frame, paged one-gesture-per-chapter scrolling and the abstract-time timeline) is removed: `components/journey/*`, `lib/journey.ts`, `app/journey.css`, `lib/motion/morph.ts` and `lib/motion/theme-of.ts` deleted; replaced by `components/home/*` and `app/home.css`. Why: with the clouds gone there is nothing to fly through, and the longer About cannot fit a pinned 100svh stage on phones and short laptops. Consequence: no forced one-gesture-per-slide paging (can be added back as scroll-snap if wanted). Hash links glide (Lenis `scrollTo` from a capture-phase click handler in `lib/motion/lenis.ts`, replacing Lenis' own `anchors` option, which let next/link's instant jump fight the glide); `initPage` scrolls to a deep-linked `#hash` after init. | Round 2 (clouds removed; About moved up) |
| 2026-12-11 | §3 Colour (G1) | **One palette for the whole site**: Bluebonnet `#1400C3` flat background, Warm White `#F8F2D8` text and every filled shape, Blaze `#FF4E02` highlights (text only ≥ 24px, or 19px bold). Applies to every slide, case study, footer, preloader and the 404. Muted = Warm White 75% (5.92:1; never under 70%). Blaze is never placed directly on Warm White or the reverse (2.95:1): filled shapes (button, tag, cursor label, swatch frame, logo disc) are Warm White with Bluebonnet text; a Blaze hover ring around a Warm White button sits behind a 3px Bluebonnet gap. Old palette retired under `// retired` in `content/theme.ts` (17 hexes, not emitted as CSS/GLSL); `scripts/contrast-check.ts` now fails if a retired hex appears anywhere else (it found none; the only leftovers are inside `content/theme.ts` and `reference/`). No gradients, textures or drop shadows (the two black card shadows were removed). Image placeholders: Warm White 10% on blue with the slot label in Warm White (DOM and GL texture); shader fringes Blaze; focus rings Warm White; selection Warm White with Bluebonnet text; theme-color = Bluebonnet. | Round 2 G1 |
| 2026-12-11 | §7 M8, M12 | **M8 (colour morph) removed** (`lib/motion/morph.ts`, `theme-of.ts`, `data-theme`, `sectionThemes`, `caseTheme`, per-case `accent` field gone). **M12 (film grain) removed everywhere** (grain element and CSS deleted). | Round 2 G1 |
| 2026-12-11 | §9 Images | Generated stand-in art and the displacement-texture slots retired (`public/images/generated/` → `reference/retired/generated-art/`, `scripts/generate-art.py` and `dump-slots.ts` → `reference/retired/`, `npm run images:art` removed; `tsconfig` excludes `reference`). Missing images are now flat Warm White 10% placeholders with the slot label. Logo id `mesa` added (11 logo ids). Sticker slots renamed neutrally ("Orchid / Hibiscus / Lily cut-out"). | Round 2 G1 |
| 2026-12-11 | §7 M1, M6 | Preloader / page-transition curtain has **three cards: Warm White → Blaze → Bluebonnet last** (`.pa` / `.pb` / `.pc`); it lifts Bluebonnet first. The Blaze band is visible only during the transition. Header is a solid Bluebonnet bar, hidden while a `[data-hide-header]` section (hero, footer) is under it. | Round 2 G1 |
| 2026-12-11 | §7 M10 Cursor (G2) | Cursor: **8px Warm White dot**; **ring ≤ 32px** over links and buttons; **labelled disc ≤ 64px**, Warm White with a Bluebonnet label (Satoshi 700, 12px). Over a Warm White surface (`data-surface="light"`: resume button, swatch caption strip) the cursor flips to Bluebonnet with a Warm White label. Smooth follow unchanged. "Download" (57px of text) fits the disc. | Round 2 G2 |
| 2026-12-11 | §4 Typography (G3) | **Slide titles ABOUT and EXPERIENCE** are set like the name: Rainer when supplied, **Satoshi Bold until then**, caps, tracking −0.04em, Warm White. EXPERIENCE is fitted to the full width on one line at every size by measuring the **ink** (first and last glyph bearings are taken off and the word is centred on its ink), so the left and right margins are equal (2.5% ± 1px at 375, 768, 1024, 1440, 1920, 2560). Entrance = the name's reveal (letters rise from a mask, `scaleY 1.6 → 1`, stagger 0.04, 1.2s, `expo.out`), once, no cursor warp. Reduced motion / no JS: static title using the measured `TITLE.em` / `TITLE.dx` in `lib/name.ts`. `components/home/SlideTitle.tsx`. | Round 2 G3 |
| 2026-12-11 | §6 Home, About, §11 (G4) | **"Studying" now lists Mesa School of Business (2025–2029) beside NMIMS, BBA Finance (2025–2028)** in the About slide, the hero meta field (`hero.meta`, not shown since Round 1), the Education door and JSON-LD `alumniOf` (both are `CollegeOrUniversity`). | Round 2 G4 |
| 2026-12-11 | §6 Home, About | **Slide 2 = About (moved up, directly after the hero).** Portrait 4:5, about 25% bigger than the old column (5/12 of the grid; never taller than the screen allows; fills the column on phones), WebGL effects on, three flower stickers around it. New bio (exact text in §6; the phrase "who keeps ending up where the business actually happens" kept verbatim; Blaze, ≥ 24px). Studying table (Mesa 2025–2029; NMIMS, BBA Finance 2025–2028) and a smaller "Previously" list (Christ (Deemed to be University), BBA Finance, 2024–2025; The Millennium School, Grade 10 (2022), Grade 12 (2024)). Skills grouped (Commercial · Research · Operations · People · Tools; group labels small caps in Warm White 75%), languages (English fluent, Hindi native), Download resume button. No experience list. `/about` is gone: **redirects (308) to `/#about`** in the real build (`next.config.ts`; static export cannot redirect, so the preview's `about.html` is a meta-refresh to `index.html#about`); header nav About → `/#about`. | Round 2 Slide 2 |
| 2026-12-11 | §6 Home | **Slide 3 = Experience** (layout, content and motion kept). Title EXPERIENCE (see G3). The "Choose a door" line is removed everywhere; the "About, in full" link is removed (there is no separate About page). Company names Warm White, roles and dates Warm White 75%, hover highlights and metrics Blaze at ≥ 24px (tile metric 19.2px bold). Doors are flat 10% Warm White leaves that open onto a Blaze interior on hover. The Work wall and Education path overlays are recoloured only. Phone fix: the Work wall's label column keeps a fixed 128px width and 23px labels so "Internships" no longer runs under the first card. | Round 2 Slide 3 |
| 2026-12-11 | §6 Home, §7 M11 | Flower stickers (hibiscus, orchid, lily) are **vector cut-outs** in the site palette (Warm White die-cut edge) until real files exist; a PNG at `public/images/stickers/<name>.png` replaces the vector. They parallax on scroll, pop in, and are draggable with the mouse (not on touch). | Round 2 Slide 2 |
| 2026-12-11 | §11 SEO | JSON-LD `Person` added in the layout (name, url, email, LinkedIn `sameAs`, `alumniOf` from the education entries marked `studying`). Favicon spec is now "SS" in Warm White on Bluebonnet. A 404 page exists (flat blue, Warm White title, Blaze line, Warm White button). | Round 2 G1, G4 |
| 2026-12-11 | — | `suppressHydrationWarning` on `<html>` (the head script adds `js` / `pre` / `inc` classes before hydration, which dev-mode React reported as a mismatch); ESLint clean except 4 `react-hooks/immutability` errors in `gl/` (react-three-fiber camera setup, false positives of the compiler rule); `GLStage.tsx` `prefer-const` fixed. | Round 2 verification |
| 2026-12-11 | §3 / §6 Slide 1 | **Slide 1 rebuilt as the flat-blue name screen** (Option A: flat Bluebonnet replaces the sky opening; the sky now sits under it and is uncovered when the blue lifts on scroll). Name `SHAYRI SANWARIA`, edge to edge, Warm White, one line (two under 640px). Location + nav + status stay; wordmark, "Most recent", clock, tagline and "Hi, I'm Shayri" removed. `heroGreeting` / `heroBio` fields added, empty = nothing shown. | Shayri's change notes, Round 1 (slide 1) |
| 2026-12-11 | §3 Colour | Added tokens `--bluebonnet #1400C3`, `--warm-white #F8F2D8`, `--blaze #FF4E02` and section theme `blue`; orange text only ≥ 24px. | Round 1 §1.5 |
| 2026-12-11 | §4 Typography | Name font: **Satoshi Bold (interim)** instead of Rainer. Shayri could not find the Rainer file and told me to use the Satoshi woff2 she had already given. One-place swap in `lib/name.ts`. | Shayri: "use the earlier font… in .woff2" |
| 2026-12-11 | §7 M4 | **M4 (silk + cursor ripples) replaced** by the name warp (WebGL texture of the fitted name, cursor + scroll warp, Blaze fringe, ~0.6s settle, per-letter entrance). Silk/ripple code deleted. | Round 1 §1.1, §1.6 |
| 2026-12-11 | §7 M1 | Preloader's last slab is Bluebonnet (was raspberry), counter/line Warm White, so it hands off to the blue hero. Header text, cursor and focus ring are Warm White over slide 1; the colour morph starts from Bluebonnet / Warm White / Blaze. Film grain is off while slide 1 is on screen. | Round 1 §1.5 |
| 2026-12-11 | §14 Rules | Exception to "don't copy reference fonts": the hero name's face (Rainer) is supplied by Shayri; Satoshi until then. | Round 1 §1.7 |
| 2026-12-11 | §15 City | `[TODO: city]` filled: Bengaluru, India (`hero.location`). | Round 1 §1.4 |
| 2026-12-11 | §6 Home | The removed "floor up" line is kept in `hero.line` for the pen-portrait slide to come (Shayri: "this line can be added in my personal portfolio slide"). | Shayri |
| 2026-12-11 | §6 Home | **Removed the second front-page slide** ("What I do": "I learn a business from the floor up: selling it, running it, launching it."). The journey is now Hello → About → door/tunnel → Experience room (3 chapters; `STOPS=[0,4,12]`, `T_END=12`, run 600svh; timeline re-timed so About follows Hello directly). The line stays in `content/site.ts` (`hero.line`) because it is also the site description for search/social. | Shayri: "remove the second page… just remove that slide only" |
| 2026-12-11 | §7 Journey scroll, sky | **Scrolling hardened** after "unable to scroll": paging lock now frees itself (failsafe timer); a trackpad swipe counts as one gesture (no skipped chapters); the "Scroll" cue is a button that advances one chapter; sky made lighter (5 layers × 4 octaves, ≤1.25 DPR × 0.55) and adapts itself (steps resolution down, then falls back to the CSS sky if frames stay slow; ~20 fps at rest). | Shayri: could not scroll the preview |
| 2026-12-11 | §6 Home, §3 Header | Front-page journey published to the private preview. Header now hides while the pointer is over the journey stage (`data-stage`); the nav's **Work** link points to `/#experience` (lands in the Experience room; Back from a case study returns there). Serif display face (Fraunces) used on the front page; Anton stays on case pages and About. | Follow-through on the clevir.li reference |
| 2026-12-11 | §6 Home, §7, §9 | **New front page: "the journey"**, from the second reference Shayri supplied (clevir.li). Opening sky with a Hello line → scroll → "What I do" → scroll → **About appears on the front** → door → CSS-3D tunnel of words → "Experience" room with **Work** and **Education** doors. Work = curved wall of tiles (the reference's side-projects idea, her work), Education = winding timeline path (the reference's work-history idea, her schools). One gesture = one chapter; `components/journey/*`, `lib/journey.ts`, `app/journey.css`. The old hero + Selected-work rows are gone from Home (the numbers section stays). Serif for these scenes is Fraunces (the original brief's face); Anton stays on case pages and About for now. | Shayri: "I love how this website starts… I want it instead of the front page… After I scroll two times, I want the About to come… work and education as a timeline… the way he shows his side projects, that is how I want to show my work." |
| 2026-12-11 | §7 M10 Cursor | Cursor made smaller: dot 8→6 px, ring 30→22 px, labelled disc 112→64 px. | Shayri: "the cursor is way too big" |
| 2026-12-11 | §9 Images | **Logo slots**: one small round logo per workplace/project and school (`logo-<id>`, 512×512, png/svg/webp/jpg at `public/images/logos/<id>.*`; ids = the 7 work slugs + `nmims`, `christ-university`, `millennium-school`). Until a file exists a monogram disc in the place's colour stands in (dashed ring while markers are on). Logos replace the mosaic stand-ins on the new Work tiles, doors and Education stops; mosaics remain only on case-page heroes/galleries until real pictures arrive. | Shayri: "Everywhere, I want a little picture of their logo, which I am going to provide" |
| 2026-12-11 | §13 Preview | Static preview build for looking at the site before hosting: `scripts/build-demo.sh` exports plain files to `demo-out/` (one .html per page, relative URLs, no server), published to a private claude.ai artifact only the owner can open. Same code; `NEXT_PUBLIC_STATIC_DEMO=1` swaps `next/link` for plain links (`components/AppLink.tsx`), makes image paths relative, drops the PDF, and carries the curtain across page loads (`html.inc`). The normal build for Vercel is unchanged. | Shayri wanted to see the animations before hosting |
| 2026-12-11 | §1 / §2 / §4 / §6 / §7 Look and motion model | **Re-aligned to the reference portfolio Shayri supplied (dionpieters.dev), in her palette.** Layout and motion language only: nothing from that site (code, assets, copy, fonts) is used. (1) Display type is **Anton** (free, OFL; `lib/fonts.ts`, one-line swap) set in capitals, replacing Fraunces; Satoshi stays for text and UI. The reference's own faces are commercial. (2) Home hero: the name fits the full width (`<FitName>`), a one-line intro in the middle, a three-column bar along the bottom (nav · status + most recent · role + place + clock). The header stays hidden until the hero is scrolled past and again over the footer, which has the same bar. (3) Work rows: giant capital titles on hairlines; on hover/focus the title slides right and a wide image strip opens inside the row (M5 reinterpreted: row-anchored, not cursor-following; the 4:5 cursor-following plane is dropped), other rows dim, the metric appears; touch shows the strip under each title. Dividers are SVG paths that bow towards the pointer and with scroll speed (`components/WorkFX.tsx`). (4) Display type gets a burnt-orange / atomizer RGB fringe from scroll speed (`--fx`) and a brief fringe when a row opens. (5) Case pages are one solid colour each (the work's `accent`; text is skylight or deepwell, whichever passes AA, `scripts/contrast-check.ts`) with a poster-sized title (`<FitText>`), Role / Dates / Sector / Visit site along the bottom, then the wide image. Accents changed to raspberry, ketchup, rooibos, bluetopaz, cordovan, doeskin, atomizer. The "Next" block uses the next project's colour. (6) About: huge headline, bio, then Experience / Projects / Education as big condensed rows with small dates. `about.headline` is a new `[EDIT]` draft. (7) Preloader (M1, changed): solid raspberry, 3px progress line, big counter tied to fonts + page load, name; then liquid lift. Replaces the three dealt swatch cards. Skipped on repeat visits in a session and with reduced motion. (8) Liquid page transitions (M6): two stacked slabs (burnt orange, raspberry) rise with a curved edge, show the destination title, hold while the route changes, lift away; also on back/forward. Reduced motion: plain navigation. The shared-element plane move is not built (the hover image is a DOM strip now, not a GL plane). (9) Film grain (M12) added. (10) Letter effect near the cursor (M4/M13) is now a lift + stretch per letter, because the single-weight face has no weight axis. (11) A turning ring in the header stands in for the reference's loader ring. Not matched: the reference renders all text inside WebGL (barrel-bent edges, virtual scroll); here text stays real DOM for accessibility and SEO, so the full-screen lens distortion of text is not reproduced. | Shayri: "I want my website to look exactly like this… use the colour schemes that I have given you" |
| 2026-12-11 | §6 Home, About, case studies | Experience (internships & roles) and Projects are separate lists everywhere. Eluno is an internship; Two Brothers and Salad Days are projects. `works.ts` has a `group` field; "Next" links stay within the group. | Shayri's request |
| 2026-12-11 | §6 AarthaCrest | Dates shown as Nov 2026 – Dec 2026. `[TODO: ongoing?]` removed. | Shayri's request |
| 2026-12-11 | §4 Fonts | Satoshi Regular/Medium/Bold .woff2 added in `app/fonts` and loaded with `next/font/local`; Figtree stand-in removed. | Files supplied by Shayri |
| 2026-12-11 | §6 Hero | "Based in" is Bengaluru, India. `[TODO: city]` removed. | Shayri's answer |
| 2026-12-11 | §6 Case studies, §9 | Each case study has a `website` field in `works.ts` (shown in its header; `[TODO: website URL]` until set). URLs are never guessed: web search could not confirm an official site for AarthaCrest, Mumbai Pav Co., Fillo Bakes, Eluno or MAST MAHEK; Two Brothers has two candidate domains (twobrothersindiashop.com, twobrothersfood.com) awaiting confirmation. | Shayri asked for links to every place worked |
| 2026-12-11 | §9 Images | Generated stand-in artwork (opal / crackle mosaic in the palette) fills every work cover, wide hero and gallery slot: `npm run images:art`, files in `public/images/generated/`. A real photo at the slot's real path always overrides it. `images:check` separates real photos from stand-in art. About portrait, stickers and og.jpg still need real/other assets. | Shayri asked for pictures wherever possible |
| 2026-12-11 | §13 Phase 3 | Built: persistent R3F canvas driven from gsap.ticker after Lenis, DOM-synced planes via `<GLRegister>`, scroll curl + palette-tinted RGB split + 1.15→1 parallax (M3), silk hero shader with cursor/tap ripple buffer and half-res on touch (M4), letter weight-shift on the name and footer email (M4/M13). Settings are exported constants at the top of `gl/ImagePlane.tsx`, `gl/SilkPlane.tsx`, `gl/trail.ts`, `lib/motion/weight.ts`. Sections turn transparent when the stage runs (`html.gl-on`). | — |
| 2026-12-11 | §7 M10 Cursor | Dot and ring take the accent of the section under the pointer (burnt orange is only 2.8:1 on skylight). Labelled discs: "View" is burnt orange with a deepwell label (3.6:1, 18.7px bold = large text); other discs use the section accent. | Contrast; Shayri has not objected to the default |
| 2026-12-11 | §7 M4/M13 | The letter weight-shift (name and footer email) moves to Phase 3, built together with the hero shader. | Needs the same per-letter split as M4 |
| 2026-12-11 | §13 Phase 2 | Built: Lenis + velocity store (M2), reveals (M7), colour morph (M8), count-ups + card tilt (M9), cursor, magnetic links, letter roll-over, copy toast, underline draw (M10), marquee speeds up with scroll (M13). Motion settings are exported constants at the top of each file in `lib/motion/`. | — |
| 2026-12-11 | §6 Hero | Hero meta label "Currently" renamed "Most recent"; AarthaCrest is not shown as current. MAST MAHEK confirmed as Experience (no separate Ventures group). | Shayri's request |
| 2026-12-11 | — | First version of the brief | — |
