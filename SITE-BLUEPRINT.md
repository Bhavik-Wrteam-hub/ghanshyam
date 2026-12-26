# GHANSHYAM GROUP website: blueprint and design direction

Version 4, as built (24 Dec 2026). The client was not satisfied with the film version (version 3) and asked for something more attractive. The new brief: a 3D website that impresses at first glance, unique, smooth and premium. Every group and company name, and all business content in `ghanshyam-group/site-content.js`, stays exactly as it is. Only the presentation changes.

Version 3 is kept whole on the `main` branch, and its films and sections are in `review/retired/film-version/`.

---

## 1. What the four reference sites taught us

| Site | What works | What we do better |
|---|---|---|
| **Shree Ram Minerals** (primary) | A clear order a mineral buyer expects: hero, welcome, product range, applications by product, clients and sectors, numbers, business strength, get in touch with a map. Products and applications both sit in the main menu. | Their sections are stamped from one template (kicker, title, centred grid) and the photos are generic. We keep their order and make every section its own layout, with our own imagery. |
| **The Sharad Group** | One bold mining photo with a single promise ("A legacy of 60+ years"). A dark band listing the businesses side by side. | Their business cards all link to one page. Ours link to a full page per company. |
| **Mangalam Minerals** | Real plant photos, a dark "Why choose us" band with numbered points, CSR shown with evidence, partner and careers cards, WhatsApp contact. | Their slider hero and dense header feel dated. We use one calm header and a scroll film. |
| **Sibelco** | The most premium of the four: huge confident type, generous white space, a materials grid on clean product shots, a full-bleed sustainability photo, a numbers strip, a strong contact band. | Their numbers sit in a plain strip. Ours count up on the strata line that runs through the group. |

**The combined direction:** Shree Ram's section order, Sibelco's restraint and scale, Sharad's single bold promise, Mangalam's proof (real numbers, CSR evidence, direct WhatsApp).

### Second review: the Optimatrix portfolio (25 Nov 2026)

This review shaped version 3. Version 4 keeps what it taught (each leader as a clear entry, buyers named under the quotes, numbers that count up, counts worked out from the lists) and gives each one a new form.

The client felt some sections did not look finished. All 80 sites in the Optimatrix portfolio (optimatrix.in/portfolio) were captured and reviewed. Most are templates for travel, accountants and shops; the closest to us are the industrial, mineral and group sites: Asteroid Microns and HD Microns (kaolin), TRP Global (minerals), Mahendra C. Shah, Morakhia and Kalikund (groups), Trimech, Parul, Kenwood, Peuro Metals, Sontech, Acon and Pollux. Four of their patterns fixed our four weakest sections, drawn in our own style:

| Section | Pattern taken | What changed |
|---|---|---|
| Leadership | Promoter cards (Peuro Metals) | Each person is one card. Until a photo exists, the portrait shows the initials on deep emerald over a gold rule, the G mark faint behind them and the Strata at the base. |
| Clients, under the quotes | The "trusted by" strip (Kenwood, Jainson Locks, Sontech, BOM GIM) | A slow running strip, one icon per buyer. It pauses on hover, focus and off screen, and "reduce motion" shows one still list. Real logos drop into the same strip. |
| The group in numbers | Counter cards with icons (Trimech, Parul, Sontech) | Six cards: an icon, the number counting up, what it counts. |
| Where we work | The "Global reach" legend (Asteroid Microns) | Across India and Export become cards with an icon and a count worked out from their lists ("9 states", "6 countries"). |

Kept as they were, because they already beat the references: the first screen, the businesses, products, applications, journey, contact and footer. Not taken: slider heroes, pop-ups on arrival and dense headers. A thin contact bar above the menu (phone, email, hours) is common on these sites. It was left out because it would move the tuned first screen, and it is a possible next step.

## 2. The idea: the seal becomes the ground

The group's seal is a circle of five parts, one per company. On the website that circle is a real place: an island cut from the white salt desert of Kutch, with one piece of land for each company and the seal itself painted at its centre.

- **Silica Sand** has the quarry, the washing plant and a hill of white sand.
- **Kaolin** has the clay pit with its turquoise pool.
- **Minerals** has the crystals, and a geode in the cut edge of its land.
- **Processors** has the silos and the two green ball mills.
- **Farm House** has the palms, the huts and the drip lines.

The island is cut, so its edge shows the five beds of rock the group works: white silica, cream kaolin, pink feldspar, grey stone, topsoil. That cut edge returns under blocks, objects and sections all over the site.

**Six hours of one day.** Light tells the companies apart, so their colours do not have to. Dawn is the group, morning is Silica Sand, noon is Kaolin, sunset is Minerals, night is Processors, sunrise is Farm House. Each company keeps its hour on its page, in the menu and in its link preview.

If the island were removed, the site would lose its map of the group. That is the test of a real signature.

## 3. Design system

The tokens are in `assets/css/tokens.css`; `brand.html` shows all of it to the client.

### Logo
The approved logo stays exactly as drawn and coloured: Emerald `#0B7453` with the Gold wave `#D9A21F`; reversed Quartz White `#F3F5F0` with the wave in `#E7B93B`. The group's logo stands in the menu of every page. The seal is the loader, and it turns into the ground.

### Palette
| Name | Value | Use |
|---|---|---|
| Salt | `#F4F7F8` | the page |
| Ink | `#0A2A32` | headlines and text |
| Emerald | `#0B7453` | the one main action, links, focus |
| Gold | `#D9A21F` | marks the thing you are looking at |
| Dawn, Sky | `#FFDCC2`, `#9CC6EE` | the light of the first screen |
| Night | `#061A24` | the dark sections |

Company marker colours stay as they were and only mark things: a dot or a thin line.

### Type
Mona Sans for everything. Headlines are wide and heavy (weight 680 to 700, width 112), like letters painted on a hopper. Company names stand in the sky, behind their land. Reading text is at the normal width, never under 15 px. Montserrat belongs to the logo.

### Layout
Up to 1560 px wide, with side margins from 18 to 72 px. Each section has its own layout. No small labels above headings, no rows of equal cards, no icons beside headings.

### Imagery
Two families. The island and its objects show the group as a whole: clean models in daylight, always standing on the five beds of rock. Photographs show the material up close, on pale stone in soft light. No text and no posed people inside pictures.

### Motion
- Scrolling moves the camera, and the visitor can always go back.
- Things rise out of the ground and settle. Nothing bounces and nothing flashes.
- Everything that moves by itself stops with one button. "Reduce motion" shows every finished state at once.
- Nothing is hidden if the 3D cannot load: the page shows still pictures of the same scenes.

## 4. Page structure

### Homepage (`index.html`, the group), in this order
1. **The first screen.** "Five companies. One ground." in the sky over the island at dawn, with a flag on each land. The island turns by hand.
2. **The five companies.** The camera walks round the island and stops at each land, at its own hour, with what it makes, its facts and two links.
3. **Who we are.** The group's story, the founder's line and the excavator film.
4. **Products.** One long belt of blocks cut from the ground, a tab per company.
5. **Applications.** Every industry as a small scene on a drill core.
6. **Group strength.** The island at night. Each step from quarry to customer lights its own buildings. Then the group in numbers.
7. **Vision, mission and values.**
8. **Journey.** A glass column that fills with sand. Each new company adds its layer. On phones it opens with the founding years, with one button for all.
9. **Leadership.** One wide row per person.
10. **Where we work.** A slab of Kutch with a post at each site, then a globe with a line to every market.
11. **What buyers say.** One quote at a time, and the kinds of buyers underneath.
12. **Responsibility (CSR).** Four promises, each led by its number, over the green belt.
13. **Contact.** Direct channels and the enquiry form.
14. **Footer** at night, with the island small in the distance.

### Each company page (shared template, `body data-company="id"`)
1. Its land under its name, at its own hour.
2. A bar with in-page links.
3. Overview, with the company's film and three things to know.
4. Products on a turning block, one side each, with the spec beside it.
5. Process: a walk through the land, one stop per step.
6. Industries, on drill cores.
7. FAQ, the enquiry form, and the other four companies.

The Silica Sand page opens with the sand pour, whose heap becomes the heap on its land. It adds the five grades with a magnifier, a sieve test the visitor runs by holding a button, the reasons to buy, and the plant at night with seven places to fly to.

## 5. Media, as spent

The 3D island, its objects and its pictures cost nothing: they are made by script in Blender, from the files in `tools/world`. The photos and films below were made for version 3. The product photos, the grade photos, the company films and the About film are still on the site.

### Photos and films, made with Higgsfield (120 credits at the start)

| Item | Model | Credits |
|---|---|---|
| Hero start frame (16:9, 2k) | Nano Banana Pro | 2 |
| Hero scroll film (6 s, 1080p, no sound) | Minimax Hailuo 2.3 | 10 |
| Five company films (6 s, 1080p, each started from that company's approved photo) | Minimax Hailuo 2.3 | 50 |
| 15 product photos and a new foundry grade photo (2k) | Nano Banana Pro | 32 |
| One re-roll of the foundry photo | Nano Banana Pro | 2 |
| **Total** | | **96**, leaving **24** |

The five company films replaced the five older clips that carried another tool's watermark. Those clips are in `review/retired/gemini-footage/` and are no longer on the site.

### Branch films, made with Gemini (21 Nov 2026)

| Item | Model | Cost (USD, estimate) |
|---|---|---|
| Five 2K start pictures | Nano Banana 2.1 | $0.25 |
| Five 6-second 1080p videos from those pictures | Gemini Omni 1.2 Flash | $3.12 |
| About film, first version (excavator digging, now retired): two 2K pictures | Nano Banana 2.1 | $0.10 |
| About film, first version: one 8-second 1080p video | Gemini Omni 1.2 Flash | $0.83 |
| About film, truck loading: three 2K key pictures | Nano Banana 2.1 | $0.15 |
| About film, truck loading: one 10-second 1080p video | Gemini Omni 1.2 Flash | $1.04 |

The five branch films opened version 3 and are now in `review/retired/film-version/films/`. The truck-loading film still stands beside "Who we are", as a placeholder until real footage exists. The truck driving away and the next truck arriving are still to be made (about $2.28) once the Gemini account has credit: see `generated-images/about/PROMPTS.md`.

## 6. Copy gate
All site words come from `site-content.js`. A script compared every value of the file with the one before the redesign: none of the words, names or numbers changed. Only the settings of the retired films were taken out. A few labels for new buttons were added, under the house rules: plain short sentences, no long dashes, no stock words (leverage, seamless, empower, unlock, robust, actionable, data-driven, solutions).

The small labels above section titles ("Our products", "Our journey") are still in the file but are no longer shown. The titles say it better without them.

## 7. Phone design

Phones get the same world, framed for an upright screen, not a squeezed desktop:

- the land stands between the title and the words, with real sky above it, on every screen size;
- the five companies are a row of buttons under the island, one tap each;
- phones download lighter models (3.4 MB for the whole island, compressed) and never download the films;
- the walk round the island gives each company its own full screen, with the words below the land;
- words fade before the page carries them onto the land, and no bird stands behind words;
- on a low phone the short lists wait on the company's own page, so the land keeps its room;
- products are rows you swipe, and the journey opens with the founding years;
- buttons and links can be pressed over at least 44 px. Only the step names under group strength and the country names are smaller, and nothing depends on them;
- the two round buttons keep clear of the words on every first screen, except on the very smallest phones, where the page scrolls under them.
