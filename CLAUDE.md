# HASforall website

Website for Happiness and Success Academy (HAS Academy), Puducherry. Claude Code reads this file at the start of every session.

@AGENTS.md

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, three.js through React Three Fiber.

- `npm run dev` starts the site on http://localhost:3000
- `npm run build`, `npm run lint` and `npx tsc --noEmit` must pass before work is finished

## MVC structure

| Layer | Folder | Rule |
| --- | --- | --- |
| Model | `src/models` | Types, data access, validation. Data is in `src/models/data`. No React. |
| Controller | `src/controllers` | Reads URL input, calls models, returns what a view needs. No JSX. |
| View | `src/views` | `pages`, `components`, and `three` for 3D. Gets data through props. |
| Routes | `src/app` | Thin: call one controller, render one view. No logic here. |

To add a page: model (if it needs data), controller method, view in `src/views/pages`, then a route.

## Design rules

- The look is modern (2026) and professional. The owner rejected flowers, cartoon figures, and a serif "old" look.
- Pages are made of large rounded panels (`rounded-[1.75rem]`) with a small gap to the screen edge. Cards use `rounded-3xl`; buttons and chips are pills.
- Mona Sans everywhere. Headings are large, weight 600, with tight spacing.
- The page is sky blue (`page`, the owner's choice) with white cards on it. Inside `main`, `bg-mist` is therefore white; see the note in `globals.css`.
- Colours are in `src/app/globals.css`: ink, blue, sun, page, sky, mist. Use these names, not new hex values.
- Pictures are rendered in Blender and look like product photos:
  - `public/hero`: the opening film. `wide` has 32 frames, `tall` has 20. Scrolling plays them (`HeroFilm.tsx`).
  - The staircase of 52 books is live 3D (`views/components/YearStairs.tsx`, `views/three/yearStairs.ts`), so it moves smoothly at any scroll position. Its models and soft light were baked in Blender into `views/three/data/stairs.json`. `public/stairs/first.webp` is its opening view, shown until it is ready or when WebGL is missing. The section is one screen until the visitor clicks "Read more"; Closed, the stairs rest on the day in the card. Open, it starts at week 1 and climbs through the six parts as the page goes down. Keep it closed by default: the owner found the open version too long.
  - `public/topics`: one picture for each subject. `public/scenes`: bundles, products and About.
- Every course is a book with the academy's own course picture on the cover (`course-pictures.json`, files on hasforall.com); the owner asked for the real pictures. The topic gives the cover colour, and the pattern (`coverArt.ts`) is shown only when there is no picture; thickness comes from its number of lessons.
- The logo is the academy's own file (`Logo.tsx`, `public/logo.webp`, sent again on 18 December 2026 with "Ignites lives"), smiling face included; never redraw it. Always on a light background. In the header and footer it sits on a white rounded card with space around it, larger than the menu pills; the owner found it poor when small and squeezed into a pill.
- The 2026 programme is its own page, `/programme-2026` (`ProgrammeView`); the owner did not want it on the home page. The home page leads to it from the hero, the menu and `ExploreCards`.
- Every page opens at its top, also after a refresh (`PageStart.tsx`). Mark a link `data-keep-place` when it only changes part of the page it is on.
- Services, Instructors, About, Contact and the account pages are simple and use light, lively colours only: no navy, black or strong blue panels, and no black buttons. The owner asked for this, and for nothing to be said twice: contact details are on Contact (and the footer), what Dr. Poorani offers is on Instructors, and how the academy began is on About.
- The owner found the first light version of Services, Instructors, About and Contact washed out. They now have bright, sunny, colourful pictures (`scenes/{services,about-light,is-this-you}.webp`, `public/services`) and no empty-looking areas. `SceneHero` is the opening of Services and About; Contact has no picture: the owner wanted only the sky blue theme, with the details in white cards beside the form.
- `TeamDeck` shows the instructors as a ring of photo cards in 3D, with the one in front described beside it (the owner asked for something different from side-by-side panels).
- About is built from `about.model.ts`, which comes from the academy's own drpoorani.com: how it started, "Is this you?" and why people choose it. Do not add claims that are not there.
- "Ask about these" on Services opens the contact form with the group filled in (`/contact?programme=`).
- `/login`, `/signup` and `/account` are a working demo (`account.model.ts`): accounts stay in the visitor's browser, with a one-way code instead of the password, and the pages say so. Keep that notice until a real account service is connected. Links to hasforall.com remain for courses people have bought.
- The Courses menu is a plain list of subjects with their counts; the owner asked for no pictures in it. One menu item at a time is lit in blue (`lit` in `SiteHeader`): what was just clicked, or the page itself.
- Cards marked `data-tilt` lean towards the pointer or the pressing finger (`CardTilt.tsx`). Mark new cards too; a `data-tilt-face` inside limits it to one part.
- The subjects on the home page are eight equal cards (an uneven mosaic looked messy to the owner). Review cards are all one size. `ExploreCards` leads to the main pages that the home page does not cover; keep it at six cards or another multiple of three.
- The courses page is a list, one course per row (`CourseRow`): book, details, saving and price, like a shop. The owner asked for this. Home and "You could also take" use `CourseTile`.
- Every heading stays on one line: use `Headline` (it fits the type size to the space), never a fixed size or a `max-w-[..ch]` on a heading. Only the three picture openings stack their title on phones.
- The hero has a glass course finder on the empty wall, the academy figures beside the books and drifting dust. The owner found the bare picture plain; keep text in it left-aligned, not justified.
- `LoadingScreen` covers the first opening of the site only (1.3 to 4 seconds), never moves between pages.
- Side space is one value, `--side` in `globals.css`: 150px on computers (from 1280px wide), less on tablets and phones. Use `shell` for a full-width row, `inset-panel` for a coloured panel that keeps the space itself, and `shell-framed` inside a full-width frame. Only the hero, the picture openings, the 2026 programme and the footer colour run to the edges; their words still keep the space.
- The header is three floating glass pieces (name, menu, account links; no search icon) over the page, so leave at least 7rem above the first heading. Below 48rem wide (phones only) the menu becomes a full-screen white menu.
- The footer is two short rows on wide screens. The owner asked for it to be very small, so do not add sections to it.
- Sentence case. Plain words. No all-caps labels.
- Must work from 320 px up, with a keyboard, and with reduced motion.

## Content rules

- `courses.json` came from the live site on 16 December 2026. `sourceTitle` is the original title; `title` is the cleaned one.
- Course 161 is an empty duplicate of 160. It stays in the data but is hidden.
- `durationOnSite` and `enrolled` are not shown: the durations look wrong on the live site.
- `programme-2026.json` assigns weekly courses to weeks by their order. Weeks 51 and 52 have no course yet.
- `reviews.json` holds summaries of the 16 reviews on the live site, not the exact words. Do not put quotation marks around them.
- `course-details.json` has descriptions and outlines for 7 courses, keyed by course ID. The other courses have none yet; add them there and the course page shows them.
- Never invent reviews, course descriptions or numbers.
- Payment and the real accounts are on hasforall.com. Course pages link there.
