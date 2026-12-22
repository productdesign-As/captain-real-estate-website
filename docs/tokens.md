# Tokens

Defined in `nextjs/src/styles/site.css` (a few in `home.css`). One colour mode. CSS names match the Figma variables' code syntax.
Components use these names, never the raw values.

## Neutral Ramp

Figma: `color/neutral/<step>`.

| CSS | Value |
| --- | --- |
| `--neutral-0` | `#FFFFFF` |
| `--neutral-50` | `#F2F2F0` |
| `--neutral-100` | `#E4E5E7` |
| `--neutral-200` | `#D4D7DB` |
| `--neutral-300` | `#B9BBBF` |
| `--neutral-400` | `#A5A7AB` |
| `--neutral-500` | `#8D9095` |
| `--neutral-600` | `#5E6166` |
| `--neutral-700` | `#2C2D31` |
| `--neutral-800` | `#26282B` |
| `--neutral-850` | `#1D1D20` |
| `--neutral-900` | `#141416` |
| `--neutral-925` | `#121315` |
| `--neutral-950` | `#0A0A0B` |

## Colour

| Figma Variable | CSS | Value |
| --- | --- | --- |
| `bg/page` | `--bg` | `var(--neutral-950)` |
| `bg/surface` | `--surface` | `var(--neutral-900)` |
| `bg/surface-raised` | `--surface-2` | `var(--neutral-850)` |
| `bg/inverse` | `--white` | `var(--neutral-0)` |
| `border/default` | `--line` | `var(--neutral-600)` |
| `border/soft` | `--line-soft` | `var(--neutral-700)` |
| `border/faint` | `--line-faint` | `var(--neutral-850)` |
| `border/strong` | `--line-strong` | `var(--neutral-0)` |
| `text/primary` | `--ink` | `var(--neutral-0)` |
| `text/secondary` | `--ink-2` | `var(--neutral-300)` |
| `text/tertiary` | `--ink-3` | `var(--neutral-500)` |
| `text/on-image` | `--on-img` | `var(--neutral-100)` |
| `text/on-accent` | `--on-accent` | `var(--neutral-950)` |
| `accent/default` | `--accent` | `var(--neutral-0)` |
| `accent/hover` | `--accent-h` | `var(--neutral-100)` |
| `accent/pressed` | `--accent-press` | `var(--neutral-300)` |
| `feedback/error` | `--err` | `var(--red-300)` |
| `focus/ring` | `--ring-color` | `var(--neutral-0)` |
| `focus/ring-gap` | `--ring-gap` | `var(--neutral-950)` |
| `overlay/scrim-0` | `--scrim-0` | `rgba(10,10,11,0)` |
| `overlay/scrim-2` | `--scrim-2` | `rgba(10,10,11,.56)` |
| `overlay/scrim-3` | `--scrim-3` | `rgba(10,10,11,.72)` |
| `overlay/scrim-4` | `--scrim-4` | `rgba(10,10,11,.88)` |
| `overlay/scrim-5` | `--scrim-5` | `rgba(10,10,11,.94)` |
| `effect/shadow` | `--sh-pop` | `0 10px 30px rgba(0,0,0,.35)` |

## Metal Button

| Figma Variable | CSS | Value |
| --- | --- | --- |
| `metal/fill-top` | `--metal-fill-1` | `var(--neutral-800)` |
| `metal/fill-bottom` | `--metal-fill-2` | `var(--neutral-925)` |
| `metal/label` | `--metal-ink` | `var(--neutral-50)` |
| `metal/outline` | `--metal-mid` | `var(--neutral-400)` |
| `metal/outline-dim` | `--metal-dim` | `var(--neutral-600)` |
| `metal/highlight` | `--metal-hi` | `var(--neutral-0)` |
| `metal/glow` | `--metal-glow` | `rgba(255,255,255,.55)` |
| `metal/focus` | `--metal-focus` | `var(--neutral-200)` |
| `border/width-metal` | `--bw-metal` | `1.5px` |
| `motion/metal-loop` | `--m-metal` | `7s` |
| `motion/metal-hover` | `--m-metal-hover` | `2.4s` |

## Status and Feedback

| Figma Variable | CSS | Value |
| --- | --- | --- |
| `status/now-selling/dot` | `--status-now` | `var(--emerald-400)` |
| `status/now-selling/text` | `--status-now-text` | `var(--emerald-200)` |
| `status/now-selling/tint` | `--status-now-tint` | `color-mix(in oklab,var(--emerald-950) 55%,transparent)` |
| `status/now-selling/line` | `--status-now-line` | `color-mix(in oklab,var(--emerald-400) 45%,transparent)` |
| `status/coming-soon/dot` | `--status-soon` | `var(--amber-400)` |
| `status/coming-soon/text` | `--status-soon-text` | `var(--amber-200)` |
| `status/coming-soon/tint` | `--status-soon-tint` | `color-mix(in oklab,var(--amber-950) 55%,transparent)` |
| `status/coming-soon/line` | `--status-soon-line` | `color-mix(in oklab,var(--amber-400) 45%,transparent)` |
| `status/sold/dot` | `--status-sold` | `var(--rose-400)` |
| `status/sold/text` | `--status-sold-text` | `var(--rose-200)` |
| `status/sold/tint` | `--status-sold-tint` | `color-mix(in oklab,var(--rose-950) 55%,transparent)` |
| `status/sold/line` | `--status-sold-line` | `color-mix(in oklab,var(--rose-400) 45%,transparent)` |
| `feedback/success` | `--success` | `var(--emerald-400)` |
| `feedback/success-text` | `--success-text` | `var(--emerald-300)` |
| `feedback/warning` | `--warning` | `var(--amber-400)` |
| `feedback/warning-text` | `--warning-text` | `var(--amber-300)` |
| `feedback/info` | `--info` | `var(--sky-400)` |
| `feedback/info-text` | `--info-text` | `var(--sky-300)` |

## Typography

| Figma Variable | CSS | Value |
| --- | --- | --- |
| `font/family/heading` | `--font-heading` | `"Libre Caslon Text",Georgia,"Times New Roman",serif` |
| `font/family/body` | `--font-body` | `"Geist",system-ui,-apple-system,"Segoe UI",sans-serif` |
| `font/size/2xs` | `--fs-2xs` | `12px` |
| `font/size/xs` | `--fs-xs` | `14px` |
| `font/size/sm` | `--fs-sm` | `15px` |
| `font/size/base` | `--fs-base` | `16px` |
| `font/size/body` | `--fs-body` | `17px` |
| `font/size/lead` | `--fs-lead` | `clamp(18px,1.5vw,20px)` |
| `font/size/card-title` | `--fs-card` | `clamp(22px,1.8vw,26px)` |
| `font/size/h2` | `--fs-h2` | `clamp(28px,3.2vw,46px)` |
| `font/size/h1` | `--fs-h1` | `clamp(38px,4.7vw,68px)` |

## Space and Size

| Figma Variable | CSS | Value |
| --- | --- | --- |
| `space/1` | `--sp-1` | `4px` |
| `space/2` | `--sp-2` | `8px` |
| `space/3` | `--sp-3` | `12px` |
| `space/4` | `--sp-4` | `16px` |
| `space/5` | `--sp-5` | `20px` |
| `space/6` | `--sp-6` | `24px` |
| `space/8` | `--sp-8` | `32px` |
| `space/10` | `--sp-10` | `40px` |
| `space/12` | `--sp-12` | `48px` |
| `space/16` | `--sp-16` | `64px` |
| `space/section` | `--sp-sec` | `clamp(56px,7vw,104px)` |
| `layout/gutter` | `--gut` | `max(4vw,16px)` |
| `size/wrap` | `--wrap` | `1360px` |
| `size/tap` | `--tap` | `44px` |
| `size/header` | `--hdr` | `64px` |
| `size/control-sm` | `--control-sm` | `40px` |
| `size/control-md` | `--control-md` | `48px` |
| `size/control-lg` | `--control-lg` | `56px` |
| `border/focus` | `--bw-focus` | `2px` |

## Radius

| Figma Variable | CSS | Value |
| --- | --- | --- |
| `radius/scale/xs` | `--r-xs` | `2px` |
| `radius/scale/sm` | `--r-sm` | `4px` |
| `radius/scale/md` | `--r-md` | `8px` |
| `radius/scale/lg` | `--r-lg` | `12px` |
| `radius/scale/xl` | `--r-xl` | `16px` |
| `radius/scale/pill` | `--r-pill` | `999px` |
| `radius/role/tag` | `--r-tag` | `var(--r-pill)` |
| `radius/role/control` | `--r-control` | `var(--r-md)` |
| `radius/role/container` | `--r-container` | `var(--r-lg)` |
| `radius/role/media` | `--r-media` | `var(--r-xl)` |

## Motion

| Figma Variable | CSS | Value |
| --- | --- | --- |
| `motion/in` | `--m-in` | `150ms` |
| `motion/out` | `--m-out` | `120ms` |
| `motion/press` | `--m-press` | `90ms` |
| `motion/panel` | `--m-panel` | `200ms` |
| `motion/close` | `--m-close` | `120ms` |
| `motion/slide` | `--m-slide` | `240ms` |
| `motion/zoom` | `--m-zoom` | `600ms` |
| `motion/fade` | `--m-fade` | `1200ms` |

`--r-media` drops to 12px on phones. In Figma the card title size variable is named `--fs-card-title`; the CSS is `--fs-card`.

## Extended Palette

Seventeen Tailwind CSS 4.3 hues, `--red-50` to `--rose-950`, in OKLCH. Figma holds the sRGB versions. Only for status,
feedback and data; the interface stays black, white and silver.

Figma also holds variables the site does not use. Only tokens present in the CSS are listed here.
