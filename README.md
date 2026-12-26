# GHANSHYAM GROUP website

A 3D corporate website and brand system for GHANSHYAM GROUP and its five companies: Ghanshyam Silica Sand, Kaolin, Minerals, Processors and Farm House.

The site is one place: an island cut from the white salt desert of Kutch, with a piece of land for each company and the group's seal at its centre. Scrolling moves the camera round it.

The homepage presents the **group** as the parent brand. Each company has **its own page**, built from the same parts and the same brand system, with its own land, hour of the day, products, process, industries, questions and enquiry form.

**All words, numbers, contact details and images live in one file: [`ghanshyam-group/site-content.js`](ghanshyam-group/site-content.js).**
Anything wrapped in `S( ... )` in that file is **temporary sample data**. Replace it with real information before launch.

---

## 1. Look at it

| Page | What it is |
|---|---|
| `index.html` | **GHANSHYAM GROUP**, the homepage: the island at dawn with a flag on each company's land, then a walk round it with one stop per company, from morning to sunrise. After that: who we are, products on one long belt, applications on drill cores, group strength at night, vision and values, the journey as a glass column that fills with sand, leadership, where we work (a map of Kutch and a globe), buyers' words, responsibility, contact |
| `silica-sand.html` | **Ghanshyam Silica Sand**, the flagship: the sand pour, its land, the five grades on a turning block, a walk through the seven-step process, the sieve test visitors run by hand, the plant at night |
| `kaolin.html` | **Ghanshyam Kaolin**, at noon |
| `minerals.html` | **Ghanshyam Minerals**, where the group began, at sunset |
| `processors.html` | **Ghanshyam Processors**, at night |
| `farm-house.html` | **Ghanshyam Farm House**, at sunrise, with a harvest calendar on each product |
| `brand.html` | The brand guidelines: the logo and its six labels, clear space, the seal and small icons, logo files, the island and its six hours, colour, type, icons, imagery, motion and voice |

| How | What you see |
|---|---|
| Double-click any page | The full site, 3D included. Works without a server. |
| Run `python3 tools/serve.py`, then open http://localhost:8765 | The same, served the way a host serves it. |
| Add `?review` to any address, e.g. `kaolin.html?review` | Every sample value is outlined in dashed orange, with a count in the corner. |
| Add `?no3d` to any address | The page as a browser without 3D shows it: still pictures of the same scenes. |

**How a visitor moves around.** The menu is the same on every page: the group logo (back to the homepage), About, **Businesses** (a panel with all five companies and their pieces of land; on phones, the five come first in the menu), Products, Applications, Journey, Responsibility, and the page's main button. On a company page that button is the company's own ("Request a sample", "Request a quote", "Send a trade enquiry"), and a second bar under the first screen links to that page's sections. Every company page ends with the other four companies, and the footer lists all five. On the homepage's first screen each company's flag is a link to its page (on phones, a row of buttons under the island).

## 2. Replace the sample data

1. Open `ghanshyam-group/site-content.js` in any text editor.
2. Search for `S(`. Each match is a sample value.
3. Type the real value and remove the `S( )` wrapper:

```js
founded: S("1996"),    // sample
founded: "1998",       // real
```

4. Save, reload the page with `?review`, and check that the orange outlines disappear one by one.

If a page ever shows "This page could not load its content", a comma, quote or bracket went missing in the last edit. The browser console (right-click, Inspect, Console) shows the line.

**The file is in four parts, in this order:**

1. **FACTS and THE FIVE BUSINESSES.** Used on every page. Each company has **one entry**: its name, logo label, year it began, tagline, summary, photo, facts, products, button wording and the words of its own page. The menu, the homepage cards, the footer and the form all read from that entry, so a change there shows up everywhere.
2. **THE HOMEPAGE.** The group's hero, story, strength, values, journey, leadership, where we work, testimonials and responsibility.
3. **THE SILICA SAND PAGE.** Its larger parts: the sand pour, the five grades, the process, quality, why us, the plant and its questions.
4. **SHARED.** The enquiry form, the words used on every company page, the footer and the privacy notice.

**Facts are written once and reused.** Sentences use them as `{tokens}`, for example `"washed and tested since {silica.since}"`. Change the fact once and every sentence updates.

- `{company.founded}`, `{company.region}`: the group's facts. `{company.years}` is worked out from the founding year.
- `{kaolin.since}`, `{kaolin.name}`: any field of a company's entry. `{kaolin.years}` is worked out from its year.
- `{capacity.silica}`: each company's monthly capacity, used in its facts, its page and the timeline.
- `{group.companies}`, `{group.states}`, `{group.countries}`: counted from the companies and from the lists under WHERE WE WORK.
- The timeline's years for each company's founding come from that company's `since`, so they never disagree.

### What is sample today, and what to collect from the client

| Area | Sample content to replace |
|---|---|
| Group facts | Legal name, founding year, region, GSTIN, website, people, buyers |
| Contact | Phone, email, hours, head office and plant addresses (WhatsApp is real: +91 93131 36232) |
| Each company | Year it began, summary, facts, products and specs, process steps, questions and answers |
| Silica grades | All five grades: codes, chemistry, physical specs, packing, uses |
| Group strength | The six group numbers (tonnes, people, buyers, acres, trucks, plants). Shown under "The group in numbers" |
| Vision, mission, values | Use the group's own words |
| Journey | Every year and milestone, and the four achievements |
| Leadership | Names, roles and lines. Portraits are optional: without one, the row shows the name, the role and the line |
| Where we work | Site positions on the map, Indian states and export countries |
| Testimonials | All five quotes. **Never publish the sample quotes as real.** Replace them with real, approved quotes or remove them. |
| Clients | Eight named slots under the quotes. Replace them with real names or logos, only with each company's permission |
| Responsibility | All four figures |
| Privacy notice | Sample legal text. Have it reviewed before launch. |
| Images | The small map in the Silica page's contact section is an illustration. Every photo and film is an AI-generated stand-in until real photography exists (section 3). The 3D island is a model of the idea, not a survey of the real sites |

## 3. Photos and films

The original images live in `generated-images/`, outside the website folder, and are never uploaded. `tools/photos.sh` turns each one into three WebP files in `ghanshyam-group/assets/img/photos/`, 480, 800 and 1200 px wide, each made straight from the original in one compression pass. The browser loads the smallest file that still looks sharp on the visitor's screen.

To change a photo:

1. Replace the original in `generated-images/` with a new image of the same name: 4:3 landscape, at least 1200 × 896 (the About photo is portrait, at least 896 × 1200).
2. Run `tools/photos.sh` for all photos, or `tools/photos.sh company-farm` for one. It needs ffmpeg and cwebp (`brew install ffmpeg webp`).
3. If the picture shows something new, update its description in `site-content.js`. It is read aloud to blind visitors.

| Photo | Where it appears |
|---|---|
| `product-*` | Fifteen product photos: one side of each block on the homepage's belt and on each company's turning block |
| `grade-*` | The Silica page's five grades with their magnifier, the washing step, and the homepage's belt. `grade-flour` is also Processors' silica flour |
| `company-*` | `company-silica` stands beside the last step of the Silica page's process. The others are not shown now: each company's 3D land took their place |
| `about-strata` | Not shown now. It stands in if the About film is taken out of `site-content.js` |

`assets/img/placeholders/map-kutch.svg` is the small map in the Silica page's contact section. `map-group.svg` and `plant-map.svg` belonged to the earlier maps and are not shown any more.

To add a new product photo, save it as `generated-images/products/<file name>.jpg` (4:3, at least 1200 × 896), run `tools/photos.sh`, and in `site-content.js` write `photo("<file name>", "What the photo shows")` on that product. To match the set, end every prompt with: *studio product photo on pale stone, soft daylight from the upper left, gentle shadows, shallow depth of field, pale grey background, no text, no logos, 4:3*.

**One note on the current set.** The farm film shows rows like young maize, while the copy lists dates, pomegranate, groundnut and cumin. It works as a stand-in. Replace it with the real farm when you have it.

### Films (short looping clips)

Four company pages show one short looping film under their overview (`kaolin`, `minerals`, `processors`, `farm`). On the Silica page the `quarry` film stands behind "Why us", and small clips stand beside the process steps. The originals are in `generated-images/footage/` (never uploaded). `tools/footage.sh` turns each into a seamless loop, 1280 px wide with no sound, plus a still in `ghanshyam-group/assets/video/footage/`.

- A film's still loads only when it comes near the screen, and the film itself only downloads and plays while it is on screen.
- Phones, "reduce motion" and data saver keep the still and never download the film.
- To swap a film: replace the original (same name) and run `tools/footage.sh` (or `tools/footage.sh quarry` for one). `CRF=30 tools/footage.sh farm` makes a smaller file for a busy shot.
- In `site-content.js` a film is written `footage("quarry", "What the film shows")`, and can stand anywhere a company or process step takes a `film` or `media`.

### Link previews

When a page is shared on WhatsApp, LinkedIn or elsewhere, the preview shows its own picture (1200 × 630): `assets/img/og-image.jpg` for the group and `og-silica.jpg`, `og-kaolin.jpg`, `og-minerals.jpg`, `og-processors.jpg`, `og-farm.jpg` for the companies. They are photographs of the 3D island with the site's own logo and words. After changing a tagline or the 3D, take them again:

```bash
cd tools/world && npm run previews
```

## 4. The 3D world

### What a visitor sees

| Where | What the 3D does |
|---|---|
| Homepage, first screen | The seal on the loader turns into the seal on the ground, the five lands rise and the sun comes up. The island can be turned by hand, and each land and its flag open that company's page |
| Homepage, the five companies | The camera walks round the island and stops at each land at its own hour: morning, noon, sunset, night, sunrise |
| Group strength, responsibility | The same island again: at night with each step's own buildings lit, then the green belt by day |
| Journey | A glass column that fills with sand. Each new company adds its layer |
| Where we work | A slab of Kutch with a post at each site, then a globe with a line to every market |
| Each company page | Its land on its first screen, then a walk through its process |
| Silica page | The sand pour, a sieve test the visitor runs by holding a button, and the plant at night with seven places to fly to |

### How it is built

- `assets/js/world.js` draws it. It is built from `tools/world/src/` with three.js, so never edit it by hand. The models are in `assets/world/`, one set per company, made by script in Blender. How to change them is in [`tools/world/README.md`](tools/world/README.md).
- `assets/js/core/stage.js` turns scrolling into camera moves. Each section lists its stops: which part of the page, where the camera stands and what hour it is.
- **To move the camera on the homepage**, edit the stops at the end of `assets/js/sections/opening.js`. For a company's page, edit its entry under `LAND` at the top of `assets/js/sections/division.js`. For the plant at night, edit `PLACES` in `assets/js/sections/infrastructure.js`.
- **A new export country or state** gets its line on the globe once its position is in `PLACES` in `assets/js/sections/presence.js`. Until then it still appears in the list.
- **Words over the land.** On a phone the land stays still while the page scrolls, so words would cross it. Each block of words fades before that (`S.words` in `stage.js`), and a company's land stands in the room above its words (`S.above`). New words placed over the 3D need their own `S.words` line.
- **The flamingos** never stand behind words that can be read. `stage.js` tells the 3D world where the words are, and `tools/world/src/life.js` takes those birds away.
- After changing a camera stop, take the still pictures again (`npm run stills` in `tools/world`).

### Light enough for real visitors

- The island is about 5.7 MB compressed on a computer and 3.4 MB on a phone, which gets lighter models. The first screen starts as soon as they arrive.
- The world is only drawn while a section that shows it is on screen, and it rests in a hidden tab.
- If a computer is slow, the world draws fewer pixels by itself, then drops the reflection in the salt.
- **The pause button** beside the WhatsApp button stops everything that moves by itself. It appears wherever something moves.
- **"Reduce motion"** on the visitor's device: nothing moves by itself, and every section is shown in its finished state.
- **No 3D** (an old browser, a blocked graphics card, or files that take longer than 20 seconds): the page shows still pictures of the same scenes from `assets/img/world/`. Everything can still be read, opened and sent. Add `?no3d` to any address to see it.

### The five flags

The homepage's first screen names all five companies, and each name is a plain link to that company's page, so a visitor reaches any company with one tap. On computers the names are flags standing on each company's land. On phones, upright tablets, small windows and browsers without 3D they are a row of buttons. The keyboard reaches them right after the menu, and screen readers hear each full name ("Ghanshyam Kaolin").

The names come from each company's entry under THE FIVE BUSINESSES: `short` is the name shown, `name` the one read aloud, `page` the link. Rename a company there and the flag follows.

### The WhatsApp button

A round Emerald button in the bottom right corner of every page opens a WhatsApp chat with `contact.whatsapp`, with a message already typed that names the company of the page ("Hello Ghanshyam Kaolin, ..."). Its label and message are under `whatsappButton` in `site-content.js`. It shows its name on hover, steps aside on a phone while a form field is being typed in, and sits under the open menu. The pause button stands beside it. Every first screen keeps that corner clear (the `--fab-*` tokens in `tokens.css`).

### The About film

Beside "Who we are", an excavator scoops sand from a heap and loads it into a parked dump truck. The film plays only while it is on screen. It follows the pause button, "reduce motion" and data saver, and phones show its still. If the video cannot play, the still stays.

**The film is a placeholder** made with Gemini. It has the orange look of a Hitachi machine but no maker's name or logo, because showing a company's logo needs that company's permission. Film of the group's own machine is the real replacement.

**Still to come:** the full truck driving away and the next truck backing in. Those two shots, and a remake of the loading shot with the truck starting empty, need Gemini credit (about $2.28). `generated-images/about/PROMPTS.md` has the exact commands and prompts.

To swap a shot, save it in `generated-images/about/` as `truck-load.mp4`, `truck-leave.mp4` or `truck-arrive.mp4` (9:16, 1080p, still camera), then run the build and reload the page:

```bash
tools/about-film.sh
```

The build joins whichever shots exist into one loop.

### The company pages

Kaolin, Minerals, Processors and Farm House each open on their own land, with the company's name standing in the sky behind it. The land can be turned by hand. The first screen fits itself to the window, so on a low laptop screen the picture gets smaller and the name stays readable.

### The Silica Sand page: the sand pour

A real-time 3D sand pour (`assets/js/core/sand-scene.js`, WebGL2). Scrolling controls how much sand has poured: the heap grows as you scroll down and shrinks as you scroll back up. Its four captions are the `hero` block in `site-content.js` (exactly four: the scroll timing is tuned for four).

**When sand falls** is decided by the pour valve in `assets/js/sections/hero.js` (`PourValve`):

- **First view:** a slow, cinematic opening pour of about 4 s while the starting heap forms under the stream. Then the valve closes, and the scene is still at about 6 s.
- **Scrolling:** the valve opens the moment the page moves, and pours harder when you scroll faster.
- **Scrolling stops:** the pour lingers for about a second, thinning out, then closes. About 3 s after the last scroll the scene stops rendering entirely, so an idle page costs nothing.
- **Fall speed:** grains take about 0.9 s from the top of the screen to the heap, a slow-motion feel like the reference footage.

The timings are named constants at the top of `PourValve` in `hero.js` (`INTRO`, `INTRO_OPEN`, `LINGER`, `LINGER_THIN`, `OPEN_TAU`, `CLOSE_TAU`, `FALL`). Fall speed and grain size are `FALL_TIME` and `D` at the top of `sand-scene.js`. About 44,000 faceted grains, each lit per pixel, with depth of field, motion blur, a soft heap shadow and grains that roll down the 31° slope. It holds 60 frames per second on this Mac, lowers its own resolution on slower machines, and falls back to a simpler drawn pour without WebGL2. Phones and "reduce motion" get a single rendered still.

### Switching the Silica page to a generated video later

If a generated hero video is added, it takes priority over the drawn pour. The video slot is already built and tested. To switch:

1. Re-encode the approved video for smooth scrubbing (a keyframe every 8 frames):
   ```bash
   ffmpeg -i raw.mp4 -c:v libx264 -crf 18 -preset slow -g 8 -keyint_min 8 -pix_fmt yuv420p -movflags +faststart -an ghanshyam-group/assets/video/hero-scrub.mp4
   ```
2. Make the first and last frames:
   ```bash
   ffmpeg -i ghanshyam-group/assets/video/hero-scrub.mp4 -frames:v 1 -q:v 2 ghanshyam-group/assets/video/hero-poster.jpg
   ```
   ```bash
   ffmpeg -sseof -0.1 -i ghanshyam-group/assets/video/hero-scrub.mp4 -update 1 -frames:v 1 -q:v 2 ghanshyam-group/assets/video/hero-ending.jpg
   ```
3. In `site-content.js` set `hero.video` to the three paths and the video's size in bytes.

Phones, portrait tablets and visitors with "reduce motion" on never download the video. If the video ever fails to load, the page falls back to the drawn pour on its own.

## 5. Connect the enquiry form

Every page ends with an enquiry form. On the homepage the visitor picks a company and a product; on a company's page the list holds only that company's products, and the button uses its wording. "Enquire" on any business card or product card fills the form in (it only ever replaces words it wrote itself, never what the visitor typed). Each enquiry carries the company's name in a `business` field, and the chosen product reads plainly, for example "Ghanshyam Kaolin: Paper grade kaolin", so it is clear which team should answer.

Right now the form is in **demo mode**: it checks every field and shows its thank-you message, but nothing is sent, and the thank-you message says so. Before launch:

1. Create a free account with a form service such as Formspree and create a form.
2. Paste its address into `contact.form.endpoint` in `site-content.js`, for example `"https://formspree.io/f/abcdwxyz"`.

Submissions then arrive in the sales inbox, and the demo note disappears.

## 6. Go live

The folder `ghanshyam-group/` is the whole website: plain files, no build step.

1. In each of the six pages (`index.html`, `silica-sand.html`, `kaolin.html`, `minerals.html`, `processors.html`, `farm-house.html`), replace `https://example.com/` in the two `og:` tags marked `DEPLOY STEP` with the live address.
2. Zip the **contents** of `ghanshyam-group/` (so `index.html` sits at the top level of the zip) and upload it to the host.
3. `README.md`, `tools/`, `review/`, `brand-source/` and `generated-images/` stay outside the website folder and are never uploaded.
4. Check that the host compresses `.js` files (gzip or Brotli; nearly all do it by themselves). Without it, the 3D files are more than twice as large.

## 7. How the code is organised

```
ghanshyam-group/              <- the website (upload this folder's contents)
  index.html                  the group's homepage
  silica-sand.html            Ghanshyam Silica Sand
  kaolin.html, minerals.html, processors.html, farm-house.html
                              the other four companies (the same structure, <body data-company="...">)
  brand.html                  brand guidelines page
  site-content.js             ALL text, numbers, images and links, for every page
  site.webmanifest            the name and icons for phones' home screens
  assets/
    css/tokens.css            the brand system: colours, type, spacing, movement
    css/logo.css              logo proportions (all sizes scale from the wordmark width)
    css/base.css              shared building blocks: buttons, layout, the loader, entrances, the 3D canvas
    css/brand.css             the brand page
    css/sections/*.css        one file per section, named like its script
    js/core/utils.js          helpers: sample tracking, {tokens}, element builder, count-ups, films, tabs
    js/core/icons.js          the icon set (24 px line icons)
    js/core/logo.js           the logo: traced artwork, one builder for every lockup, the seal
    js/core/stage.js          the 3D stage: loads the world, plays the opening, turns scrolling into camera moves
    js/core/sand-scene.js     the realistic WebGL sand pour (Silica page)
    js/core/main.js           works out which page this is, renders every section from the content file, wires it up
    js/world.js               the 3D world itself, built from tools/world (do not edit)
    js/sections/opening.js    the homepage's first screen and the walk round the five companies
    js/sections/home.js       the homepage's own sections: about, products, applications, strength, values
    js/sections/journey.js    the sand column
    js/sections/presence.js   the map of Kutch and the globe
    js/sections/people.js     leadership, buyers' words, responsibility
    js/sections/division.js   every company page: first screen, its bar, overview, products, process, industries, other companies
    js/sections/hero.js, silica.js, quality.js, infrastructure.js, why.js
                              the Silica page: the pour, the grades, the sieve test, the plant at night, the reasons
    js/sections/nav.js, contact.js, faq.js, footer.js
                              the menu, the form, the questions, the footer with its two round buttons
    js/brand.js               the brand page
    world/                    the 3D models and their light, one set per company (made by tools/world)
    fonts/                    Mona Sans and the logo's Montserrat, served from the site itself
    img/brand/                the logo kit: every lockup as SVG and transparent PNG, colour and reversed; the seal and the icons
    img/land/                 each company's piece of land on its own (menu, journey, other companies)
    img/uses/                 the industry objects on their drill cores
    img/world/                still pictures of the 3D scenes, for browsers without 3D and the brand page
    img/photos/               website photos, three widths each (made by tools/photos.sh)
    img/placeholders/         the small map in the Silica page's contact section, and two earlier drawings
    img/og-*.jpg              the six link previews
    video/about/              the excavator film and its still (made by tools/about-film.sh)
    video/footage/            the looping films and their stills (made by tools/footage.sh)
brand-source/                 the finalized logo artwork (master; not part of the website)
generated-images/             original photos and films (masters; not part of the website)
tools/serve.py                local preview server
tools/world/                  everything that makes the 3D world, its pictures and the page checks (see its README)
tools/logo-kit.mjs            builds the logo kit
tools/photos.sh               builds the website photos from generated-images/
tools/footage.sh              builds the looping clips from generated-images/footage/
tools/about-film.sh           builds the About film from generated-images/about/
review/                       earlier rounds shown to the client (large; keep out of the website)
review/retired/               things no longer on the site. film-version/ holds the version before the 3D redesign:
                              its sections, its five branch films and its link previews
```

- **Change the brand once:** edit a value in `tokens.css` (for example `--accent`) and the whole site and the guidelines page follow.
- **Change one section:** its look is in `css/sections/<name>.css`, its behaviour in the matching `.js` file.
- **Add a company:** the words, menu, form and footer follow its entry under THE FIVE BUSINESSES. The island does not: it is made of five pieces, so a sixth company needs a new piece of land in `tools/world` first.
- **Nothing comes from another server.** Fonts, scripts and models all sit in the website folder, so the site works without a connection and no visitor's browser contacts anyone else.

## 8. Design decisions, briefly

- **One idea: the seal becomes the ground.** The group's seal is a circle of five parts. On the website that circle is a real place, an island cut from the salt desert of Kutch, with one piece of land for each company. Every page is a view of the same island. The full reasoning is in [`SITE-BLUEPRINT.md`](SITE-BLUEPRINT.md).
- **Light tells the companies apart.** Each company keeps its own hour of the day on every page: Silica Sand morning, Kaolin noon, Minerals sunset, Processors night, Farm House sunrise. The group itself is dawn.
- **The group first, the companies under it.** The homepage speaks for GHANSHYAM GROUP, and silica is one of five, marked "Flagship" only at its stop. Each company then gets a full page of its own.
- **3D that explains something.** Every scene shows what the company does: the washing lines, the ball mills, the drip lines, the sieve. The five beds of rock under the island return under blocks, pictures and dark sections.
- **The structure buyers expect.** The section order follows the primary reference (Shree Ram Minerals): welcome, products, applications, strength, clients, contact. Every section has its own layout and none of their design or words are copied.
- **One logo, one label per company.** The G mark, the GHANSHYAM wordmark and the tagline are identical everywhere; only the label changes: GROUP, SILICA SAND, KAOLIN, MINERALS, PROCESSORS, FARM HOUSE. Each company's label is `logoLabel` in `site-content.js`.
- **Logo colours are fixed.** Emerald `#0B7453` and Gold `#D9A21F`; on dark backgrounds Quartz White `#F3F5F0` with the wave in `#E7B93B`. The logo is never recoloured; these values live in `tokens.css` (`--logo-*`).
- **The rest of the palette comes from Kutch.** Salt `#F4F7F8`, Ink `#0A2A32`, and Night `#061A24` for the dark sections. Emerald carries the one main action. Gold marks the thing you are looking at.
- **Company marker colours only mark things** (dots and thin lines), never text and never the logo.
- **One typeface, set wide.** Mona Sans sets everything on the website, wide and heavy for headlines, plain for reading. Montserrat belongs to the logo.
- **One clear action per page.** The group's pages lead to "Send an enquiry"; each company's page to its own (a sample, a quote, a trade enquiry).
- **Copy in the buyers' words.** "In spec", "every load", "a test report with every truck" come from how buyers describe what they need.

## 9. Quality checks already run

Run on 24 and 26 Dec 2026 in Chrome on a Mac. **Not yet checked on a real phone, in Safari or in Firefox.** Do that before launch.

- **Every page, on a laptop and a phone size:** scrolled from top to bottom the way a visitor does. No browser errors, nothing that stays hidden, no link that something covers, no sideways scrolling, no broken pictures or dead links.
- **Words over the 3D:** on phones, words are gone before they reach the land; on wide screens, before they reach the logo. No bird stands behind words that can be read.
- **The first screens** at sizes from 320 × 454 (a small phone with the browser's bars showing) to 1920 × 950, upright, sideways and in small windows: the whole title or company name can be read, the land never covers the words, and the five companies are one tap away.
- **Speed:** the homepage scrolls at 60 frames a second at 1440 × 900 on a sharp screen, and at phone size with the processor slowed four times.
- **Opened by a double-click:** every page works without a server, 3D included.
- **Keyboard only:** all 134 stops on the homepage, and every stop on the Silica Sand and Minerals pages, can be seen, have a name and show a focus ring (gold on dark ground, green on light). The Businesses panel, the phone menu, the pause button, the privacy window, the form with its errors and thank-you, the grades, the sieve test, the plant and the questions all work without a mouse.
- **"Reduce motion":** nothing moves by itself, and every section shows its finished state.
- **Without 3D:** every page shows its still pictures, and everything can still be read and opened.
- **`?review`:** the sample values are outlined and counted.
- **Content:** none of the words, names and numbers in `site-content.js` changed. Only the settings of the retired films were taken out.

The page checks can be run again at any time: see "Check the pages" in [`tools/world/README.md`](tools/world/README.md).
