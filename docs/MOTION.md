# Motion layer

Animations follow the Neo lime/lavender/ivory design without changing catalog data, discount rules or cart mutations.

## References reviewed

- Shopify Dawn: https://github.com/Shopify/dawn/blob/main/assets/animations.js — IntersectionObserver and one-time grid reveals.
- AOS: https://github.com/michalsnik/aos/blob/next/src/js/helpers/handleScroll.js — scoped, once-only entry behavior.

The implementation is original, dependency-free JavaScript/CSS; neither package is bundled. Reveal distances, event handling and native accordion animation are specific to this store.

## Behavior

- Only initially offscreen cards and supporting sections reveal, with a 45 ms stagger capped at 225 ms. The hero, visible product information, prices and purchase buttons are never hidden by the motion layer.
- CSS press feedback and subtle cover hover apply without JavaScript.
- Native details support keyboard operation, measured expand/collapse, interrupted animation and a JavaScript-free fallback.
- Cart contents and increasing cart counts animate after existing cart logic updates the DOM. Drawer entrance/exit keeps the native dialog implementation.
- Welcome ticket uses an interruptible CSS entry/exit. Existing same-origin page transitions keep native navigation.
- Reduced-motion preferences disable animations, including changes made while an animation is running. No scroll interception, looping decoration, third-party network requests or animation library.
- Shopify theme editor disables scripted animations to keep blocks easy to select.

## Restore

Revert the motion commit in GitHub and deploy the previous assets/navigation.js and layout/theme.liquid. Remove assets/motion.css. The earlier full editorial backup remains untouched. This layer does not change the automatic 30% campaign.
