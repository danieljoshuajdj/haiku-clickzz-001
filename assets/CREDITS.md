# Credits & Asset Provenance

This folder is a self-contained static build of the **Hannah R · First Holy Communion** invitation (“Sacred Royalty · Pastel Royal Edition”). `index.html` has no runtime dependencies, build step, CDN, analytics or remote fonts — everything it needs is inside `assets/` and referenced with relative paths, so it runs from `file://` or any static host.

## Layout

| Path | What it is |
| --- | --- |
| `index.html` | The complete invitation: semantic HTML, inline `<style>`, inline `<script>`, inline SVG symbol sprite (22 UI icons + 5 ornaments) and JSON-LD event metadata. |
| `assets/images/*.webp` | Optimised WebP artwork: eight decorative illustrations and eight gallery photographs (16 files, ≈ 1.86 MB total). The crimson-gown photograph doubles as the main portrait in *The Communicant* frame. |
| `assets/images/originals/` | Untouched originals kept for future re-exports (≈ 20 MB): the project's nine source PNG artworks (including the retired devotional painting `jesus-communion.png`, no longer loaded at runtime) and the renamed source files for the portrait and gallery (1 PNG + 8 JPG). |
| `assets/fonts/*.woff2` | Self-hosted Latin-subset variable/static fonts (OFL). Licences in `assets/fonts/licenses/`. |
| `assets/svg/icons/*.svg` | 22 Lucide icons (ISC) as standalone files; the same icons are inlined in the sprite. `LICENSE-Lucide.txt` is included. |
| `assets/svg/ornaments/*.svg` | Five hand-authored sacred ornaments used for dividers, flourishes and emblems. |
| `assets/patterns/damask.svg` | Original damask tile used for the ambient background. |
| `assets/icon.svg` | Original favicon. |
| `assets/hannah-r-first-communion.ics` | iCalendar file for “Add to Calendar” (download link on the page): Holy Mass, Sunday 27 December 2026, 11:00 AM at St. Luke’s Church, Anna Nagar, Chennai; luncheon 12:30 PM at Mirth Banquet Hall. |

## Artwork from the original project

The nine PNG illustrations (cross and dove, chalice, Jesus and the First Communicant, church, corner florals, lavender sprig, lily branch, ribbon bow) and the damask pattern originate from the source Next.js project's `public/` directory and are kept unchanged in `originals/` (the eight decorative illustrations used on the page were additionally converted to WebP). The `.ics` calendar file was rewritten for this edition with Hannah R's event details.

The devotional painting of Jesus and the young communicant (`jesus-communion.png`) served as the portrait in the earlier build. It has been superseded in the main arch frame by the supplied portrait of Hannah (below) and is no longer loaded by the page; its source PNG is still kept in `originals/` and in the original project's `public/images/`.

## Portrait & gallery media (supplied for this edition)

All nine files below were supplied in the project root (WhatsApp exports plus the `b34a6fec…` illustration). They were renamed to descriptive kebab-case names, converted to WebP and copied with their new names into `assets/images/originals/`. Gallery photos are capped at 1200 px on the long edge (EXIF orientation applied); the portrait keeps its native 864 × 1152 size. The source files in the project root were left untouched.

| Source file (project root) | Renamed asset (WebP + original) | Used as |
| --- | --- | --- |
| `b34a6fec-315c-40a8-b69d-3d901e485a35-clean.png` | `hannah-communion-portrait.png` (original only) | Illustrated portrait formerly shown in the main arch frame; superseded by `gallery-crimson-gown.webp` (below) and no longer loaded at runtime — its source PNG is kept in `originals/` |
| `WhatsApp Image 2026-12-21 at 8.45.37 PM (2) copy.jpg` | `gallery-seaside-plaid.webp` · `.jpg` | Gallery 1 — “By the sea” |
| `WhatsApp Image 2026-12-21 at 8.45.37 PM copy.jpg` | `gallery-palm-garden.webp` · `.jpg` | Gallery 2 — “Among the palms” |
| `WhatsApp Image 2026-12-21 at 8.45.38 PM (1).jpg` | `gallery-mural-wall.webp` · `.jpg` | Gallery 3 — “A splash of colour” |
| `WhatsApp Image 2026-12-21 at 8.45.38 PM copy.jpg` | `gallery-cream-kurta.webp` · `.jpg` | Gallery 4 — “Simply graceful” |
| `WhatsApp Image 2026-12-21 at 8.45.39 PM (1).jpg` | `gallery-crimson-gown.webp` · `.jpg` | Gallery 5 — “In scarlet and lace”; also the main portrait in *The Communicant* arch frame (“With love, Hannah R”), shown enlarged in the lightbox |
| `WhatsApp Image 2026-12-21 at 8.45.40 PM (1).jpg` | `gallery-evening-car.webp` · `.jpg` | Gallery 6 — “Evening out” |
| `WhatsApp Image 2026-12-21 at 8.45.40 PM (2).jpg` | `gallery-moon-swing.webp` · `.jpg` | Gallery 7 — “Moonlight swing” |
| `WhatsApp Image 2026-12-21 at 8.45.37 PM (1) copy.jpg` | `gallery-golden-cage.webp` · `.jpg` | Gallery 8 — “Golden days” |

The gallery lives in the **Sweet Memories — Moments of Grace** section (`#gallery`), placed between *The Communicant* and *The Celebration Day*. The eight arched photo cards form a scroll-snap carousel (autoplay every 4.5 s with pause/play, previous/next arrows, dot navigation, swipe and ← / → keys; autoplay pauses on hover/focus and is disabled under `prefers-reduced-motion`). Tapping a photo opens it in the shared lightbox with captions, a position counter, previous/next arrows and ← / → keyboard navigation. The section heading and intro line were written for this edition; no dates, ages or event claims were added to the photos. A live countdown under the hero counts down to the Mass (Sunday 27 December 2026, 11:00 AM IST) and switches to a celebration message once the moment arrives. The opening cover stays sealed until the visitor presses its **Open Invitation** button (clicking the background or pressing Escape does not open it; deep links show it first and land on the linked section right after opening). The hero invitation card uses a deliberately lighter pastel paper than the rest of the page, with a fine gold halo behind the artwork, an inset details plaque for the date/church lines and pill-shaped Add to Calendar / Share actions. On phones (≤ 639 px) the body text, labels and titles are set larger than on desktop, with taller touch targets. The Communicant heading sits above the portrait frame (photo row directly beneath it on desktop and mobile alike), the floral frame under “With Love and Prayers” was removed, and the floating nav bar carries only the Haiku Clickzz name (the emblem logo, section links, calendar and menu icons were removed from it, together with the mobile menu dialog), and the site footer credits **Haiku Clickzz** with WhatsApp (wa.me/918838947640) and Instagram (@haiku_clickzz) links, styled to match the invitation theme. The Haiku Clickzz name also appears on the opening cover; everywhere it is set in a darker bold sans-serif (system sans, no downloaded font) with gold arrows, distinct from the invitation lettering.

Event details on the page (supplied for this edition): **Hannah R**, First Holy Communion, **Sunday 27 December 2026, 11:00 AM** at **St. Luke’s Church, Anna Nagar, Chennai**; luncheon **12:30 PM** at **Mirth Banquet Hall, 2nd Floor, 5th Ave, AD Block, Anna Nagar, Chennai – 600040**. Scripture: John 6:35 — “I am the bread of life. Whoever comes to me shall not hunger.” Hosts: Rajasekaran J.A @ Joshua, Linda.A &amp; Jonathan Alroy.R

## Fonts (SIL Open Font License 1.1)

| Family | Used for | Copyright | Licence file |
| --- | --- | --- | --- |
| **Cormorant Garamond** (variable + italic) | Display serif and headings | © 2015 The Cormorant Project Authors (Catharsis Fonts) | `assets/fonts/licenses/OFL-CormorantGaramond.txt` |
| **Great Vibes** | Name, greeting and date script | © 2015 The Great Vibes Pro Project Authors | `assets/fonts/licenses/OFL-GreatVibes.txt` |
| **Lora** (variable + italic) | Body copy, italic notes and reflections | © 2011 The Lora Project Authors (Cyreal) | `assets/fonts/licenses/OFL-Lora.txt` |

## Icons — Lucide (`lucide-static@1.94.0`)

- `accessibility`, `arrow-right`, `arrow-up`, `calendar-days`, `calendar-plus`, `check`, `chevron-down`, `chevron-left`, `chevron-right`, `church`, `clock`, `copy`, `door-open`, `external-link`, `gift`, `map-pin`, `maximize-2`, `menu`, `navigation`, `share-2`, `utensils-crossed`, `x`
- **License:** ISC — see `assets/svg/icons/LICENSE-Lucide.txt`.
- Source: <https://lucide.dev> (package `lucide-static@1.94.0`). Icons are inlined into `index.html` as an SVG `<symbol>` sprite; standalone copies are provided in `assets/svg/icons/`. `chevron-left` and `chevron-right` (added for the gallery lightbox) use the same Lucide v1.94.0 geometry and licence header.

## Ornaments (authored for this project)

`corner-flourish`, `divider-cross`, `divider-flourish`, `cross-ornament` and `circular-emblem` in `assets/svg/ornaments/` were drawn in code for this redesign to match the Sacred Royalty / Pastel Royal palette. They are inlined into the page sprite and also exported as standalone SVG files.

## Palette & code

- Design tokens and CSS are custom-authored for this edition. Companion pastel colours added during the rebuild: **Cornflower Mist** (periwinkle), **Eucalyptus** and **Mulberry Wine**, alongside the original ivory, blush, lavender, peach, sage and gold. The gallery cards reuse these pastels for their arched backing sheets. In the latest passes every pastel shade was deepened further (ivory/paper backgrounds, blush, lavender, peach, sage, cornflower and eucalyptus tints, and the section background gradients) for a richer look while keeping text contrast at AA level. The one exception is the hero invitation card, which uses a lighter cream-to-blush pastel paper so the invitation wording sits on a bright centrepiece against the deeper page pastels. Every card, button, frame and control on the page uses rounded corners (16 px paper cards with concentric inner rules, pill buttons and links, arched photo frames); only full-bleed backgrounds and 1 px divider lines remain square.
- All JavaScript is vanilla ES5-compatible code written for this deliverable (opening cover that opens only via its Open Invitation button, live countdown to the celebration, sticky topbar with scrollspy and reading progress, mobile `<dialog>` menu, gallery carousel with autoplay/pause/dots, portrait & gallery lightbox with captions, counter, wrap-around arrows and arrow-key navigation, clipboard/share with toasts, back-to-top, reveal and parallax effects). No third-party runtime, framework, tracker or external request is used.

## Accessibility notes

- Semantic landmarks, one `h1`, labelled sections (including the new gallery), labelled dialog controls, skip link, visible focus styles, AA-checked text contrast, reduced-motion support, no-JavaScript fallback, print styles and 44 px touch targets on key controls (including the lightbox close and arrow buttons).
- Every gallery photo has descriptive alt text; the photo buttons are real `<button>` elements with `aria-haspopup="dialog"` and `aria-controls="lightbox"`, and focus returns to the card that opened the lightbox when it closes.
- The page is informational; the countdown under the hero is a client-side timer to the stated start time (Sunday 27 December 2026, 11:00 AM IST) with no server or tracking involved, and the invitation presents the event details for guests to save and share.
