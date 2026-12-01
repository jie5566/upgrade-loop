---
name: Transparent
colors:
  surface: '#ffffff'
  surface-dim: '#dadada'
  surface-bright: '#ffffff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fbfbfb'
  surface-container: '#f9f9f9'
  surface-container-high: '#eeeeee'
  surface-container-highest: '#e5e5e5'
  on-surface: '#000000'
  on-surface-variant: '#777777'
  inverse-surface: '#111111'
  inverse-on-surface: '#eeeeee'
  outline: '#000000'
  outline-variant: '#cccccc'
  surface-tint: '#000000'
  primary: '#000000'
  on-primary: '#eeeeee'
  primary-container: '#111111'
  on-primary-container: '#ffffff'
  inverse-primary: '#ffffff'
  secondary: '#242424'
  on-secondary: '#ffffff'
  secondary-container: '#f9f9f9'
  on-secondary-container: '#000000'
  tertiary: '#777777'
  on-tertiary: '#ffffff'
  tertiary-container: '#eeeeee'
  on-tertiary-container: '#111111'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#eeeeee'
  primary-fixed-dim: '#dadada'
  on-primary-fixed: '#000000'
  on-primary-fixed-variant: '#242424'
  secondary-fixed: '#f9f9f9'
  secondary-fixed-dim: '#dedede'
  on-secondary-fixed: '#000000'
  on-secondary-fixed-variant: '#777777'
  tertiary-fixed: '#eeeeee'
  tertiary-fixed-dim: '#cccccc'
  on-tertiary-fixed: '#111111'
  on-tertiary-fixed-variant: '#777777'
  background: '#ffffff'
  on-background: '#000000'
  surface-variant: '#f9f9f9'
typography:
  display-lg:
    fontFamily: Grtsk Tera
    fontSize: 40px
    fontWeight: '400'
    lineHeight: 40px
    letterSpacing: '0'
  headline-lg:
    fontFamily: Grtsk Tera
    fontSize: 34px
    fontWeight: '400'
    lineHeight: 34px
    letterSpacing: '0'
  headline-md:
    fontFamily: Grtsk Tera
    fontSize: 21px
    fontWeight: '400'
    lineHeight: 21px
    letterSpacing: '0'
  title-sm:
    fontFamily: Grtsk Tera
    fontSize: 17px
    fontWeight: '400'
    lineHeight: 17px
    letterSpacing: '0'
  cta-label:
    fontFamily: Grtsk Tera
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 25.5px
    letterSpacing: '0'
  nav-base:
    fontFamily: Grtsk Exa
    fontSize: 18px
    fontWeight: '300'
    lineHeight: 23.4px
    letterSpacing: '0'
  body-base:
    fontFamily: Grtsk Exa
    fontSize: 15px
    fontWeight: '300'
    lineHeight: 25.5px
    letterSpacing: '0'
  caption-sm:
    fontFamily: Grtsk Exa
    fontSize: 13px
    fontWeight: '300'
    lineHeight: 13px
    letterSpacing: '0'
rounded:
  none: 0px
  sm: 0px
  DEFAULT: 0px
  md: 0px
  lg: 0px
  xl: 0px
  full: 9999px
spacing:
  unit: 15px
  xs: 5px
  sm: 7.5px
  md: 15px
  lg: 22.5px
  xl: 30px
  2xl: 56px
  gutter: 15px
  margin-mobile: 15px
  margin-desktop: 35px
---

# Design System: Transparent
**Project ID:** `9059860485795982093` (`upgrade-loop`)
**Design System Asset:** `assets/4671168636993414257`

> **Extraction source:** Live rendered pages at `https://transpa.rent/` (Home, All Products catalog `/en/all-products`, and Product Detail `/en/transparent-speaker-white`) plus Transparent's served stylesheet (`style.min.php.css`). Dimensions not directly observed in live rendering are explicitly marked as unknown.

## 1. Visual Theme & Atmosphere

Transparent's visual identity is an exercise in **Scandinavian industrial minimalism and architectural honesty**, mirroring the physical hardware it sells—tempered glass, unibody aluminum, and modular acoustic components designed to stay repairable and timeless. The interface behaves like a sunlit Stockholm design gallery: vast expanses of stark pure white (`#ffffff`) and hushed studio-plaster off-white (`#f9f9f9`) recede completely so that sculptural product photography, tactile hardware close-ups, and exploded modular diagrams hold full visual authority.

Rather than relying on decorative color, drop shadows, or soft rounded corners, the system derives its unmistakable personality from **structural tension and geometric precision**. Every surface is flat and razor-sharp (`0px` border-radius), elevation is communicated solely through subtle tonal stepping (`#ffffff` canvas against `#f9f9f9` product plinths and `#000000` solid action blocks), and typography plays an expressive architectural duet between an **ultra-wide extended grotesque (`Grtsk Tera`)** for headlines and CTAs and a **tall, condensed grotesque (`Grtsk Exa`)** for navigation, technical prose, and metadata. Subtle four-corner micro-dot registration marks on interactive media controls and spec accordions echo precision engineering blueprints and hardware screw mounts.

**Brand Assets Observed:**
- **Favicon / App Mark:** `https://transpa.rent/site/assets/img/favicon-512x512.png`
- **Wordmark:** Centered uppercase `TRANSPARENT` logotype in the fixed header
- **OG / Hero Imagery:** `https://transpa.rent/site/assets/cms/images/cache/TTT-W-Header-Mobile-v03_w1200.jpg`

---

## 2. Color Palette & Roles

Transparent operates on a **strictly achromatic monochrome system** (pure white, plaster gray, graphite, carbon, and pure black). Color enters the experience almost exclusively through product photography and hardware finish swatches, never through interface chrome.

### Primary Foundation
- **Gallery Pure White (`#ffffff`)** — Primary page canvas (`body`), scrolled fixed header surface, modal dialogs, category dropdown fill, and inverted light CTA fill (`.btn-white`).
- **Acoustic Studio Plaster (`#f9f9f9`)** — Primary surface container for product gallery tiles (`.grid-item`), collection banner headers, and the global site footer (`.footer`). Subtle micro-variants (`#fbfbfb`, `#f8f8f8`, `#f5f5f5`) are used for restrained surface hover shifts (`.icon-link:hover`, `.btn-white:hover`).
- **Brushed Aluminum Mist (`#eeeeee`)** — Softened light foreground text inside solid black CTAs (`color: #eeeeee`), hover fill on inverted light buttons, and elevated neutral container tint.
- **Matte Anodized Silver (`#dadada`)** — Secondary chrome tint and subtle structural contrast (near-neutral divider tones `#dedede` and `#cccccc` serve as hairline outlines and inactive pagination dots).

### Accent & Interactive
- **Pure Architectural Black (`#000000`)** — Primary CTA button fill (`.cta-button`, `Add to Cart`, `Explore`, `Send`), primary link text, 1px hairline borders on form controls and active underlines, star ratings, and active slide indicators.
- **Deep Matte Carbon (`#111111`)** — Hover state fill on solid black primary CTA buttons (`.cta-button:hover`), where foreground text sharpens from `#eeeeee` to `#ffffff`. Also serves as text color on inverted white buttons.
- **Signal Vermilion (`#ff0000`)** — **Product-swatch only.** Reserved exclusively for red hardware finish selectors (`.color-dot-ff0000`) and product photography (e.g., red turntable slip mat); not used for UI buttons, links, or chrome.

### Typography & Text Hierarchy
- **Pure Architectural Black (`#000000`)** — Primary text across all headings, navigation items, product names, prices, body copy, and ratings.
- **Anodized Charcoal (`#242424`)** — Active user-entered text inside form inputs (e.g., newsletter email field).
- **Graphite Muted (`#777777`)** — Secondary/tertiary text, dropdown item hover tint (`.navbar ul.dropdown-menu li a:hover`), form placeholders, and muted copyright/meta copy (also rendered via `opacity: 0.5` on `#000000`, visually matching `#777777`–`#888888`).

### Functional States
- **Moss Olive Indicator (`#7cad19`)** — Observed once in Transparent's custom stylesheet (`style.min.php.css`), suited for restrained availability/sustainability accents.
- **Error / Warning / Info States** — **Unobserved on live rendered pages.** Transparent's custom stylesheet does not define custom rendered error/warning banners on the inspected storefront pages (only unstyled Bootstrap 3 fallback alerts exist in the base vendor CSS). When designing new product workflows (checkout validation, firmware updates, hardware diagnostics), keep functional feedback strictly restrained and high-contrast—using `#000000` hairline framing with minimal semantic indicators rather than saturated banners.

---

## 3. Typography Rules

Transparent's typographic system is defined by a **dual-width contrast within a single custom grotesque superfamily (`Grtsk`)**, served locally as `.woff2` / `.ttf`:

- **Display & Action Voice — `Grtsk Tera`:** An aggressively wide, horizontally extended geometric sans-serif with crisp terminals and open apertures. Its broad proportions mirror the wide rectangular chassis of the Transparent Speaker and give headings and CTAs an unmistakable industrial-editorial poise.
- **Editorial & Technical Voice — `Grtsk Exa`:** A narrow, condensed grotesque sans-serif that pairs taut horizontal economy with tall vertical rhythm. Used for navigation, descriptions, pricing, and metadata so dense technical details remain airy and scannable without competing with `Grtsk Tera`.

### Hierarchy & Weights

| Role | Font Family | Size | Weight | Line Height | Case / Usage |
|:---|:---|:---|:---|:---|:---|
| **Display / Page Title (`H1`)** | `Grtsk Tera` | `40px` | `400` (Regular; styled `200`) | `1.0` (`40px`) | Sentence case; collection headers ("All products") |
| **Section Headline (`H2`)** | `Grtsk Tera` | `34px` | `400` (styled `200`) | `1.0` (`34px`) | Sentence case; editorial bands ("The Transparent sound") |
| **Feature & Product Title (`H3` / PDP `H1`)** | `Grtsk Tera` | `21px` | `400`–`500` | `1.0` (`21px`) | Sentence case; feature blocks ("Modular Sound System") & PDP titles |
| **Product Detail Price (`H3-small`)** | `Grtsk Tera` | `17px` | `400` (styled `200`) | `1.0` (`17px`) | Tabular-feeling spacious numerals ("12 000 kr") |
| **Primary CTA & Accordion Header** | `Grtsk Tera` | `16px` | `400` | `1.6`–`2.2` (`25.5px`–`35px`) | Sentence case for buttons ("Add to Cart", "Explore"); **UPPERCASE** for technical accordions ("CONNECTIVITY") |
| **Primary Navigation** | `Grtsk Exa` | `18px` | `300` (Regular face) | `1.3` (`23.4px`) | Sentence case; top bar links ("Shop", "Modular System") |
| **Body Copy & Utility Controls** | `Grtsk Exa` | `15px` | `300` | `1.7` (`25.5px`) | Editorial paragraphs, breadcrumbs, dropdown selects, "Ship to: Sweden" |
| **Card Metadata & Legal** | `Grtsk Exa` | `13px` | `300` | `1.0` (`13px`) | Product card names, card prices, copyright line |

*(Note: Both `Grtsk Tera` and `Grtsk Exa` ship as single Regular weight font files, so hierarchy relies on dramatic width contrast and size steps rather than bold weight jumps. Exception: third-party review titles render with synthetic `700` bold.)*

### Spacing Principles
- **Tight display leading (`1.0`), generous body leading (`1.7`):** Headings set in `Grtsk Tera` sit at an exact `100%` line-height (`40px/40px`, `34px/34px`, `21px/21px`) so extended letterforms read as solid architectural bars; body copy in condensed `Grtsk Exa` opens up to `1.7` (`15px/25.5px`) to preserve calm legibility.
- **Unmodified tracking (`letter-spacing: normal`):** Neither typeface uses artificial tracking adjustments; horizontal rhythm comes naturally from the contrast between the extended `Tera` and condensed `Exa` widths.
- **Bottom rhythm in ems:** Section headings use proportional bottom spacing (`0.75em` on `H2`, `1em` on `H3`).

---

## 4. Component Stylings

### Buttons
Transparent uses **two distinct architectural button systems**—both strictly `0px` sharp geometry with zero drop shadows and sentence-case labels:

1. **Signature Dot-Matrix Interactive Button (`.grid-interactive.btn.grid-spin-25`) — Card & Secondary Navigation CTA (e.g., Product Card `Explore`):**
   - **Shape & Border:** Transparent background (`background: none`), **zero solid border** (`border: 0`), `160px × 40px` (`height: 40px`, `line-height: 24px`–`28px`), framed by **10 precision `2px × 2px` solid `#000000` circular dots** (`border-radius: 50%`) positioned along the top and bottom perimeter edges:
     - **Top edge (5 dots):** `top: 0` at `left: 0%`, `25%`, `50%`, `75%`, `right: 0` (`100%`)
     - **Bottom edge (5 dots):** `bottom: 0` at `left: 0%`, `25%`, `50%`, `75%`, `right: 0` (`100%`)
   - **Typography & Color:** Pure Architectural Black (`#000000`) sentence-case label (`Grtsk Exa` / `15px`), centered inside the dot-rail perimeter.
   - **Hover Motion (`.grid-spin-25`):** Every dot glides **one step clockwise around the rectangle perimeter** (`transition: all 0.2s ease-out` — top dots shift right by `25%`, top-right drops to bottom-right, bottom dots shift left by `25%`, bottom-left rises to top-left).
   - **4-Corner Dot Variant (`.grid-interactive.grid-spin`):** Used for square `32px × 32px` media controls (Pause/Mute) and full-width collapsible technical accordion headers—4 corner `2px × 2px` dots that expand outward by `2px` (`top/left/right/bottom: -2px`, `0.1s linear`) or rotate corners (`0.2s ease-out`) on hover.

2. **Monolithic Solid CTA (`.cta-button`, `.btn-black`) — Primary Purchase & Form Submit (`Add to Cart`, Editorial `Explore`, `Send`):**
   - **Shape:** Razor-sharp rectangle, `border-radius: 0px`, `border: 0px`.
   - **Colors:** Solid Pure Architectural Black (`#000000`) fill with Brushed Aluminum Mist (`#eeeeee`) sentence-case label in `Grtsk Tera` (`16px`).
   - **Sizing:** Generous monolithic block proportions—height `44px`–`59px` (e.g., `Add to Cart` at `44.5px`, `Send` at `49px`, editorial `Explore` at `57px`–`59px`), generous horizontal width (`min-width: 110px` to full column width).
   - **Hover & Active:** Shifts subtly to Deep Matte Carbon (`#111111`) with crisp `#ffffff` text (`transition: color 0.1s ease-in`); active press dims to `opacity: 0.8`.

3. **Inverted Light CTA (`.cta-button.btn-white` / dark-media contexts):**
   - Solid `#ffffff` fill with `#111111` text (`0px` radius); hovers to `#eeeeee` / `#f8f8f8` fill with `#000000` text.

- **Disabled / Focus States:** Custom disabled button styles were unobserved on live pages; for new product UIs (`upgrade-loop`), represent disabled states by lowering opacity (`opacity: 0.35`) while keeping the exact `0px` dot-matrix or solid geometry, and use crisp `1px solid #000000` focus outlines with `2px` offset.

### Cards & Product Tiles
- **Shape & Elevation:** Completely flat (`box-shadow: none`, `border: none`, `border-radius: 0px`).
- **Surface:** Acoustic Studio Plaster (`#f9f9f9`) plinths floating on a `#ffffff` canvas, separated by crisp `15px` white channels.
- **Internal Anatomy (observed `460px × 610px` to `470px × 620px` on 3-up desktop):**
  1. **Top Meta Strip (`50px` height):** Top-right aligned rating badge (`4.9 ★★★★★`) in compact black stars and `Grtsk Exa`.
  2. **Square Product Stage (`460px × 460px`):** Centered floating cutout studio photography with natural soft floor shadows embedded in the photography itself—never CSS shadows.
  3. **Bottom Info Bar (`100px` height, `30px` internal padding):** Flex row pairing left-aligned product name (`13px`), price (`13px`), and finish variants on the left with a right-aligned micro-dot framed `Explore` cue.

### Navigation
- **Desktop Header (`120px` fixed height):**
  - **Two-tier centered layout:** Centered uppercase `TRANSPARENT` wordmark stacked above a centered single-row link list (`Shop`, `Journal`, `Sound Room`, `Modular System`, `Support`) in `Grtsk Exa` (`18px`, `margin: 25px 20px 0px`).
  - **Utility Cluster (top-right):** `Ship to: [Country]` selector (`15px`) beside a minimalist 1px-outlined rectangular bag icon displaying the item count (`0`) inside its frame.
  - **Scroll Behavior:** Starts **transparent** over full-bleed hero imagery on landing pages (`body.page-with-transparent-header`), smoothly transitioning to solid `#ffffff` (`transition: background 0.2s`) once scrolled past the header breakpoint.
  - **Hover / Active States:** Utility and section links acquire a crisp `1px solid #000000` bottom hairline; brand logo and cart icon dim to `opacity: 0.7`; dropdown links shift to `#777777`.
- **Mobile Behavior:** Collapses below `1100px` into a minimalist underlined text toggle (`.navbar-toggle`) opening a full-surface mobile menu drawer.

### Inputs & Forms
Transparent uses two starkly architectural input treatments—both strictly `0px` corner radius and zero shadow:
- **Underline Text Input (Newsletter email):** Transparent background, no top/left/right border, single **`1px solid #000000` bottom rule**, `48px` height, `#242424` text, flush next to a solid `#000000` `Send` block button.
- **Boxed Hairline Select (Catalog filter & "Ship to" country picker):** Solid `#ffffff` background, crisp **`1px solid #000000` all-around border**, `0px` radius, `39.5px` height, `7px 11px 5px` padding, `Grtsk Exa` `15px` label, and a minimal black downward triangle indicator.
- **Focus / Error Input States:** Custom focus rings and inline error messages were unobserved on live pages; preserve the monochrome drafting aesthetic by increasing border weight to `2px solid #000000` on focus.

### Domain-Specific Components
- **Technical Spec Accordions (PDP — e.g., `CONNECTIVITY`):** Full-width minimal rows styled in uppercase `Grtsk Tera` (`16px`) paired with a crisp right-aligned `+` toggle and tiny corner registration ticks, echoing specification sheets for hi-fi audio equipment.
- **Inline Pipe-Separated Metadata & Variant Switchers:** On product pages, breadcrumbs (`All products | Transparent Speaker White`), finish selectors (`Black | White | Red` with active item underlined via `1px solid #000000`), and trust propositions (`Free Shipping | Ships in 2-5 Days | 2-Year Warranty`) all use vertical pipe (`|`) delimiters in `Grtsk Exa` (`15px`)—eliminating chips, pills, and icons in favor of typographic discipline.
- **Full-Bleed Ambient Video Banners:** Edge-to-edge 16:9 hardware films with bottom-right **four-dot corner-framed** outline pause and mute icons (`32px × 32px`), keeping overlays nearly invisible over the cinematography.
- **Editorial Modular Exploded-View Splits:** Asymmetric 50/50 bands pairing centered `Grtsk Tera` headline + `Grtsk Exa` mission copy + solid black CTA on pure `#ffffff` against flat-lay exploded hardware photography.

---

## 5. Layout Principles

### Grid & Structure
- **Full-Bleed + 3-Column Gallery Cadence:** Hero photography and ambient video run 100% edge-to-edge (`1440px+`). Content containers span wide editorial widths (`1370px`–`1410px` inside `1440px` viewports with `35px` desktop outer margin and `15px` padding—no narrow boxed max-width cap observed).
- **Product Grid:** 3 equal columns on desktop separated by `15px` gutters (`margin: 0px 7.5px 15px` inside `-7.5px` row offset).
- **PDP Layout:** Balanced 2-column split—generous left stage for floating square product carousel (with thin `< • · · >` pagination below) and clean right column for top-right rating, title, price, narrative copy, pipe-separated finish picker, full-width black `Add to Cart` CTA, and pipe-separated shipping/warranty specs.
- **Footer:** Full-width `#f9f9f9` band arranged in 4 structured columns (Newsletter signup form on left, followed by Policy/Service, Company/Help, and Connect/Rating columns), anchored by payment/shipping marks and a centered 50%-opacity copyright line.

### Whitespace Strategy
- **Base Modular Rhythm:** Built on a **`15px` grid unit** (`7.5px` half-gutter, `15px` standard gutter and vertical band gap, `30px` card internal padding, `56px`+ editorial section breathing room), with fine `5px`–`12px` micro-gaps inside stacked text elements.
- **Gallery Breathing Room:** Large negative space surrounds product cutouts, headlines, and section transitions so every module reads like a museum exhibition wall rather than a crowded e-commerce grid.

### Alignment & Visual Balance
- **Centered Ceremony, Left-Aligned Utility:** Brand identity (header wordmark, top navigation), editorial feature stories ("Modular Sound System", "The Aroma Diffuser"), and product photography are **center-aligned** for monumental balance. Catalog headers ("All products"), PDP purchase panels, technical specs, and footer link lists are **left-aligned** for brisk scannability.
- **Photography-First Weight:** Visual mass is carried by high-contrast architectural studio photography (bright daylight concrete/plaster vs. dramatic dark studio spotlighting), balanced by sparse, razor-sharp monochrome typography.

### Responsive Behavior & Touch
- **Observed Breakpoints (from `style.min.php.css`):**
  - `320px` / `480px` — Compact mobile (single-column product stack)
  - `768px` (`max-width: 767px` / `min-width: 768px`) — Tablet layout shift
  - `992px` — Small desktop grid step
  - `1100px` (`max-width: 1099px` / `min-width: 1100px`) — Primary navigation collapse threshold (desktop nav ↔ mobile drawer)
  - `1200px` / `1300px` / `1380px` / `1400px` — Wide desktop container scaling
- **Touch Targets:** Primary CTAs (`44.5px`–`59px` height) and email inputs (`48px` height) meet comfortable touch ergonomics; desktop utility links and inline variant links are slimmer (`19.5px`–`28.5px`) and should expand to `44px` minimum tap area on mobile/companion app views.

---

## 6. Design System Notes for Stitch Generation

### Language to Use
Describe screens as **Scandinavian industrial minimalism**, **museum-gallery monochrome**, **architectural brutalist-clean**, **flat zero-radius geometry**, and **precision hardware editorial**. Emphasize **stark white space (`#ffffff`)**, **hushed plaster-gray product plinths (`#f9f9f9`)**, **razor-sharp 90-degree corners (`0px` radius)**, **zero drop shadows**, **1px solid black hairline rules**, **pipe-separated (`|`) inline metadata**, and **four-dot corner registration marks** on subtle interactive controls. Explicitly forbid gradients, colored accents, pill badges, rounded cards, and decorative shadows.

### Color References
- **Canvas:** Gallery Pure White (`#ffffff`)
- **Card / Footer Plinths:** Acoustic Studio Plaster (`#f9f9f9`)
- **Primary Actions & Ink:** Pure Architectural Black (`#000000`) with Brushed Aluminum Mist (`#eeeeee`) button text
- **CTA Hover / Inverted Ink:** Deep Matte Carbon (`#111111`)
- **Muted Metadata & Inactive Dots:** Graphite Muted (`#777777`) and Glass Edge Hairline (`#cccccc`)
- **Hardware Accent (imagery/swatches only):** Signal Vermilion (`#ff0000`)

*(Typography note for Stitch: Specify `Grtsk Tera` for wide extended geometric headings/CTAs and `Grtsk Exa` for narrow condensed grotesque body/navigation. If generating in an environment restricted to Google Fonts, substitute an extended geometric display sans such as **Syne** or **Unbounded** for `Grtsk Tera`, and a clean condensed/technical grotesque such as **Archivo Narrow** or **Barlow Condensed** for `Grtsk Exa` to preserve the signature wide-versus-narrow typographic contrast.)*

### Component Prompts
1. **Product Catalog / Hardware Lineup Grid:**
   > "Create a Scandinavian minimalist product catalog screen on a Gallery Pure White (`#ffffff`) canvas with a centered uppercase `TRANSPARENT` header above a clean horizontal nav bar. Display a 3-column grid of flat, zero-radius (`0px`) Acoustic Studio Plaster (`#f9f9f9`) product plinths separated by crisp `15px` white channels and zero drop shadows. Each card has a small top-right black star rating, centered studio cutout photography of glass-and-aluminum audio hardware, and a spacious bottom row (`30px` padding) with narrow condensed grotesque (`Grtsk Exa`) product title and price on the left and a minimal `Explore` label framed by four subtle corner dots on the right."
2. **Product Configuration / Hardware Control View:**
   > "Design a 2-column architectural hardware product screen on pure white (`#ffffff`). Left half: large floating product photography with minimal `< • · · >` carousel indicators below. Right half: wide extended grotesque (`Grtsk Tera`) product title and price, airy narrow grotesque (`Grtsk Exa`, `1.7` line-height) description, pipe-separated variant selector (`Black | White | Red` with `1px` solid black underline on the active choice), a sharp-cornered (`0px`) solid Pure Architectural Black (`#000000`) primary CTA button with `#eeeeee` text, and pipe-separated specs below. Include an uppercase `CONNECTIVITY` expandable accordion below with a minimalist `+` toggle and fine corner registration ticks."
3. **Minimalist Form / Companion Onboarding Modal:**
   > "Create a crisp monochrome modal or onboarding panel on pure white (`#ffffff`) with razor-sharp `0px` corners and zero shadows. Use a wide extended grotesque (`Grtsk Tera`) heading, a `1px solid #000000` boxed hairline dropdown or bottom-border-only underline text input (`48px` height, `#242424` text, `#777777` placeholder), and a monolithic solid black (`#000000`) primary action button (`#eeeeee` text, `0px` radius). Keep all secondary cues strictly black-and-white with hairline dividers and generous gallery whitespace."

### Incremental Iteration
- **Preserve the achromatic discipline:** When iterating on a new product (e.g., companion app, configurator, or modular upgrade platform for Transparent), resist introducing colored status chips or brand accent hues—introduce visual emphasis through typography width contrast (`Grtsk Tera` vs. `Grtsk Exa`), scale, solid black vs. white inversion, and hairline rules.
- **Keep corners strictly `0px`:** Check every generated iteration for accidental `4px`–`12px` rounded cards, pills, or buttons, and flatten them back to sharp `0px` architectural rectangles.
- **Let physical materiality shine:** Use crisp high-key studio imagery (aluminum, clear glass, matte plaster, dark studio spotlights) as the primary emotional layer while keeping UI chrome whisper-quiet.
