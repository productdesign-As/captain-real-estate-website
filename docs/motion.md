# Motion

Modelled on the Captain Advisory website. Only opacity, transforms and clipping move, so scrolling stays smooth.

| Motion | What Happens | Code (`nextjs/src/`) |
| --- | --- | --- |
| Hero, on load | Label, headline, text, button and photo rise and fade in, one after another | `styles/home.css` |
| Scroll reveal | A block starts 32px low and clear. It follows the scroll, is in place by about 60% up the screen, and stays. Neighbours start 30px apart, four steps at most. | `hooks/useReveal.ts`, class `rv` |
| Image drift | The hero photo moves slower than the page (960px and wider). Feature images open from an inset frame. | `hooks/useParallax.ts` |
| Header | Gains a shadow after 8px of scrolling | `layout/SiteHeader.tsx` |
| Background glow | Brightens with scroll speed, holds, then fades | `motion/BackgroundGlow.tsx` |
| Metal Button | A light travels the outline: 7 seconds a loop, 2.4 on hover, when it glides to the cursor | `motion/MetalOutline.tsx` |
| The Captain Difference | Desktop: the section holds while each 45% of a window height opens the next pillar. Tablet and phone: a plain accordion. | `home/DifferenceStage.tsx` |
| Hover | Tiles zoom slowly; links brighten their underline | `styles/home.css` |
| Hero carousel (V3) | Images cross-fade. Arrows, dots, arrow keys and swipe. It never plays by itself. | `project/ImageCarousel.tsx` |

Timings are the `--m-*` tokens and curves are `--ease` and `--ease-enter`; see [Tokens](tokens.md#motion).

**Reduced motion:** when a visitor asks their device for less motion, all of it stops. Content is simply there, the glow
and Metal Button are still, and The Captain Difference is an accordion. Keep this when you change anything.

**Without JavaScript** content stays visible: the hidden starting state applies only once the page has marked itself with the `js` class.
