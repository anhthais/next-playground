# Image & Font Optimization

This lab is designed to be changed. Use browser DevTools, the Network panel,
and Lighthouse while you work. The runnable playground lets you change image
slot intent, preload intent, and font fallback metrics without leaving the
lesson.

## Route

The runnable lesson lives at `/topics/image-font-optimization`. Its route,
components, content, and types are colocated under
`app/topics/image-font-optimization`.

## Lesson map

The route follows the shared topic anatomy: core model, mental model,
interactive notebook, production patterns, then ship checklist. The geometry
strategy notebook exposes the difference between `fill` and intrinsic sizing;
the image and font playground exposes `sizes`, preload intent, and metric drift.
Use the first to choose a layout contract and the second to observe how that
contract changes browser behavior.

## The mental model

Performance is mostly a scheduling and byte-delivery problem. The browser
discovers HTML, requests CSS and fonts, calculates layout, discovers images,
decodes them, and paints. Next.js helps by making intent explicit:

- `next/image` creates a responsive `srcset`, negotiates modern formats, and
  reserves layout space.
- `sizes` prevents the browser from downloading a desktop-sized candidate for
  a mobile image slot.
- `preload` is reserved for the image likely to become LCP, not every image
  above the fold.
- `fill` means the parent owns geometry. The parent needs positioning and a
  stable height or aspect ratio.
- `placeholder="blur"` improves perceived loading but does not reduce final
  image bytes.
- Remote hosts must be constrained with narrow `remotePatterns` rules.

## Fonts are layout dependencies

`next/font` self-hosts font files and removes a third-party DNS and TLS hop.
Subsets reduce transfer size. Variable fonts reduce family-specific requests
when the design needs a range of weights. CSS variables defined in the root
layout give every route the same font contract.

Fallback metric differences can move content after the web font arrives. Use
`adjustFontFallback` and a deliberate fallback stack when text reflow affects
CLS.

## Read the implementation

The hero image in `image-showcase.tsx` is intentionally a realistic LCP case:
it has a stable aspect ratio, explicit `sizes`, a narrow remote pattern, and a
single preload decision. `optimization-playground.tsx` turns those decisions
into controls so you can compare the browser contract instead of memorizing
props.

The font panel is a controlled approximation of the fallback phase. It does
not pretend that a CSS toggle reproduces network timing; use it to see how
metrics change line wrapping, then use the Network panel and Performance panel
to measure the real font request in a production build.

## Exercises

1. Remove `sizes` from the hero image and compare the selected candidate at a
   mobile viewport.
2. Remove `preload` and observe when the hero request is discovered.
3. Replace `fill` with `width` and `height`, then compare the layout behavior.
4. Add another font weight and inspect the generated font requests.
5. Run `pnpm build` and `pnpm start`, then test with mobile throttling.
6. In the runnable playground, switch from responsive to fixed image sizing and
   compare the candidate URL and rendered slot.
7. Switch the font fallback and note which line wraps or block heights change.

## Ship checklist

- Give content images meaningful alternative text; use empty alt text for
  decorative images.
- Prioritize one LCP candidate and keep its geometry stable.
- Ensure `sizes` reflects the actual CSS layout.
- Leave below-fold images lazy and serve appropriate source dimensions.
- Scope remote image patterns to known protocols, hosts, and paths.
- Subset fonts deliberately and test fallback reflow.
- Verify a production build and monitor real-user Core Web Vitals.
- Recheck preload and fallback choices after changing the actual layout.
