# GRIDS design standards

These standards apply across the GRIDS website, including new pages and redesigns. Explicit user direction takes precedence.

## Card corners

**8px is the standard corner radius for outer cards and panels.** The Websites & Growth cards containing the Cobalt Louvre backgrounds are the visual reference.

The source of truth is `--site-card-radius: 8px` in `src/app/globals.css`.

- CSS modules: `border-radius: var(--site-card-radius)`.
- Tailwind: `rounded-[var(--site-card-radius)]`.
- Bottom sheets attached to the viewport edge: `rounded-t-[var(--site-card-radius)]`; leave bottom corners square.
- Use the same radius on desktop, tablet, and mobile. Do not increase it at larger breakpoints.
- Match clipping wrappers, borders, and animated border effects. Children should inherit the radius where they share the same edge.
- Libraries requiring a numeric radius, such as BorderBeam, must use `8` with a comment linking it to the token.

Applied examples: homepage Websites & Growth outer cards, Featured Work media and information cards, FAQ title card, archive gallery cards, archive disclosure card, and archive project sheet.

This is a card standard, not a universal radius reset. Preserve intentionally pill-shaped buttons and navigation, circular avatars, compact iOS-style notification banners (20px corners), device mockups, and the distinct UI inside fictional product previews. Small nested controls and thumbnails can retain their own proportionate geometry.

When adding or editing an outer card or panel on any route, use this token rather than choosing another literal radius or a generic `rounded-xl` / `rounded-2xl` utility. Verify the rendered corners and clipping at desktop and mobile sizes.

## Homepage section typography

Use `src/components/home-typography.module.css` for main section headings. The
Offerings heading is the reference: responsive 28–44px (`clamp(1.75rem, 3vw,
2.75rem)`), weight 600, line-height 1.34 and tracking -.04em. Secondary lines use
weight 550, color #707c85 and a .2em gap above. Supporting copy uses 16–18px,
weight 500 and line-height 1.75.

Offerings, all Approach tabs, Featured Work and FAQ share this treatment. The
blog introduction shares the size, line-height and tracking while retaining its
white, weight-700 text over the dark artwork. Preserve the hero and scroll-filled
intro's display scale, and keep card/product headings on their smaller scales.
Section alignments, content widths and spacing remain local; do not add global h2
rules or change other routes to match this homepage system.

## Action icons

Forward-action buttons and CTAs use Lucide `ChevronRight` with `strokeWidth={3.5}`.
Keep existing icon sizes, button geometry and interaction timing when applying it.

## Content containers

Use `Container` from `src/components/container.tsx` for page sections. It creates an outer `.site-gutter` wrapper and an inner `.site-container` wrapper. The **content cap excludes horizontal padding**: it is 1200px on ordinary screens and grows fluidly to 1440px on wide displays (`clamp(1200px, calc(100vw - 160px), 1440px)`).

| Viewport | Minimum gutter on each side | Section gap | Heading-to-content gap |
| --- | --- | --- | --- |
| Below 640px | 24px | 64px | 32px |
| 640–1023px | 32px | 80px | 40px |
| 1024–1439px | 32px | 96px | 48px |
| 1440px and above | 40px | 120px | 56px |

Source of truth: `--site-content-width`, `--site-gutter`, `--site-section-space`, and `--site-heading-space` in `src/app/globals.css`. Content stops growing at its responsive cap and is centered in the available viewport. Browser scrollbar space is excluded.

- Pass section positioning and vertical spacing through `className`; pass grids, flex layouts, and content styling through `innerClassName`.
- Use one gutter owner per section. Do not nest Containers or add horizontal padding to a Container's inner wrapper. Card interior padding is independent and remains appropriate.
- Standard sections, cards, and grids use the default size. `size="headline"` caps at 960px, `size="reading"` at 720px, and `size="showcase"` at 1440px. Use wider showcases only for an intentional visual composition.
- Full-bleed backgrounds, hero cubes, archive halo painting, and other decorative layers belong outside the content wrapper. Floating navigation keeps its compact island width but respects the shared minimum gutter.
- Product mockups retain their own internal layouts; their surrounding website sections use Container. The standalone `/dev/coin-preview` scene remains a full-viewport development canvas.
- CSS-only equivalents are `.site-gutter > .site-container`. Do not combine both classes on one element, because that subtracts gutters from the content cap.

## Section spacing

The incoming section owns the gap above it: use `.site-section` or `padding-block: var(--site-section-space) 0`. Do not also add bottom padding to the preceding standard section. Use `--site-heading-space` between section headings and content.

Homepage aliases in `home-spacing.module.css` build on these global tokens. The incoming gaps for Approach, Featured Work, and FAQ are twice the base section gap (128 / 160 / 192 / 240px across the four breakpoints). Offerings keeps the base gap at the top of the sheet. Heading-to-content spacing stays on the base heading scale. The intro retains its original centered, viewport-height stage and text-to-signature timing. After completion, the following sections form one continuous sheet that scrolls over it. This sheet has a subtle upper edge and 24px top corners as an intentional full-width surface exception; its inner cards still use 8px corners. Reduced motion uses normal document flow.

Keep intentional hero heights, navigation clearance, scroll-animation tracks, and the footer's viewport-based composition. These are layout behaviors, not extra section margins. Internal card spacing and typography remain local. When the FAQ heading stacks above its description, both align left.

## Spacing within sections

Home and Pricing share these internal spacing tokens. Keep them separate from the existing section-spacing contract above.

- `--site-heading-space`: heading to primary content (existing responsive 32–56px scale).
- `--site-heading-column-gap`: space between a heading and its adjacent description (1.5–3rem).
- `--site-card-gap`: sibling cards and carousel slides (1.5rem).
- `--site-stack-gap`: separate content groups, such as service tabs to their panel or pricing cards to scope notes (2–3rem).
- `--site-card-padding`: standard card interiors (1.25–2rem).
- `--site-copy-gap`: heading/body/action groups inside cards (1.5rem).
- `--site-detail-gap`: closely related details and list items (.75rem).

Use `rem`-based tokens for structural content spacing. `em` remains appropriate for text-relative inline logos and optical offsets. Preserve compact control geometry, accordion label alignment, product demo internals, hero clearance, and scroll-animation tracks; they do not need the same spacing as standalone cards. Do not increase section gaps to compensate for cramped card interiors.

## Reading the current homepage

Use the homepage as the visual reference when a route redesign is requested. The patterns below describe the current implementation. The Archive and Pricing guidance that follows maps those patterns to different content and tasks.

### Hierarchy and bilingual type

| Role | Homepage treatment | Where to inspect |
| --- | --- | --- |
| Page introduction | A centered, two-line headline above two actions. The ribbon has its own full-width stage behind them. The description sits below the stage in a reading container, with a 35rem text measure. | `hero-content.tsx` and `hero-content.module.css` |
| Korean display | SUIT Medium, 500, 40–72px on desktop and 32–48px below 768px. Leading 1.14, tracking −.035em. Keep Korean words together. | Korean local font and `:lang(ko)` in the hero |
| English display | Inherited sans, 500, 32–64px on desktop and 28–44px below 768px. Leading 1.08, tracking −.045em. Give longer English actions room to wrap as a group. | `:lang(en)` and the mobile hero rules |
| Section title and description | Use the shared section scale above. The first line is ink (#20211f), the continuation is softer (#707c85), and supporting copy is #53616c with −.015em tracking. Balance short headings. Use the higher-contrast text override where requested. | `home-typography.module.css` |
| Card title and explanation | Offering titles are 22–28px, 500, leading 1.25, tracking −.035em. Their paragraphs are 16px, leading 1.7, tracking −.02em. Keep price qualifiers, credits and descriptive copy subordinate to the item they explain. | `home-offerings.module.css` |
| Controls | The consultation action uses a 12px, weight-500 label with −.01em tracking. Demo tabs use 11px, weight 500, leading 1.4 and −.02em tracking. These are compact control scales, not paragraph sizes. | `consultation-link.module.css`, `website-preview.module.css` |

Component filenames in this section are relative to `src/components/`. Keep semantic heading order independent of text size. Test Korean word boundaries and English line length separately with the actual translations in `messages/`.

### Color, material and action hierarchy

- **Brand artwork.** Use the existing blue (#277db8), sky (#8bcff0) and ice (#d8efff) tokens for GRIDS-owned illustration, lighting and focus accents. The pale hero field carries the blue glass ribbon. The blog horizon uses blue light against a dark field. These give a section a distinct identity without requiring blue text on every surface. Keep client photography, project artwork, logos and product UI in their own palettes.
- **Reading and selection surfaces.** The Websites & Applications shelf is opaque white. The selected tab is black with white text. Inactive tabs have dark text and a subtle neutral hover. Web App, CRM, Automation and Chatbot each have a white preview background. The product interface inside each panel keeps its own colors. The panel frame and the shelf are separate elements in `website-preview.module.css`.
- **Glass.** Reserve optical effects for layers that benefit from depth, such as the floating navigation and a frame over artwork. The shared offering glass surface has a tinted fill, edge highlights and blur, plus solid fallbacks in `offering-glass.module.css`. Keep labels on a clearly legible plane. Put a service selector on the solid shelf even when its surrounding card uses glass.
- **Actions.** Reuse `ConsultationLink` for a destination and `ConsultationAction` for a button. The default primary is near-black (#101112), with a light label, 44px minimum height, 8px corners and a 32px contrasting arrow tile. The default icon is a 16px chevron with a 3.5 stroke. The dark blog card inverts this treatment. The hero Portfolio link is a secondary action with open corner marks and its own infinity icon. Preserve that deliberate distinction. An icon that opens, closes or expands content should communicate its actual behavior.

### Alignment, space and movement

Use the large section gaps in the table above for distinct chapters. Keep the closer card and detail spacing for items people compare. Offerings uses two equal columns and collapses to one below 1024px. FAQ aligns its heading and content on corresponding 1.6:1 tracks, then stacks them below 1024px. Use `minmax(0, 1fr)` for flexible tracks so long labels can wrap. Edge-to-edge artwork and capped text can share a viewport without sharing a width constraint.

The hero's canvas fills its full-bleed stage. Moving text into the canvas sizing flow changes its aspect ratio and apparent scale. The statement has a 100svh stage within an enhanced 150svh track (145svh on mobile), followed by the continuous content sheet. This is a homepage composition. A service selector needs only a short state transition. The website preview fades its incoming panel over 180ms and disables the reveal under reduced motion. Keep keyboard selection and focus available while panels change.

**Rendered reference.** At 1920px viewport width, the Korean hero heading measured 72px, the Featured Work heading 44px, its content 1440px wide and its incoming gap 240px. At 390px those values were 32px, 28px, 327px and 128px. The tab shelf computed to opaque white at both widths. The 327px measure includes the effect of this browser's reserved scrollbar space. Use computed bounds and the shared tokens when comparing another browser.

## Applying the reference to Archive and Pricing

The following are implementation recommendations for a future route change. Start with the existing route components and preserve their content, locale-aware destinations, analytics and interaction state.

| Route and task | Apply the homepage pattern | Avoid |
| --- | --- | --- |
| Archive — browse projects | Start at `src/components/archive/archive-wrapper.tsx` and `archive-grid.tsx`. Align the introduction and gallery to the same content edges. Give the project image the largest area, then the project name, then credits or category. Keep a deliberate gap above the gallery and use card-gap spacing between related projects. | Stretching the gallery to the width of background artwork, tinting client images blue, or applying the display-heading scale to every project name. |
| Archive — inspect a project | Keep the gallery card, clipping layer and project sheet on the existing 8px geometry. Give the sheet a clear title, readable details and an identifiable close control. Restore keyboard focus to the originating card after dismissal. | Applying glass to the whole reading surface or making users finish an animation before they can close the sheet. |
| Pricing — choose a service | Start at `src/components/pricing/pricing-content.tsx`, `pricing-header.tsx` and `pricing-service-explorer.tsx`. Keep the header and explorer aligned to the existing Container. Where controls select one service, use the white shelf and black selected state. Keep selection distinct from the consultation CTA. | Giving every service its own accent gradient, styling all options as primary actions, or nesting another gutter inside the explorer. |
| Pricing — understand an offer | Group the service name, amount, billing unit and scope together. Align equivalent fields across cards. Use quieter supporting type for scope notes and a shared consultation action for the next step. On mobile, keep the unit and qualifications with their price. Retain the existing pricing data and service-specific examples. | Separating the amount from its unit with a section-sized gap, hiding essential qualifications in hover states, or recoloring a product demo to signal a selected service. |

### Acceptance checks for a future implementation

1. Compare a normal reload at 390px, 1440px and 1920px with the homepage. Measure an actual content container and section gap. Verify document scroll width fits the viewport and horizontally scrollable controls stay inside their parent.
2. Check one complete task per route with pointer and keyboard. Open and dismiss an Archive project and confirm focus returns. On Pricing, change service, read its amount and scope, then follow its localized action. Verify focus remains visible on white and black.
3. Review Korean and English with enlarged text. Look for clipped titles, truncated price units, labels overlapping artwork and controls hidden by navigation. Inspect card clipping at both narrow and wide sizes.
4. Check reduced motion, increased contrast and reduced transparency. Verify content and actions remain usable with art or animation disabled. Compare client artwork against its original colors and check selected-state contrast on the solid shelf.
