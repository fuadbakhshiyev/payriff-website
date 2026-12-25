# Payriff website: animations

For the frontend developer. This lists where each animation is, what it is built with and which values it uses. The values come from the code.

## 1. Overview

- **There is no animation library.** GSAP, Framer Motion and Lottie are not used; the only dependencies in `package.json` are `next`, `react` and `react-dom`.
- **What is used:** CSS `@keyframes` and `transition`, SVG `stroke-dashoffset`, Canvas 2D, `IntersectionObserver`, `requestAnimationFrame`.
- **Stack:** Next.js 16.5.3 (App Router), React 19.3.1, Tailwind CSS 4.3.3, TypeScript.
- **Keyframes:** those for the homepage and shared parts are in `src/app/globals.css`. Other pages keep theirs in a `*.module.css` file in their own folder.
- **Sections 1–3** cover the homepage and shared parts. The other pages are in **section 4**.

| # | Where | What happens | Technique | File |
|---|---|---|---|---|
| 1 | Header | Stays at the top; the glass tone adapts to the section below it | `position: fixed` + CSS transition | `site/header.tsx` |
| 2 | Hero background | Looping video | `<video>` | `home/hero-video.tsx` |
| 3 | Hero partners | Logos scroll continuously | CSS keyframes | `home/hero.tsx` |
| 4 | All sections | Rise into place on scroll | IntersectionObserver + CSS | `ui/scroll-reveal.tsx` |
| 5 | Footer | The panel arrives, then its parts one after another | CSS, `--step` delay | `site/footer.tsx` |
| 6 | Line backgrounds on cards | Appear, then ripple like water | Canvas 2D | `ui/live-waves.tsx` |
| 7 | Card save | The cursor visits 3 cards | CSS keyframes | `home/functionality.tsx` |
| 8 | 24/7 Support | Messages arrive one by one; the background floats | React state + CSS transition | `home/support-chat.tsx` |
| 9 | Payout | The "Choose bank" cursor comes and goes | CSS keyframes | `home/functionality.tsx` |
| 10 | CityCard, Oneclick | Screens morph into one another | React state + CSS transition | `home/product-demos.tsx` |
| 11 | Solutions carousel | Mouse dragging | Pointer Events + scroll-snap | `home/solutions.tsx` |
| 12 | Solutions icons | Assemble from their parts | CSS keyframes | `home/solution-icons.tsx` |
| 13 | API Documentation | Light travels along the lines to the circles | SVG `stroke-dashoffset` | `home/integration-lines.tsx` |
| 14 | Knowledge Base | Two cursors wander | CSS keyframes | `home/docs.tsx` |
| 15 | Start accepting payments | Payment logos orbit | CSS keyframes | `home/docs-cta.tsx` |
| 16 | FAQ | Opens and closes smoothly | `<details>` + CSS transition | `site/faq.tsx` |

File paths are relative to `src/components/`.

## 2. Shared mechanisms

### Reveal on scroll: `ScrollReveal`

Add `data-reveal=""` to an element; nothing else is needed.

- JS sets elements below the viewport to `data-reveal="wait"` (`opacity: 0`), then to `"in"` when they become visible.
- Animation: `reveal`, 0.9s, `cubic-bezier(0.16, 1, 0.3, 1)`, from `translateY(56px)` and `opacity: 0`.
- Trigger: `rootMargin: 0px 0px -10% 0px`. It runs once.
- When cards sit side by side, the second one arrives 0.12s later (above 700px).
- To stagger the contents: `className="reveal-step"` and `style={{ "--step": n }}`. The delay is `0.15s + n × 0.08s`.
- If JS doesn't run, nothing is hidden.

### One-time entrance: `InView` + `.enter`

`<InView>` sets `data-inview="true"` when 30% of the element is visible. The `.enter` elements inside it stay paused until then.

| Variable | Meaning | Default |
|---|---|---|
| `--from-x`, `--from-y` | Starting offset | `0` |
| `--from-s` | Starting scale | `1` |
| `--from-r` | Starting angle | `0deg` |
| `--from-o` | Starting opacity | `0` |
| `--dur` | Duration | `0.6s` |
| `--delay` | Delay | `0s` |
| `--ease` | Easing | `cubic-bezier(0.16, 1, 0.3, 1)` |

### Stepped loop: `useCycle(count, interval)`

`src/components/ui/use-cycle.ts`. It returns `step` and `previous`, plus a `ref` to attach to the element. It runs while 25% of the element is visible and stops when it leaves the screen.

## 3. Homepage and shared sections

### 3.1 Header

- `fixed`, `z-50`. Sits 12px from the top on mobile, 24px on desktop.
- `.header-glass` has three states (`data-glass`): `clear` at the top of the page, `dark` over a dark section and `light` over a light one.
- Dark sections are marked with `data-dark-section=""` (hero, docs, footer). Add this attribute to any new dark section.
- Transition: `color`, `background-color`, `backdrop-filter` and `box-shadow`, 0.3s `ease-out`. Glass: `blur(16px)` and `saturate`.
- **The Solutions menu** opens by fading in from 8px above: 0.3s `ease-out`, `@starting-style` (Tailwind `starting:`). Its arrows move on hover over 0.3s.
- `html { scroll-padding-top: 104px }` keeps anchor targets clear of the header.

### 3.2 Hero

- **Video:** `/home/hero/hero.mp4`, `muted loop playsInline`, poster `/home/hero/hero-poster.webp`. JS starts it, so that it doesn't play with reduced motion.
- **Logos:** `.marquee`, 48s, `linear`, infinite, `translateX(-50%)`. The list is rendered twice; the second copy is `aria-hidden`.

### 3.3 Wave backgrounds: `LiveWaves`

On the homepage: Borderless commerce, Payout, CityCard, Oneclick and all Solutions cards. Elsewhere: the Privacy hero, and the background of the Solutions pages.

The SVG exported from Figma is loaded with `fetch`, its paths are parsed, and they are redrawn on a canvas every frame.

**Appearing:** the lines show up one after another. The whole sequence is staggered over 1.5s; each line takes 1.3s, from 46 units below, with a quart ease-out.

**Waves:** the sum of three sine waves, all travelling the same way. One unit is the artwork's width / 1000.

| Wave | kx | ky | Speed (rad/s) | Vertical | Horizontal |
|---|---|---|---|---|---|
| Large | 0.0115 | 0.0045 | 0.6 | 23 | 15 |
| Medium | 0.021 | 0.010 | 0.9 | 8 | 5 |
| Ripple | 0.034 | -0.012 | 1.25 | 2.5 | 0 |

Change the strength with `rise` and `sway`, and the speed with `phase` (in the `draw` function). The Bézier handles are moved using the derivative of the wave. If you simplify this, kinks will show where the segments of a line meet.

| Prop | Meaning |
|---|---|
| `src` | SVG file. Only the absolute commands `M L H V C Z` are supported |
| `color` | Paints every line in this colour |
| `cover` | Crops like `background-size: cover` |
| `bleed` | Spare area for lines that move past the edge, in px |

**Performance:** it stops when off screen. The canvas is capped at 2.6 million pixels and the DPR at 2.

### 3.4 Functionality cards

| Element | Class | Duration | Easing |
|---|---|---|---|
| "Pay with 1click" cursor | `.visit-cards` | 8s, infinite | `cubic-bezier(0.5, 0, 0.2, 1)` |
| "Choose bank" cursor | `.visit-bank` | 6s, infinite | `cubic-bezier(0.5, 0, 0.2, 1)` |
| Support background shape, entrance | `.enter` | 1.4s, once | default |
| Support background shape, floating | `.drift` | 14s, infinite | `ease-in-out` |
| Card save background shape (not in Figma, added later) | `.enter`, then `.drift` | same as the Support shape | same |

- Both cursors "click" with `scale: 0.92`.
- `.visit-cards` reads the row positions from `--row-x`, `--row-1`, `--row-2` and `--row-3`, with separate values for desktop. If the cards change size, update these too.

### 3.5 24/7 Support chat

- Message times (from the Figma timeline): **0.4s, 1.4s, 3.2s, 4.8s, 6.4s**.
- 7s after the last message, the chat fades out over 0.4s and starts again.
- Each message: `opacity` 0.2s and `transform` 0.4s, from `scale(0.8)`. The customer's come from the left (-36px), the agent's from the right (38px).
- A new message pushes the earlier ones up: the list's `translateY`, 0.5s.
- The spring is written with CSS `linear()`; it is the `SPRING` constant in the file.
- It starts when 35% of the card is visible and resets when the card leaves the screen.

### 3.6 CityCard and Oneclick

From the Figma prototype: a 1.2s wait + a 0.8s transition, so each step lasts 2 seconds.

| | CityCard | Oneclick |
|---|---|---|
| Steps | 6: home screen, 4 sheets, tickets | 5 screens |
| What changes | The sheet's `translateY` and the content's `opacity` | The card's `width`/`height` and the content's `opacity` |

- `MORPH` = `cubic-bezier(0.7, -0.4, 0.4, 1.4)`: size changes.
- `SLIDE` = `cubic-bezier(0.32, 0.72, 0, 1)`: opening and closing the sheet, and the tickets.
- `dissolve()` fades the new layer in over the old one, so the white background never shows in between.
- The screens are `.webp` images in `public/home/products/`.

### 3.7 Solutions carousel

- Touch and trackpad: native scrolling, `scroll-snap-type: x proximity`.
- Mouse: dragging with Pointer Events. After 5px it counts as a drag and the card's link doesn't fire.
- On release it travels on by velocity × 260ms and settles on the nearest card (`scrollTo`, `smooth`).
- Dots: 300ms `width` transition; they are clickable.

### 3.8 Solutions icons

Each icon assembles from `.enter` parts, once, when 30% of the card is visible. Where no duration is given, it is 0.6s.

| Icon | Motion |
|---|---|
| Wallet | 3 cards from below (delays 0.2, 0.3, 0.4s), front part 0.1s |
| Payout | The back turns 12°, 3 banknotes from above (0.3, 0.5, 0.7s) |
| Delivery | Scooter from the left (1.4s), wheel spins 720° (2s) |
| QR | 4 corners arrive (0.1–0.4s), scan line `.scan` 3.6s, once |
| Terminal | 3 layers (0.1, 0.25, 0.4s), 9 buttons from 0.55s at 0.05s intervals, tick at 1.2s |
| Bulk invoice | Frame, then 3 documents (0.2, 0.4, 0.6s) |
| Bulk payout | Frame, then 2 banknotes (0.3, 0.5s) |

### 3.9 API Documentation lines: `IntegrationLines`

Everything shares one **5.2s** loop. The five lights leave together and arrive together.

| Part | Class | Portion of the loop |
|---|---|---|
| Ring leaving the Payriff mark | `.beam-hub` | 0–32% |
| The light's journey | `.beam` | 0–60%, reaches the circle at about 37% |
| Line staying lit | `.beam-after` | 12–92% |
| Outline of the circle filling | `.beam-ring` | 35–54%, then fades until 94% |
| Glow of the circle | `.beam-ring-glow` | 36–94% |
| Ripple | `.beam-ripple` | 50–90% |

- Every path has `pathLength={1}`, so the lights stay in step although the lines differ in length.
- The soft tail is made of 9 stacked layers (`slices`), from long and faint to short and bright.
- Glow: SVG `feGaussianBlur`, `stdDeviation="5"`.
- Colours: `#4dbdc6` (glow), `#8fdbe1` (light), `#7fd0d7` (circle).
- The grey lines and icons are in the image `integration.webp`, with the SVG on top (`viewBox 455×348`). If the image changes, the paths must change too.
- The idea comes from Magic UI's [Animated Beam](https://magicui.design/docs/components/animated-beam); the code was written from scratch.

### 3.10 Knowledge Base cursors

- "Search API docs": `.wander-a`, 11s. "Search Payments": `.wander-b`, 13s.
- Both are infinite, `cubic-bezier(0.45, 0.05, 0.55, 0.95)`. The durations differ on purpose, so that the motion doesn't look repetitive.

### 3.11 Start accepting payments

- `.orbit` turns the whole group 360° in 120s, `linear`, infinite.
- `.orbit-item` turns each logo the opposite way at the same speed, so the logos stay upright.
- `--orbit-delay`: `-30s` on mobile, `0s` on desktop.
- The "Get Started" arrow turns -45° on hover and focus, 300ms.

### 3.12 FAQ

- Native `<details>`, no JS. All items start closed.
- `::details-content` height goes from `0` to `auto`, 0.3s `ease-out` (`interpolate-size: allow-keywords`).
- The arrow turns 180°, 300ms.

### 3.13 Footer

The panel arrives first, then with `.reveal-step`: logo and contacts (0), four columns (1–4), store buttons (5), bottom row (6).

## 4. Other pages

Times are in seconds. `useCycle` runs only while the element is on screen. Where no easing is given, see the code.

### 4.1 About (`about/about.module.css`)

| Where | What happens | Technique and timing |
|---|---|---|
| Statistics | Digits roll into place | CSS `translate`, 1.3–2.2, delay 0.1, `cubic-bezier(.16,1,.3,1)`, once |
| Our achievements | Six cards in a centred fan that never change place; the clicked card (or the arrows) grows around its own centre, gains colour and its text, and the previous one shrinks back. No autoplay | `milestone-fan`: React state + `width`, `height`, `opacity` transitions 0.7s, `cubic-bezier(.65,0,.15,1)`; below 1024px the fan scrolls sideways |
| Partners | Cards flip in turn | `rotateY`, loop of 15.2, flip 0.8, each card 1 later |
| Services | One row open at a time; the screens slide into a stack on close and fan out of it on open, title and text move into place | React state + `grid-template-rows` 0fr→1fr, 0.55 |
| Payment diagram | One payment told in steps: line to the customer, line and cursor to one method, the method lifts and the others dim, line to the last step, fade. Each round picks another method | `payment-flow`: `useCycle`, 5 phases of 1.4 s; CSS transitions on `stroke-dashoffset`, `translate`, `opacity` |
| Map | Active countries and names appear, then sway slightly | `InView` + `.enter`; sway 6 |

### 4.2 Pricing and Resources

| Where | What happens | Technique and timing |
|---|---|---|
| Hero light rays (also Contact) | Opacity between 1 and 0.6 | 9, `ease-in-out`, infinite |
| Hero 3D image (also Contact) | Rises 32px | 1.2, `cubic-bezier(.16,1,.3,1)`, once |
| Resources, 13 icons | Stand still; on card hover (or keyboard focus) the layers replay the Figma keyframes once, up to 1.8 s. On touch screens once, on arrival | Inline SVG + CSS, `resources/icon-card.tsx` sets `data-playing` |
| Resources card row, hover | The card turns over to its coloured side, where the icon plays | `rotateY` transition 0.7s, `merchant-resources.module.css` |
| Resources card row | Mouse dragging | Pointer Events, `resources/use-drag-scroll.ts` |

### 4.3 Contact and Privacy

| Where | What happens | Technique and timing |
|---|---|---|
| Privacy hero | Waves | `LiveWaves` |
| Card: sales | Question, typing dots, answer | `useCycle`, 5 steps of 1.5 s; dots 1 s |
| Card: support | A light travels around the 24-hour dial (the ticks are a CSS mask) | `sweep`, 12 s, `linear`, infinite |
| Card: visit | The pin floats 6px above the office; its shadow shrinks with it | `pin` and `shadow`, 4 s, `ease-in-out` |
| Card: call | The call clock runs, the voice bars move | `useCycle`, 1 s; `voice` 1.7 s, bars out of step |
| Cards, hover | A soft light rises from the lower edge, the arrow button turns white | `opacity` 0.5, colours 0.3 |
| Form errors | Come in from 4px above | 0.3, `ease-out` |
| Privacy table of contents | Colour of the active item, smooth scroll | 0.3 |

### Log in and Sign up (`auth/auth.module.css`)

| Where | What happens | Technique and timing |
|---|---|---|
| Dark panel | A new payment arrives on top of the stack; the others move down and fade | `useCycle`, 5 steps of 2.6 s; CSS transitions on `transform` 0.9, `opacity` 0.7 |
| Form, and each sign-up step | Rises 12px and fades in | `rise`, 0.6 |
| Error messages | Rise and fade in | `rise`, 0.3 |
| Password rules | A check mark is drawn when a rule is met | `stroke-dashoffset`, 0.3 |

### 4.4 Oneclick, CityCard, Mobile app (`products/products.module.css`)

| Where | What happens | Technique and timing |
|---|---|---|
| Heroes | Phones rise 140px | 1.6, `cubic-bezier(.16,1,.3,1)`; second phone 0.25 later |
| Heroes | Phone and card float by 10px | 9; CityCard card 11 |
| CityCard hero | The card comes out from behind the phone | 1.6, delay 0.55 |
| Oneclick, CityCard | The statistics row scrolls | 90, `linear`, infinite |
| Mobile app hero | "200+" counts up | `requestAnimationFrame`, 2, delay 0.5 |
| Oneclick, CityCard | Three cards open like a fan | `InView`, 1.2 |
| Oneclick: number binding | Tick, digits, button | loop of 8 |
| Oneclick: OTP | The boxes fill in | `useCycle`, 9 × 0.75 |
| Oneclick: card selection | The cursor visits the cards | `useCycle`, 3 × 2.2 |
| CityCard steps | Ticket tilts; button is pressed; Deactive/Active | 3.6; 8; `useCycle` 2 × 3.2 |
| QR codes | A band of light passes over | 3.2, back and forth |
| Mobile app: balance | Tabs and bars | `useCycle`, every 3.4, transition 0.5 |
| Mobile app: payout | Fields fill in one by one | `useCycle`, 12 × 0.7 |

### 4.5 Solutions pages (`solutions/`)

On desktop they all have `LiveWaves` in the background (`public/solutions/shared/waves.svg`, opacity 0.29).

| Page | What happens | Technique and timing |
|---|---|---|
| Dashboard, Invoices | The cursor visits the cards; the active one grows 1.167× | `useCycle`, step 1.9, transition 0.9 |
| Dashboard | Chart bars rise, then the tooltip appears | CSS, 7 |
| Invoices | Table rows open | CSS, 7 |
| Create an invoice, Bulk invoice | A file is brought in and loads from 0 to 100% | CSS `@property`, 8.4 |
| Create an invoice, Bulk invoice | Messages appear one by one | CSS, 8; background logo 14 |
| Transactions | Details come in from both sides | CSS, 7 |
| Transactions | The refund is confirmed and the success message appears | CSS, 7.5 |
| QR Payments | Form fields fill in | `useCycle`, 6 × 1.1 |
| Payout | The form fills in and turns into the success window | `useCycle`, 9 × 0.95 |
| Payout | Bank and card selection | `useCycle`, 7 × 1.2 |
| Wallet | The cursor visits the merchants | `useCycle`, 4 × 2 |
| Delivery PayLink | The cursor clicks the pin; the courier follows the route | CSS, 6; 9 |
| Terminal Payments | Messages arrive; the terminal assembles key by key and ends with a check mark | `useCycle`, 5 × 1.3; 7 × 1 |

## 5. Reduced motion

With `prefers-reduced-motion: reduce`:

- Infinite CSS animations, waves, the chat, demo screens and scroll entrances don't run. Content is shown in its final state.
- The hero video doesn't play.
- Short hover and state transitions (header background, arrows, carousel dots) and the carousel's smooth scrolling remain.

## 6. Browser support

These are newer CSS features. Check them on caniuse.com for your target browsers.

| Feature | Where | Without support |
|---|---|---|
| `::details-content`, `interpolate-size` | FAQ | The FAQ works but opens without animation |
| `linear()` easing | Support chat | Messages appear without a transition |
| `@starting-style` | Solutions menu | The menu opens without animation |
| Unitless ratio with `tan(atan2())`, `cqw` | About, International cards | The diagram and map don't scale with the card |
| `corner-shape` (`smooth-*`) | Card corners | Ordinary rounded corners |

**Tested:** Chrome on desktop. About 120 fps in the homepage sections that were measured, 117 on Resources and 103 on Transactions. The frame rate of the other pages was not measured.

**Not tested:** Safari, Firefox and real phones. The final versions of the water waves and the light beams were not tested separately at mobile size.

## 7. Reusing this on another page or project

1. Copy the `@keyframes`, the classes and the `prefers-reduced-motion` block you need from `globals.css` together.
2. `<ScrollReveal />` must be in each page's own `page.tsx`. It looks for elements only when it mounts, so in `layout.tsx` it would miss the new elements after navigation.
3. When you add an infinite animation, add it to the reduced motion list as well.
4. Don't write a nameless `animation: 5.2s ease-in-out infinite`. At build time the CSS optimizer turned it into `animation: none`. Write `animation-duration` and the rest separately.
5. The `.beam*` classes are matched with `[class*="beam"]` for reduced motion, so don't use the word "beam" in other class names.
