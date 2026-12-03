# Daily Helper / alltag.besser.

Shopify theme improvements for daily-helper.org.

The source changes focus on problem-led product discovery, relevant bundle offers, accessible cart interactions, and clear pricing. Reference implementation reviewed: Shopify Dawn's cart-drawer.js and product-form.js (https://github.com/Shopify/dawn). Original implementation; no third-party code or customer data imported.

The Shopify admin remains the source of truth. This repository is not yet automatically connected to the live theme. Assets, digital downloads and store configuration remain in Shopify; this repository does not contain a complete deployable theme snapshot.

Run the bundle checks with `node tests/bundle-strategy.test.cjs`.
