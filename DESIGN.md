# DESIGN.md — FileFixer 4.0 ("Workshop Bench")

## 1. Discovery & Strategic Context

- **Product**: FileFixer — 100% browser-based local file utility workstation
- **Artifact Classification**: Hybrid Operate + Persuade workbench (landing workbench entry + 20 dedicated on-device image, PDF, batch, workflow, inspection, and privacy utilities)
- **Positioning**: Utilitarian Technical Workstation ("The Precision File Workshop") — engineered like high-caliber desktop instrumentation rather than a marketing SaaS template
- **Target Audience**: Students, working professionals, designers, developers, office staff, and privacy-conscious users needing immediate file operations without software installation or server uploads
- **Primary User Outcome**: Arrive, drop or choose local files, configure exact parameters cleanly, execute entirely in browser RAM/Workers/Canvas/Wasm, verify byte/dimension output, and download safely
- **Brand Adjectives & Visual Translations**:
  - **Precise** -> Hairline `1px` surface dividers, `tabular-nums` alignment on every byte/pixel count, controlled `6px–12px` corners, exact numerical controls alongside quick presets
  - **Private** -> Quiet, constant hardware-style `On-Device` status indicator (no decorative pulsing dots), transparent RAM/IndexedDB boundary copy
  - **Refined** -> Warm obsidian graphite elevation ramp (`#0A0A0A` to `#242424`) in Dark mode and archival limestone (`#F7F5F0` to `#FFFFFF`) in Light mode with selective Amber signal (`#F59E0B`)
  - **Technical** -> Genuine `IBM Plex Mono` telemetry tags (`KB/MB`, dimensions, MIME types, range specs), calibration slider rails, structured file trays
  - **Effortless** -> Side-by-side split workbench hero putting the intake dropzone above the fold next to the primary headline; zero-reupload Workspace session continuity
- **Aesthetic Essence**: **Precision. Privacy. Craft.**
- **Themes & Density**: Independent Light & Dark themes (Dark default for focused studio work; calibrated Warm Alabaster Light theme); Balanced air on homepage/directory, Purposeful density inside tool workbenches and studios

---

## 2. Aesthetic Direction & Signature Move

- **Direction Name**: **Workshop Bench** (Braun / Swiss / Precision Digital Hardware fusion)
- **Defining Structural Trait**: Structure is established by tonal surface stepping, hairline `1px` stone rules, and deliberate whitespace rather than blurred glass boxes, purple gradients, or heavy drop shadows. Only overlays that genuinely float above scrolling content (`Header`, `MobileBottomNav`, `DownloadDock`, dialogs/drawers) use translucent backing or elevated surface planes.
- **Signature Visual Move**: **The Calibrated File Tray & Telemetry Hairline Index** — file dropzones, active file cards, workflow steps, and tool headers carry crisp corner ticks/hairline frames, monospace measurement indices, and warm Amber detents (`#F59E0B`) that mark active controls, selected presets, and primary execution buttons.
- **Explicit Anti-Patterns Excluded**:
  - Zero indigo/violet/cyan ambient glow blobs or decorative radial haze
  - Zero gradient text (`bg-clip-text`) on headlines or numeric counters
  - Zero side-tab stripe accents or hairline + diffuse neon shadow combos
  - Zero `rounded-2xl`/`rounded-3xl` blob rounding on small controls or icon boxes
  - Zero decorative pulse animations on static trust pills

---

## 3. Typography System

Two complementary Google Fonts (`next/font/google`, approved Option A) plus one dedicated technical monospace face:

- **Display / Headline**: `Archivo` (weights `500`, `600`, `700`, `800`) — geometric, engineered neo-grotesque proportions tailored to technical hardware headlines (`tracking: -0.02em`)
- **UI & Body**: `IBM Plex Sans` (weights `400`, `500`, `600`, `700`) — neutral, extraordinarily legible across dense controls, mobile labels, and long-form privacy copy
- **Technical Monospace**: `IBM Plex Mono` (weights `400`, `500`, `600`) — matches `IBM Plex Sans` x-height cleanly; reserved strictly for file sizes, pixel dimensions, percentages, page ranges, MIME metadata, and keyboard shortcuts (`font-variant-numeric: tabular-nums`)

### Modular Type Scale (Base `16px`, Ratio ~1.25 Major Third)

| Token / Role | Desktop Size | Mobile Size | Line Height | Tracking | Weight |
|---|---|---|---|---|---|
| Display Hero (`h1`) | `clamp(2.25rem, 4vw, 3.35rem)` (36–54px) | `2.125rem` (34px) | `1.08` | `-0.02em` | `700` |
| Page / Tool Title (`h1`) | `1.875rem` (30px) | `1.5rem` (24px) | `1.18` | `-0.02em` | `700` |
| Section Heading (`h2`) | `1.5rem` (24px) | `1.25rem` (20px) | `1.25` | `-0.015em` | `600` |
| Subsection / Card Title (`h3`) | `1.0625rem` (17px) | `1rem` (16px) | `1.32` | `-0.01em` | `600` |
| Body Standard | `1rem` (16px) | `0.9375rem` (15px) | `1.6` | `0` | `400` |
| Control / Secondary Body | `0.875rem` (14px) | `0.875rem` (14px) | `1.5` | `0` | `400–500` |
| Technical Label / Meta | `0.75rem` (12px) | `0.75rem` (12px) | `1.4` | `+0.02em` | `500` |
| Compact Tag / Micro Index | `0.6875rem` (11px floor) | `0.6875rem` (11px) | `1.35` | `+0.06em` | `600` |

- Maximum body copy measure: `65ch–72ch` (`text-left` in reading/privacy/docs/descriptions).
- Touch input font size: `>= 16px` (`text-base sm:text-sm`) on text inputs where zoom could occur on mobile Safari.

---

## 4. Color Architecture (OKLCH + HSL + Hex Fallbacks, 60-30-10 Distribution)

Distribution: **60%** graphite / archival neutrals -> **30%** structural panels, surfaces, and metallic/charcoal ink -> **10%** calibrated Amber signal + semantic feedback.

### Dark Theme (Default Studio Mode — Surface Lightness Elevation)

| Semantic Role | Hex | HSL (Tailwind Token) | OKLCH | Verified Contrast Notes |
|---|---|---|---|---|
| Canvas (`--background`) | `#0A0A0A` | `0 0% 4%` | `oklch(0.145 0 0)` | Base studio darkroom |
| Surface Panel (`--card`) | `#141414` | `0 0% 8%` | `oklch(0.191 0 0)` | Elevated +4% lightness |
| Elevated Surface (`--popover` / `--surface-elevated`) | `#1C1C1C` | `0 0% 11%` | `oklch(0.226 0 0)` | Dropdowns, raised trays |
| High Surface (`--secondary` / `--muted`) | `#242424` | `0 0% 14%` | `oklch(0.26 0 0)` | Dialogs, inactive pills, active nav bg |
| Primary Ink (`--foreground`) | `#F5F5F4` | `60 9% 96%` | `oklch(0.97 0.002 90)` | `18.2:1` on `#0A0A0A`, `16.9:1` on `#141414` |
| Secondary Metallic (`--metallic`) | `#D4D0C8` | `40 13% 81%` | `oklch(0.855 0.012 85)` | `12.9:1` on `#0A0A0A` |
| Muted Ink (`--muted-foreground`) | `#A8A29E` | `24 6% 64%` | `oklch(0.712 0.008 60)` | `7.8:1` on `#0A0A0A`, `7.3:1` on `#141414`, `6.2:1` on `#242424` |
| Quiet Hardware Rule Text (`--text-subtle`) | `#78716C` | `25 5% 45%` | `oklch(0.553 0.008 58)` | Non-text icons / borders / large markers (`4.1:1` on `#0A0A0A`) |
| Default Border (`--border` / `--input`) | `#292524` | `20 6% 15%` | `oklch(0.268 0.007 34)` | Lighter than bg/surface for crisp definition |
| Strong Border (`--border-strong`) | `#3F3A36` | `27 8% 23%` | `oklch(0.35 0.009 55)` | Active/hover panel edge |
| Primary Action Amber (`--primary`) | `#F59E0B` | `38 92% 50%` | `oklch(0.769 0.188 70)` | `9.2:1` on `#0A0A0A` |
| Primary Button Ink (`--primary-foreground`) | `#0A0A0A` | `0 0% 4%` | `oklch(0.145 0 0)` | `9.2:1` on `#F59E0B` |
| Amber Highlight / Hover (`--accent-subtle`) | `#FBBF24` | `43 96% 56%` | `oklch(0.828 0.189 84)` | `11.8:1` with `#0A0A0A` |
| Focus Ring / Technical Info (`--info`) | `#38BDF8` | `199 89% 48%` | `oklch(0.746 0.16 232)` | Technical badges & optional info accents only |
| Success (`--success` / `--success-foreground`) | `#22C55E` / `#0A0A0A` | `142 71% 45%` / `0 0% 4%` | `oklch(0.723 0.219 149)` | `8.9:1` button & text contrast |
| Warning (`--warning` / `--warning-foreground`) | `#FBBF24` / `#0A0A0A` | `43 96% 56%` / `0 0% 4%` | `oklch(0.828 0.189 84)` | `11.8:1` warning badge & alert contrast |
| Disabled Surface (`--disabled-bg` / `--disabled-fg` / `--disabled-border`) | `#212121` / `#97918B` / `#312C2A` | `0 0% 13%` / `24 6% 58%` / `20 6% 18%` | `oklch(0.246 0 0)` | `>= 5.1:1` disabled CTA & control contrast |
| Destructive (`--destructive` / `--destructive-foreground`) | `#F87171` / `#0A0A0A` | `0 91% 71%` / `0 0% 4%` | `oklch(0.704 0.191 22)` | `7.4:1` on bg, `6.9:1` on `#141414`, `5.9:1` on `#242424` |

### Light Theme (Archival Drafting Mode — Independently Authored)

| Semantic Role | Hex | HSL (Tailwind Token) | OKLCH | Verified Contrast Notes |
|---|---|---|---|---|
| Canvas (`--background`) | `#F7F5F0` | `43 29% 95%` | `oklch(0.968 0.008 90)` | Soft warm neutral paper |
| Surface Card (`--card` / `--surface-elevated`) | `#FFFFFF` | `0 0% 100%` | `oklch(1 0 0)` | Crisp sheet lift over paper |
| Recessed Tray (`--secondary` / `--muted`) | `#EDE9E0` | `42 25% 90%` | `oklch(0.931 0.013 85)` | Grouped wells & subtle pills |
| Primary Ink (`--foreground`) | `#141210` | `30 11% 7%` | `oklch(0.18 0.006 60)` | `16.9:1` on `#F7F5F0`, `18.6:1` on `#FFFFFF` |
| Secondary Ink (`--secondary-foreground`) | `#292524` | `20 6% 15%` | `oklch(0.268 0.007 34)` | `12.5:1` on `#EDE9E0` |
| Muted Ink (`--muted-foreground`) | `#57534E` | `25 5% 32%` | `oklch(0.44 0.008 60)` | `6.9:1` on `#F7F5F0`, `7.6:1` on `#FFFFFF` |
| Default Border (`--border` / `--input`) | `#DFDBD2` | `42 17% 85%` | `oklch(0.89 0.012 85)` | Tactile architectural line |
| Primary Amber Action (`--primary`) | `#9D4A07` | `28 92% 32%` | `oklch(0.495 0.145 49)` | Deep foundry amber: `>= 5.3:1` text on `#F7F5F0`, `>= 5.8:1` on `#FFFFFF` |
| Primary Button Ink (`--primary-foreground`) | `#FAF8F5` | `36 33% 97%` | `oklch(0.98 0.005 80)` | `>= 5.5:1` on `#9D4A07` |
| Signal Amber Fill (`--accent-subtle`) | `#F59E0B` | `38 92% 50%` | `oklch(0.769 0.188 70)` | `8.7:1` paired with `#141210` (`--accent-subtle-foreground: 30 11% 7%`) |
| Success (`--success` / `--success-foreground`) | `#15803D` / `#FFFFFF` | `142 72% 29%` / `0 0% 100%` | `oklch(0.527 0.154 150)` | `4.81:1` on `#F7F5F0`, `5.02:1` button contrast |
| Warning (`--warning` / `--warning-foreground`) | `#F59E0B` / `#141210` | `38 92% 50%` / `30 11% 7%` | `oklch(0.769 0.188 70)` | `8.7:1` warning badge contrast |
| Disabled Surface (`--disabled-bg` / `--disabled-fg` / `--disabled-border`) | `#E7E3DA` / `#5B5751` / `#D2CCC0` | `42 18% 89%` / `25 6% 34%` / `42 15% 80%` | `oklch(0.91 0.012 85)` | `>= 5.2:1` disabled CTA & control contrast |
| Destructive (`--destructive` / `--destructive-foreground`) | `#B91C1C` / `#FFFFFF` | `0 74% 42%` / `0 0% 100%` | `oklch(0.505 0.213 27)` | `5.84:1` on `#F7F5F0`, `6.40:1` button contrast |

---

## 5. Spacing, Radius & Elevation

- **Base Unit**: `4px` (`0.25rem`).
- **Spacing Rhythm**:
  - Intra-group (icon + label, field label + input): `4px–8px`
  - Control group / tray padding: `12px–20px`
  - Between sibling blocks inside a workbench: `20px–28px`
  - Between major homepage bands: `56px–80px` (`py-14 sm:py-20`)
- **Container Widths**:
  - Top bar & landing grid: `max-w-7xl` (`1280px`)
  - Individual tool shells: `max-w-6xl` (`1152px`)
  - Studio split workbenches (`workspace`, `image-studio`, `pdf-studio`): `max-w-7xl` full-height panels
  - Legal/History/Docs reading flow: `max-w-4xl` (`896px`)
- **Radius Scale**:
  - `--radius-frame`: `0.1875rem` (`3px`) — image comparison frames, previews, PDF thumbnails, data tables, and neutral format tags
  - `--radius-sm`: `0.25rem` (`4px`) — inline tags, keyboard shortcut caps (`kbd`), status micro chips
  - `--radius`: `0.5rem` (`8px`) — buttons, inputs, selects, tabs, file rows
  - `--radius-lg`: `0.625rem` (`10px`) — primary workbench bays, dropzones, dialogs (never `rounded-3xl` bubble bloat)
- **Elevation & Neutral Badges**:
  - Static surfaces (`Card`, `ToolSection`, `.glass-panel`, `.drop-zone-idle`, buttons) carry `0px` box shadows and zero frosted blur; hierarchy relies on `1px` perimeter borders (`hsl(var(--border))`) and light/dark tonal stepping.
  - Overlay elevation shadows (`--glass-shadow-elevated`) are reserved strictly for menus, select popovers, modals, drawers, and the dock.
  - Format chips (`JPG`, `PNG`, `WEBP`, `PDF`) standardize on neutral stone/graphite monospace tokens rather than pastel rainbows.

---

## 6. Component State Matrix & Interactions

Every interactive element enforces:
- **Minimum Touch Target**: `>= 44×44px` on touch controls (`min-h-[44px]`), `>= 48px` on bottom nav & primary mobile CTAs
- **Focus Ring**: High-contrast visible Amber/Info ring (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2`) never hidden
- **Pressed Feedback**: `active:scale-[0.985]` discrete mechanical detent
- **No Layout Shift on State Change**: Never mutate `font-weight` between default/hover/active states
- **Buttons**: Ranked strictly by importance — `default` (Solid Amber primary action), `secondary` (Recessed surface button), `outline` (1px hairline secondary action), `ghost` (Tertiary toolbar button), `destructive` (Red only for irreversible clears/deletes), `accent` (High-visibility amber CTA in light/dark)
- **Forms**: Persistent visible `<label>` associated via `htmlFor`/`id`, clear units (`px`, `KB`, `MB`, `%`), inline validation preserving user input

---

## 7. Motion Language & Accessibility

- **Duration Tokens**:
  - `--duration-fast`: `120ms` (button active, hover border, dropdown open)
  - `--duration-normal`: `200ms` (modal/panel reveal, drawer transition)
  - `--duration-slow`: `260ms` (sheet/slide transitions)
- **Easing Curves**:
  - `--ease-out`: `cubic-bezier(0.22, 1, 0.36, 1)` (crisp instrument settle — no bouncy overshoot)
  - `--ease-in`: `cubic-bezier(0.4, 0, 1, 1)` (exits)
- **GPU Composited Only**: Animate `transform` and `opacity` only; zero animation on theme switch; respect `@media (prefers-reduced-motion: reduce)`.
- **WCAG 2.2 AA Targets**: Contrast >= 4.5:1 text / >= 3:1 UI bounds, keyboard-operable modals with focus trap & restoration, `role="dialog"` + `aria-modal="true"`, `aria-live="polite"` status announcements, non-drag alternatives (Move Up/Down + Rotate/Delete buttons) alongside drag sorting.

---

## 8. Global Application & Responsive Breakpoints

- Breakpoints checked: `1440px`, `1280px`, `1024px`, `768px`, `430px`, `390px`, `360px`
- Desktop Header (`>= lg` 1024px): Compact 60px top instrument bar with grouped tool menus (`Studios`, `Images`, `PDF`), `Workspace` session pill, Command Center (`Ctrl+K`), `On-Device` status link, shortcuts (`?`), and `ThemeToggle`
- Mobile Bottom Navigation (`< lg`): Edge-anchored or clean floating compact bottom bar (`pb-safe`), 5 items (`Home`, `Workspace`, `Search`, `Tools`, `History`) at `min-h-[48px]`, guaranteed clearance beneath `DownloadDock` and `SupportPrompt` (`> 12px` vertical gap)
- Viewport: `width="device-width"`, `initialScale=1`, `viewportFit="cover"`, user zoom preserved

---

## 9. Changelog & Verification Status

- **4.0 Redesign Drafted**: Replaced FileFixer 3.0 Cobalt/Violet Frosted Glass tokens with Workshop Bench (Deep Graphite `#0A0A0A`–`#242424` + Warm Alabaster `#F7F5F0` + Calibrated Amber `#F59E0B`/`#9D4A07`).
- **Stage 1 (Design Foundation) Locked**: Confirmed Option A typography (`Archivo` `500–800` Display + `IBM Plex Sans` `400–700` UI + `IBM Plex Mono` `400–600` Telemetry), calibrated `--disabled-*` AA contrast tokens, refined 4-step radius hierarchy (`--radius-frame` 3px through `--radius-lg` 10px), removed static shadows/frosted glass from `ToolSection`/`Card`/buttons/tabs/sliders/switches, and standardized neutral monochrome format badges (`ToolCard.tsx`).
