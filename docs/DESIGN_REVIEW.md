# Landingpage design review — 2026-12-03

Scope: a focused comparison of relevant public GitHub projects, not an exhaustive ranking of GitHub. Stars indicate developer interest, not revenue, conversion rate or visual quality. No store revenue was verified.

| Reference | Observed GitHub stars | Assessment for alltag.besser. |
| --- | ---: | --- |
| Shopify/dawn | 3,112 | Strong Shopify reference: product-first content, responsive image sizing and progressive enhancement. Keep native Shopify Liquid. |
| vercel/commerce | 14,306 | Widely followed commerce example; README now says archived/deprecated and redirects development to vercel/shop. Use visual ideas only, not as a new technical dependency. |
| leoMirandaa/shadcn-landing-page | 1,986 | Clear heading and primary/secondary CTA; developer-oriented dark cards, gradients and sample testimonial blocks do not fit this book brand. Demo includes placeholder data, which was not imported. |
| vercel/shop | Not recorded | Current successor reviewed through README and live demo at https://template.vercel.shop/. Useful product clarity and restrained navigation. |

Sources inspected:
- https://github.com/Shopify/dawn/blob/main/sections/image-banner.liquid
- https://github.com/vercel/commerce/blob/main/README.md
- https://github.com/vercel/shop/blob/main/README.md
- https://github.com/leoMirandaa/shadcn-landing-page/blob/main/src/components/Hero.tsx
- https://shadcn-landing-page.vercel.app/
- https://template.vercel.shop/

Decision: original editorial design with forest green, warm ivory and gold. Clear two-line problem-led heading, a single featured book with actual price, one primary discovery CTA and one secondary catalog link. Compact feature card on mobile replaces the oversized multi-book collage. Keep real book excerpts and the two category paths; replace the unrelated relationship-only bundle promotion with the relevant two-book Focus bundle.

Changed files: sections/home.liquid, snippets/problem-finder.liquid, templates/index.json, assets/editorial-home.css, layout/theme.liquid, locales/de.default.json and locales/en.json. New CSS loads only on the homepage. No external JavaScript library added. Existing product and cart behavior retained.

Validation: Shopify Liquid/theme checks; rendered homepage review at 1440px and 390px. Live discovery links are checked after publication. This is a design improvement hypothesis, not a measured conversion uplift. Future comparison should use product click rate, add-to-cart rate, checkout rate and purchase rate with consistent attribution.
