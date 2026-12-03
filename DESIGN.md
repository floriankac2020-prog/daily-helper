# alltag.besser. storefront

## Brand overview
German PDF guides for adults seeking practical steps for everyday challenges and relationships. The store should feel approachable, clear, energetic and trustworthy. Show real covers, readable prices, sample pages and the digital delivery method.

## Design thesis
A practical bookshelf with the energy of a small independent publisher: paper surfaces, confident typography, lime actions and lavender accents.

## Colors
| Name | Value | Token | Role |
|---|---|---|---|
| Paper | #fffdf5 | --paper | Main surface |
| Ink | #20221f | --ink | Text and borders |
| Muted | #595c54 | --muted | Supporting copy |
| Lime | #dcff72 | --neo-lime | Actions and active choices |
| Lavender | #cdbfff | --neo-purple | Supporting highlights |
| Border | #22271f | --neo-border | Structural outlines and shadows |
| Green surface | #eaf0dc | --catalog-surface | Everyday collection imagery |
| Lavender surface | #eee8ff | --catalog-surface | Relationship collection imagery |

## Typography
Arial/Helvetica sans-serif for body and display; Georgia serif for the wordmark and quoted book excerpts. Headings use weight 800, line-height 1.04–1.1 and close letter spacing. Catalog h1 is 38–65 px desktop and 39 px mobile; section h2 28–40 px; product titles 18 px desktop and 14 px mobile. Body 14–16 px, line-height 1.6–1.7. Do not introduce more font families for catalog pages.

## Spacing and composition
Use the existing wrap alignment and page width. Catalog major gaps 24/36/44 px; card gaps 23–26 px desktop, 16 px mobile. Borders 1.5–2 px, radii 7–12 px and solid 3–6 px offset shadows. Three-column product grids at wide desktop, two at tablet, and a single column of horizontal cards at mobile widths up to 700 px. Keep consistent image stages, readable type and room for long titles across both topics.

## Components
Primary button: lime, ink outline and offset shadow. Category switcher: outlined links with lime selected state. Product card: one wrapping link, real cover in a consistent tinted stage, title, real Shopify base/comparison prices, separately labeled automatic campaign price, short topic hook, then detail CTA. Header/footer retain shared navigation. Bundle overview uses the same cards and only real bundled product images. Existing cart dialog, FAQ/details and contact controls retain their native behavior.

## Dos and Don'ts
Do keep price, digital format, included products and purchasing options clear. Do show both subjects in the all-books view, and relevant bundle recommendations on category pages. Do make content and resource choices editable. Do preserve the prior editorial theme backup. Do not invent reviews, artificial urgency, clinical claims, or change discount semantics through CSS. Do not add a competing palette, mismatched card sizes, motion libraries, scroll interception or looping decoration.

## Motion philosophy
One-time supporting-card reveals, restrained press/hover feedback, native page transitions, interruptible accordions and a native side drawer. Hero, prices and buying controls remain immediately visible. Respect reduced motion and keyboard operation. Motion behavior is documented in docs/MOTION.md.

## Mobile layout
Use a native disclosure menu with all five navigation links, 44–48 px touch targets, generous page gutters, and one-column product and cart recommendation lists. Keep the 30% campaign discoverable via the announcement and catalog banner; the mobile ticket opens on demand so it cannot cover buying controls. Desktop keeps the original automatic ticket and layouts. Larger sample pages are swipeable horizontally. All mobile overrides are isolated in assets/mobile.css.
