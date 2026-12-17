# Piram Portfolio

Portfolio site for **Sarabjit Kaur Bedi**, built from Figma frame `162280:6827` (introduction-homepage, 1280×3059). The desktop layout follows that frame. Tablet and mobile layouts are adaptations, because the Figma file has no portfolio frames at those sizes.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production output is a static export in `out/`:

```bash
npm run build
npx serve out
```

## Scripts

| Script                 | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Next.js dev server                             |
| `npm run build`        | Static export (`output: 'export'`) into `out/` |
| `npm run lint`         | ESLint                                         |
| `npm run typecheck`    | `tsc --noEmit`                                 |
| `npm run format`       | Prettier write                                 |
| `npm run format:check` | Prettier check                                 |

## Folder structure

```
src/app            routes, root layout, global CSS, favicon
src/components     header, footer, homepage sections, case-study pages
src/content        editable homepage copy and project list (site.ts)
public/homepage    exported Figma images and SVG icons
public/images/case-studies   crops from the 1x case-study exports
```

## Where to edit content

All visible copy and the work-card list live in [`src/content/site.ts`](src/content/site.ts).

- Homepage sentences, contact details, and the footer line are verbatim from the Figma frame.
- Work cards 1–3 point at `/work/vspagy`, `/work/icici-bank-offers`, and `/work/miko-dayout`.
- Work card 4, Retail Campaign Design, has no link. Its thumbnail already says “Case Study Coming Up”.
- Case-study copy is set in the three study components under `src/components/case-study/`. It is the visible text from the 1x exports. Do not add clients, metrics, social links, or résumé copy that is not in those frames.
- The footer year stays **© 2025**, as written in the file.

Colors, type families, radii, and shadows are in [`src/app/globals.css`](src/app/globals.css).

## Fonts

Loaded with `next/font/google` and self-hosted at build time:

| Family                     | Weights used                         |
| -------------------------- | ------------------------------------ |
| Literata                   | 600, 700, with the optical-size axis |
| Epilogue                   | 400, 600, 700                        |
| Hanken Grotesk             | 400, 700                             |
| Atkinson Hyperlegible Mono | 500                                  |
| Fira Code                  | 600, 700                             |

## Responsive decisions

Figma only supplies the 1280×3059 desktop frame. These choices keep that frame intact and adapt the same visual system below it.

- **1280px and wider.** The content column is 1152px and centered. At exactly 1280px that is the frame’s 64px side padding. Backgrounds, the nav rule, and the footer rule run the full viewport width. Cards stay 553px wide; the column does not stretch.
- **1440px.** Same 1152px column, centered, so the side margin grows to 144px. Interior spacing, type, and card sizes match 1280px.
- **768–1279px.** One column. Side padding 32px. Section padding 80px. The name is 56px and the contact heading is 44px. The nav stays on one row with a 32px gap. Work thumbnails use the 553:206 crop and the card height follows the copy. Project titles, and the long first tag, wrap when they no longer fit the card.
- **Below 768px.** Side padding 20px. Section padding 64px. The name is 40px and the contact heading is 36px. The nav links move to a second row under the wordmark and LET’S TALK. No menu icon was added, because the file has none.
- **Footer.** Name and copyright sit on one row only at 1280px and up. Below that they stack, because the copyright line does not fit beside the name.
- **Contact glows.** At 1280px they use the exported ellipses at the Figma offsets. Below 1280px they are smaller so they stay in the corners.

## Interaction decisions

- **About, Work, Contact, and EXPLORE MY WORK** scroll to `#about`, `#work`, and `#contact`. The motion is 500ms with `cubic-bezier(0, 0, 0.58, 1)`, which is Figma’s EASE_OUT. `prefers-reduced-motion: reduce` jumps instead.
- **LET’S TALK** had no prototype target. It scrolls to `#contact`, including from the case-study routes (`/#contact`).
- **Email and phone** are `mailto:` and `tel:` links. Figma drew them as text and did not define a URL. At rest they look like the frame (no underline). Location stays plain text, because the file has no map link.
- **Wordmark and footer name** link to `/` so inner pages can return home. They use the same type as the frame.
- **Hover** is not in the file. Nav links shift from `#454842` to `#0B1009`, filled buttons shift to `#1C2419`, and linked-card chevrons move 4px right. Card 4 does not move.
- **Focus.** A 2px `#0B1009` outline, 3px outside the control. Work-card links draw that outline on the card shell so the image crop can stay clipped.
- **Case-study routes** use their own nav. Back goes to `/`. About, Work, Contact, and LET’S TALK go to `/#about`, `/#work`, and `/#contact` with the same scroll motion. The homepage header and footer stay on `/` only.

## Case-study decisions

Figma supplies one desktop export per study: VSPAGY 1280×15223, ICICI 1280×9147, and Miko 1600×8901. The Miko frame itself is 1280px wide; the extra 320px on the left of the PNG is empty canvas plus decorative ellipses that overflow the frame. There are no tablet or mobile frames.

- **1280px and wider.** The column is 1280px, centered, with 80px side padding (the Figma inset). At 1440px the same column stays centered.
- **Below 1280px.** Side padding is 40px from 768px and 20px below that. Text sections reflow to one column. Diagrams, phones, and dashboards scale with the column. The page does not scroll sideways.
- **Crops.** Product screens, diagrams, and design-system boards are cut from the 1x PNGs at the metadata boxes and live in `public/images/case-studies/`. Surrounding headings and body copy are HTML in the loaded homepage fonts. A few dense boards (the current-process band, the competitive-landscape slide, the workflow band, and the key-points grid) are kept as one crop because the diagram and its labels are one drawing.
- **Not in the export.** Competitive-landscape slides ii and iii, and the ICICI admin carousel slides for Create & manage and Team access, sit off the 1280 frame. The page shows the visible slide and the on-canvas labels only.
- **Quirks kept as written.** “the SAAS Initative”, “EMAILER / DEIGN INTENT”, and “a loser view”. The product in the third study is DayOut; Miko is the assistant. The homepage card title stays “Miko – AI Travel Planner”. The duration “2 months” on that study is a hidden layer and is not shown. The phone chassis named “Miko Tokyo itinerary” inside the ICICI frame shows the ICICI offers screen.

## Assets that are not in Figma

- The favicon is a flat `#0B1009` square. The file has no favicon, and the Next.js default mark does not belong on this site.
- Open Graph and Twitter tags include the title, description, and site name. They do not attach the portrait: Figma has no social image, and a static export has no public origin to put in `metadataBase`. Adding the file path would publish `http://localhost:3000/...`.
