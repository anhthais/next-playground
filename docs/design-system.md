# Precision Editorial Design System

Precision Editorial is the visual language for Next.js Playground. It combines
the clarity of technical documentation with the confidence of an editorial
index. The result should feel deliberate, quiet, and engineered—not decorative.

## Principles

1. **Hierarchy before decoration.** Use type scale, spacing, and contrast to
   establish importance before adding visual effects.
2. **One signal per purpose.** The active palette communicates interaction and
   identity. Signal green communicates availability only.
3. **Expose the system.** Grids, route labels, indices, and monospace metadata
   should make the curriculum feel inspectable.
4. **Keep the browser light.** Decorative presentation stays in CSS and Server
   Components. Add client JavaScript only for real interaction or an isolated,
   deferred visual runtime.
5. **Make repetition consistent.** Reuse shared primitives and semantic tokens;
   do not copy long utility strings between routes.

## References

- [Linear](https://linear.app/) for restrained color, strong typography, and
  product-led hierarchy.
- [Vercel Geist](https://vercel.com/geist/introduction) for developer-focused
  typography, precision grids, and high-contrast foundations.
- [Stripe Design](https://docs.stripe.com/stripe-apps/design) for consistent
  component patterns and accessibility constraints.
- [Stripe styling](https://docs.stripe.com/stripe-apps/style) for semantic
  token-driven styling.

These are references, not templates. Avoid recreating another company's exact
layout, branding, or interaction patterns.

## Color and custom themes

| Token            | Value     | Purpose                           |
| ---------------- | --------- | --------------------------------- |
| `canvas`         | `#F7F7F5` | Page background                   |
| `surface`        | `#FFFFFF` | Cards and elevated content        |
| `surface-subtle` | `#F0F1EE` | Quiet grouped regions             |
| `ink`            | `#0B0D0E` | Primary text and dark surfaces    |
| `muted`          | `#555B5F` | Supporting body copy              |
| `faint`          | `#777D81` | Metadata and secondary labels     |
| `line`           | `#DEDFDB` | Default keylines                  |
| `line-strong`    | `#B9BDB8` | Emphasized boundaries             |
| `accent`         | Palette   | Links, focus, and active controls |
| `accent-soft`    | Palette   | Accent-tinted supporting surfaces |
| `signal`         | `#75A900` | Available status only             |

Use semantic Tailwind classes such as `bg-canvas`, `text-muted`, and
`border-line`. Do not introduce arbitrary colors when a semantic token fits.

The site supports independent appearance and palette preferences. Appearance
is `System`, `Light`, or `Dark`; System follows `prefers-color-scheme`.
Preferences are stored only in browser local storage, so routes remain static
and no user preference reaches the server.

| Palette  | Role                           | Accent             |
| -------- | ------------------------------ | ------------------ |
| Indigo   | Precision Editorial default    | Technical blue     |
| Emerald  | Performance and infrastructure | Operational green  |
| Amber    | Delivery and operations        | Warm gold          |
| Violet   | Discovery and learning         | Restrained purple  |
| Cyan     | Rendering and streaming        | Clear teal         |
| Rose     | Mutation and recovery          | Focused pink       |
| Graphite | Neutral engineering            | Desaturated slate  |
| Custom   | User-selected, contrast-safe   | Derived at runtime |

Use semantic tokens exclusively in shared and topic UI. A component must not
depend on a palette name or introduce a hard-coded accent because users may
combine every palette with either light or dark appearance. All body and
control text must retain WCAG AA contrast in each supported combination.

## Typography

- Geist Sans is the display, heading, and body face.
- Geist Mono is reserved for metadata, route names, status, indices, and code.
- Display text uses tight tracking and `0.84–0.92` line height.
- Body text uses `1.5–1.7` line height and should remain between 45 and 70
  characters per line.
- Use sentence case for headings. Uppercase is limited to short monospace labels.

## Layout and surfaces

- The global content width is `1200px`.
- Use a 4px spacing base; common gaps are 12, 16, 20, 24, 32, 40, 64, and 96px.
- Use 12px radius for controls and 20px radius for major surfaces.
- Cards use a 1px `line` keyline and, at most, a quiet one-pixel shadow.
- The 48px precision grid is a hero or index motif, not a default page texture.
- Avoid glass surfaces, large blur effects, and ornamental gradients.

## Shared components

- `PageShell` owns the 1200px container and responsive page gutters.
- `SiteHeader` owns brand identity, active section, and optional topic count.
- `ThemeSwitcher` owns appearance and palette selection. It is a small client
  island; the header and every route remain Server Components.
- `SiteFooter` owns the project statement and current technology summary.
- `SectionLabel` renders short technical context in Geist Mono.
- `StatusBadge` is the only component that uses signal green.
- `TopicHero` standardizes a topic's number, category, display title, summary,
  and technical metadata.
- `PrincipleStrip` turns a topic's three core decisions into a responsive index.
- `LessonSection` owns the section label, heading, supporting explanation, and
  reading rhythm for every teaching unit. The heading is always above its
  description; do not split the teaching introduction into side-by-side columns.
- `InteractiveNotebook` owns the theme-aware workbench surface used by
  route-local runnable labs. The interactive state and request logic remain
  route-local.
- `CodeBlock` owns compact source presentation, tone treatment, bounded
  scrolling, and copying. `CodeExample` composes it with a production note.
- `ProductionPattern` makes a decision, its code, and its trade-off readable as
  one reusable unit.
- `ShipChecklist` closes a topic with production verification tasks.

Topic-specific UI stays colocated with its route. Promote a component into the
shared layer only after a second route needs the same behavior and anatomy.

## Canonical topic anatomy

Every topic follows the same reading sequence so learners can spend their
attention on the system under study rather than rediscovering the page:

1. **Topic hero** — state the category, lesson promise, and relevant platform
   constraints.
2. **Principles** — present three durable decisions before introducing APIs.
3. **Mental model** — explain the browser, server, cache, or runtime boundary
   through a concrete implementation.
4. **Interactive notebook** — let the learner change one meaningful variable
   and observe a deterministic outcome. Keep it local to the route and use
   `InteractiveNotebook` for the surface.
5. **Production patterns** — pair a recommended approach with its decision
   rule or failure mode; use executable code when it clarifies the trade-off.
6. **Ship checklist** — finish with inspectable checks across development,
   deployment, and real-user behavior.

Do not turn this sequence into six decorative sections. Each section needs one
job, an implementation detail, and a production consequence.

## Interaction and motion

- Motion is CSS-first: 160–220ms for controls, 420ms for section reveals, and
  600–800ms for the landing hero sequence.
- Animate only `transform` and `opacity` for routine feedback; CSS View
  Timelines are progressive enhancement for scroll reveals, never a dependency
  for visibility.
- Every interactive element needs a visible `focus-visible` outline using
  `accent`.
- The theme switcher closes with Escape, returns focus to its trigger, and
  announces the selected appearance and palette to assistive technology.
- Hover cannot be the only way information is communicated.
- Honor `prefers-reduced-motion`; global CSS removes nonessential transitions.

## Theme and workbench rules

- Preset palettes are Indigo, Emerald, Amber, Violet, Cyan, Rose, and
  Graphite. Custom accents persist locally and are adjusted separately for
  Light and Dark surfaces before use.
- Components use `accent` and `accent-foreground` together when accent is a
  background. Never hard-code white foreground text on a theme accent.
- Interactive notebooks use `workbench` semantic tokens. They are light in
  Light mode and near-black in Dark mode; do not override them with substring
  CSS selectors or direct white/black utilities. Use `accent` for accent text;
  `accent-soft` is a surface token and must not be used as text color.
- New controls use semantic palette and workbench tokens, not generated
  Tailwind color class names.

### Decorative WebGL

The landing page may use one contained, decorative WebGL scene: the Runtime
Constellation. It is an editorial metaphor for the relationship between browser
primitives, server rendering, caching, and delivery—not a control surface.

- Keep the renderer in a route-local client island and dynamically import it;
  no lesson route may inherit its Three.js bundle.
- Build colors from semantic CSS variables and observe theme changes. Never
  duplicate palette values in scene code as a second design-token system.
- Provide an inline static poster for loading, no-WebGL, JavaScript-disabled,
  and reduced-motion states. The visual is `aria-hidden`; all meaning stays in
  nearby copy.
- Keep the canvas visually focused: avoid permanent labels, tooltips, or
  controls around the object. Pointer parallax, bounded drag, and hover pulses
  are optional atmosphere; they must never be required to understand the page.
- Cap device-pixel ratio, pause offscreen rendering, and avoid shadows,
  post-processing, physics, particles, and forced camera controls.
- Ambient motion is optional enhancement only. Reduced motion renders the
  static poster without parallax or animation.

## Responsive behavior

- **Mobile, below 640px:** single-column reading flow, 20px page gutters,
  metadata wraps, and topic rows stack.
- **Tablet, 640–1023px:** preserve readable line length and use the full content
  width before adding columns.
- **Desktop, 1024px and above:** enable the split hero and structured topic rows.
- Test at 390, 768, 1024, and 1440px. No viewport may produce horizontal
  scrolling or clipped metadata.

## Accessibility

- Body text, muted text, controls, and status treatments must meet WCAG AA
  contrast against their intended backgrounds.
- Use semantic heading order and labelled sections.
- Decorative grids and arrows use `aria-hidden`.
- Interactive controls must remain usable with keyboard navigation.
- Do not encode state with color alone; status always includes readable text.

## Do and don't

**Do:** use whitespace, keylines, concise copy, semantic tokens, restrained
motion, and route-owned components.

**Don't:** add competing accent colors, deep shadows, glassmorphism, animated
backgrounds, stock imagery, decorative client components, or compressed
single-line JSX.

## New-topic checklist

- Register typed title, category, summary, status, and route.
- Reuse the shared shell, header, footer, labels, and status treatment.
- Compose the canonical topic anatomy with `TopicHero`, `PrincipleStrip`,
  `LessonSection`, `InteractiveNotebook`, `ProductionPattern`, and
  `ShipChecklist` before creating a new shared presentation primitive.
- Keep lesson content inside the topic route's private folders.
- Verify responsive layout, focus states, contrast, reduced motion, and static
  rendering.
- Run lint, TypeScript, and production build checks before shipping.
