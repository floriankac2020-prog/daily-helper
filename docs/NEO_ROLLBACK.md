# Neo experiment and rollback — 2026-12-03

Previous published design: editorial forest-green homepage.
Full Shopify backup: BACKUP Editorial 03.12.2026, gid://shopify/OnlineStoreTheme/211122487639.
GitHub source backup: branch backup/editorial-2026-12-03 at b125faef07b7c186f4aba1a009be9633771e4f47.

To restore the exact previous design, publish that Shopify backup theme. This restores all theme files, images, settings and templates from the duplicate, rather than only the partial GitHub source snapshot. It does not roll back catalog data, orders or discounts.

The 30% automatic campaign is separate from the design:
- Shopify discount: NEUSTART – 30 % automatisch
- gid://shopify/DiscountAutomaticNode/1978409615703
- All customers, all products and bundles, at least one item
- 30% off current prices, no combination with other discounts
- Active from 2026-12-03 with no scheduled end
- Shopify calculates the actual cart and checkout totals

If restoring the previous design, decide separately whether to keep this campaign. To stop the campaign, deactivate the named automatic discount in Shopify. When disabling it while retaining Neo, also remove the campaign labels and the promo-price snippets, welcome ticket and banner to prevent stale promotional claims. Bundle offer JSON currently models the active campaign price; restore the backup catalog snippet/strategy or revert the discount-specific changes when disabling the campaign.

The welcome ticket is a dismissible non-modal aside with a reduced-motion animation. It appears once per session and can be reopened through the campaign tab. No timer, random prize, customer count or social proof is simulated.
