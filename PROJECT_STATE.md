# FileFixer — Persistent Project State & Anti-Template Audit Memory

_Last updated: 2026-12-30 (Stage 1 & Stage 2 Published to redesign/workshop-bench-preview & Vercel Preview READY — Awaiting Approval for Stage 3)_

---

## Project Overview
- **Product**: FileFixer — `"Fix your files. Keep them private."`
- **Repository**: `https://github.com/manishmeena513/FileFixer` (Local root: `c:\Users\nives\OneDrive\Documents\FileFixer`, app directory: `filefixer/`)
- **Live URL**: `https://filefixer.vercel.app/`
- **Stack** (`filefixer/package.json`): Next.js `16.3.5` (Turbopack, 33 static App Router targets), React `19.2.8`, TypeScript `^5`, Tailwind CSS `^4`, Radix UI, Zustand `^5.0.15`, `idb` `^8.0.3`, `lucide-react` `^1.47.0`, `browser-image-compression` `^2.0.2`, `pdf-lib` `^1.17.1`, `pdfjs-dist` `^6.3.289`, `exifr` `^7.1.3`, `react-image-crop` `^11.1.2`, `jszip` `^3.10.2`, `@dnd-kit/core` `^6.3.1` + `@dnd-kit/sortable` `^10.0.0`.
- **Non-Negotiable Invariants**:
  - 100% client-side file processing (zero server upload endpoints, zero external processing APIs, zero accounts/ads/subscriptions).
  - Preserve all 20 utilities, Zustand state, IndexedDB history (`filefixer_db`), Download Dock/Center/Delivered modal, Command Center, keyboard shortcuts, PWA support, and voluntary UPI QR support (`public/images/filefixer_support_qr.png`).
  - Work strictly locally; do not deploy or push to production without explicit approval.

---

## Approved Design Direction & Decisions
1. **Direction**: **Workshop Bench** — Obsidian graphite dark surfaces (`#0A0A0A` -> `#141414` -> `#1C1C1C` -> `#242424`, Amber `#F59E0B`/`#FBBF24`) paired with Archival Alabaster light mode (`#F7F5F0` / `43 29% 95%`, `#FFFFFF` cards, Foundry Amber `#9D4A07` WCAG AA primary).
2. **Typography (Approved Option A)**:
   - Display: `Archivo` (`500, 600, 700, 800`) via `next/font/google`
   - UI & Body: `IBM Plex Sans` (`400, 500, 600, 700`) via `next/font/google`
   - Technical Metadata/Metrics: `IBM Plex Mono` (`400, 500, 600`, `tabular-nums`) via `next/font/google`
3. **Working Tree Strategy**: Continue incrementally from pre-existing uncommitted Workshop Bench improvements. Safe local pre-Stage-1 backup saved at `C:\Users\nives\.gemini\antigravity\brain\a4480845-4fce-4d9b-a0cb-b10b1e0b0853\scratch\pre-stage1-backup\working-tree.patch`.
4. **Contact Details (Approved for Stage 2 / Stage 11)**:
   - Use existing GitHub Issues URL: `https://github.com/manishmeena513/FileFixer/issues`
   - Do not invent an email address or fake contact form.
5. **Terms & Voluntary Support Details (Approved for Stage 11 / Footer links in Stage 2)**:
   - Set `/terms` effective date to the actual static publication date of the revised terms (never generated dynamically per request).
   - Clearly document that UPI support is strictly voluntary, does not purchase or unlock features, is not a subscription, and carries no invented unconditional refund promise; direct accidental or duplicate-payment enquiries to GitHub Issues (`https://github.com/manishmeena513/FileFixer/issues`).

---

## Skills and Tools
- `.agent/skills/impeccable` (v4.13.2) — `context`, `detect`, `shot` verified working.
- `.agents/skills/gravitas`, `.agents/skills/frontend-design-deslop`, `ui-ux-pro-max`, `ui-styling`, `design`, `design-system`, `brand`.

---

## Completed Work
- **Audit Gate**: Completed 30-point anti-AI audit + baseline `npm test`, `npm run lint`, `npm run build` + initial `1440x900`/`390x844` screenshot inspection.
- **Stage 1: Design Foundation (Complete — Verified on Dark & Light Themes)**:
  - Created safe local pre-Stage-1 patch & file backup in scratch.
  - Locked **Option A** typography (`Archivo` `500–800` Display, `IBM Plex Sans` `400–700` UI/Body + explicit `font-sans`, `IBM Plex Mono` `400–600` Telemetry) in [DESIGN.md](file:///c:/Users/nives/OneDrive/Documents/FileFixer/DESIGN.md) and [layout.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/app/layout.tsx).
  - Refined semantic tokens in [globals.css](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/app/globals.css):
    - Added high-contrast disabled state tokens (`--disabled-bg`, `--disabled-fg`, `--disabled-border` >= 5.1:1 contrast in Light & Dark).
    - Calibrated 4-tier radius hierarchy (`--radius-frame: 0.1875rem` [3px], `--radius-sm: 0.25rem` [4px], `--radius: 0.5rem` [8px], `--radius-lg: 0.625rem` [10px]).
    - Removed static panel shadows (`--glass-shadow: none`) and `@utility blur-glass-*` rules; grounded `.glass-panel` and `.drop-zone-idle` to flat `1px` bordered solid surfaces; added `caret-color: hsl(var(--primary))` and form `font-family: inherit`; applied `--radius-frame` to `.compare-slider`.
  - Refactored `ui/` primitives: [ToolSection.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/ui/ToolSection.tsx) (`rounded-3xl backdrop-blur-md shadow` -> solid `rounded-[var(--radius-lg)]`), [card.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/ui/card.tsx) (removed static shadow & frosted styling), [button.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/ui/button.tsx) (removed button shadows, replaced muddy `disabled:opacity-45` with `--disabled-*` tokens, upgraded `xs` to `text-xs`), [badge.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/ui/badge.tsx) (`text-xs`, `--radius-frame`, calibrated contrast), [tabs.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/ui/tabs.tsx), [slider.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/ui/slider.tsx), [switch.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/ui/switch.tsx), [select.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/ui/select.tsx), [ToolPageShell.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/ui/ToolPageShell.tsx).
  - Standardized multi-hue pastel format pills in [ToolCard.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/tools/ToolCard.tsx) (`getFormatBadgeClasses`) onto neutral stone/graphite monospace chips (`rounded-[var(--radius-frame)]`).

- **Stage 2: Global Application Shell (Complete — Verified on Desktop, Tablet & Mobile in Dark & Light Themes)**:
  - **Header & Desktop Navigation** ([Header.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/layout/Header.tsx)): Removed `Sparkles` icon & unused icon bloat from mobile navigation (`mobileLinks` uses crisp two-column `sm:grid-cols-2` typography with category group metadata), added global `Escape` key handler for dropdowns and mobile drawer, replaced em dash title copy, upgraded workspace counter badge to `text-xs`, switched `ON-DEVICE` status indicator to `Gauge` icon, gave elevated dropdown panels clean `shadow-md`, sized mobile navigation drawer cleanly (`min-h-[calc(100dvh-8rem)] max-h-[calc(100dvh-8rem)]`) with a direct `Report Issue / Contact` GitHub Issues link (`https://github.com/manishmeena513/FileFixer/issues`).
  - **Mobile Bottom Navigation** ([MobileBottomNav.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/layout/MobileBottomNav.tsx)): Removed frosted backdrop blur on the fixed bottom navigation bar in favor of crisp opaque Workshop Bench surface (`bg-[hsl(var(--card))] border-t border-[var(--border-strong)]`), raised nav labels & workspace counter from `9px`/`11px` to `text-xs` (`12px`) while maintaining single-line fit across `320px`, preserved `pb-safe` and `>=48px` touch targets across all 5 actions.
  - **Footer & Support Entry** ([Footer.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/layout/Footer.tsx), [FooterSupportButton.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/support/FooterSupportButton.tsx)): Switched to distinct `--surface-subtle` band (`sm:grid-cols-2 lg:grid-cols-5`), preserved bottom safe-area mobile nav offset (`pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))]`), removed decorative icon clutter and boxed author pill, added explicit `Contact & Bug Reports` and `Source on GitHub` / `Issues` links (`https://github.com/manishmeena513/FileFixer/issues`), and added voluntary support & duplicate-UPI enquiry disclosure below `FooterSupportButton`.
  - **Support Modal & Prompt** ([SupportModal.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/support/SupportModal.tsx), [SupportPrompt.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/support/SupportPrompt.tsx)): Preserved `/images/filefixer_support_qr.png`, error fallback, focus trap, Escape dismissal, and mobile `>=12px` clearance above `DownloadDock` (`15px` verified live); upgraded `SupportModal` to crisp `shadow-xl`, `max-h-[92dvh]`, added `Voluntary Support` monospaced label and explicit clarification that UPI support is optional, does not unlock features, and is not a subscription, with GitHub Issues link for duplicate/accidental enquiries.
  - **Download Dock & Delivery Modals** ([DownloadDock.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/download/DownloadDock.tsx), [DownloadCenterModal.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/download/DownloadCenterModal.tsx), [FileDeliveredModal.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/download/FileDeliveredModal.tsx)): Replaced invisible `--glass-shadow-elevated: none` with proper floating overlay shadows (`shadow-lg` / `shadow-xl`), switched `max-h` to `dvh`, upgraded `10px`/`11px` labels (`View All`, `Original`/`Final Size`/`Saved`/`Output`, metadata rows, `FILE DELIVERED`) to `text-xs` (`12px`), made `DownloadCenterModal` footer actions stack cleanly on narrow mobile viewports, and preserved all existing tabular numeral formatting, focus traps, ZIP downloads, and `Reuse Output in Another Tool` flows.
  - **Command Center & Shortcuts** ([CommandCenter.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/command/CommandCenter.tsx), [KeyboardShortcutsModal.tsx](file:///c:/Users/nives/OneDrive/Documents/FileFixer/filefixer/src/components/shortcuts/KeyboardShortcutsModal.tsx)): Harmonized `--glass-*` tokens across `KeyboardShortcutsModal`, added `max-h-[90dvh]`/`max-h-[82dvh]` scrollable shells with `shadow-xl`/`shadow-2xl`, upgraded `11px` keycaps/badges/footer labels to `text-xs` (`whitespace-nowrap shrink-0`, `--radius-frame`), and preserved full `Ctrl+K`/`?`/`Arrow`/`Escape`/`Tab` trap semantics.

---

## Work in Progress
- **Awaiting User Approval of Stage 2 Results** before starting Stage 3 (Homepage).

---

## Pending Work (Staged Implementation Order)
3. **Stage 3 — Homepage**: Redesign hero/upload area (fix mobile DropZone `- Browser RAM` dot wrap & mobile bottom-nav clearance), break repetitive stacked card grids, embed genuine rendered FileFixer screenshots, remove `<Sparkles />` & prose em dashes.
4. **Stage 4 — Workspace & File Interactions** (`/workspace`, `WorkspaceView.tsx`, `WorkspaceDrawer.tsx`, `DropZone.tsx`, `FileCard.tsx`).
5. **Stage 5 — Tools Directory** (`/tools`, `ToolsDirectory.tsx`, `ToolCard.tsx`).
6. **Stage 6 — Individual Image Tools** (`/compress-image`, `/smart-compress`, `/resize-image`, `/convert-image`, `/crop-image`, `/image-metadata`).
7. **Stage 7 — Image Studio** (`/image-studio`).
8. **Stage 8 — Individual PDF Tools** (`/pdf-merge`, `/pdf-split`, `/pdf-compress`, `/images-to-pdf`).
9. **Stage 9 — PDF Studio & PDF Workspace** (`/pdf-studio`, `/pdf-workspace`).
10. **Stage 10 — Batch, Rename & Workflow Builder** (`/batch`, `/batch-rename`, `/workflows`).
11. **Stage 11 — Privacy Cleaner, Inspector, History & Trust Pages** (`/privacy-cleaner`, `/inspect`, `/history`, `/privacy`, `/terms` [static date + voluntary UPI clarification], `/contact` [GitHub Issues], `/about`, `/branding`).
12. **Stage 12 — Final Accessibility, Multi-Viewport (`1440px` -> `360px`) & 13-Journey QA Gate**.

---

## Files Changed in Stage 1
- `DESIGN.md`
- `filefixer/src/app/layout.tsx`
- `filefixer/src/app/globals.css`
- `filefixer/src/components/ui/ToolSection.tsx`
- `filefixer/src/components/ui/ToolPageShell.tsx`
- `filefixer/src/components/ui/card.tsx`
- `filefixer/src/components/ui/button.tsx`
- `filefixer/src/components/ui/badge.tsx`
- `filefixer/src/components/ui/tabs.tsx`
- `filefixer/src/components/ui/slider.tsx`
- `filefixer/src/components/ui/switch.tsx`
- `filefixer/src/components/ui/select.tsx`
- `filefixer/src/components/tools/ToolCard.tsx`
- `PROJECT_STATE.md`

## Files Changed in Stage 2
- `filefixer/src/components/layout/Header.tsx`
- `filefixer/src/components/layout/MobileBottomNav.tsx`
- `filefixer/src/components/layout/Footer.tsx`
- `filefixer/src/components/support/FooterSupportButton.tsx`
- `filefixer/src/components/support/SupportModal.tsx`
- `filefixer/src/components/support/SupportPrompt.tsx`
- `filefixer/src/components/download/DownloadDock.tsx`
- `filefixer/src/components/download/DownloadCenterModal.tsx`
- `filefixer/src/components/download/FileDeliveredModal.tsx`
- `filefixer/src/components/shortcuts/KeyboardShortcutsModal.tsx`
- `filefixer/src/components/command/CommandCenter.tsx`
- `PROJECT_STATE.md`

---

## Testing Status (Latest — Stage 2 Verified `2026-12-30`)
- `npm test` (`filefixer/`): **PASS** — `421 / 421` passed across `114` suites (`TEST_EXIT=0`).
- `npm run build` (`filefixer/`): **PASS** — `33 / 33` static routes compiled & prerendered (`BUILD_EXIT=0`).
- `npm run lint` (`filefixer/`): **PRE-EXISTING FAIL** (`LINT_EXIT=1`) — exact `142` baseline problems (`87` errors, `55` warnings, unchanged from pre-Stage-1 baseline; **0 new Stage 2 lint issues**).
- `impeccable detect`:
  - Static (`11` Stage 2 files): `0` findings (`exit 0`).
  - Live rendered (`http://localhost:3100`, `--viewport 1280x800` & `--viewport 390x844`): `0` findings (`[]`, `exit 0`).
- Interactive Live Browser Verification & Screenshots (`stage2_after/{light,dark}` across `1440x900`, `1024x768`, `390x844`, `320x640`):
  - Verified Light & Dark themes, zero console/page errors, zero horizontal overflow, zero nav wrapping at `1440x900` & `1024x768`, single-line crisp bottom-nav labels at `320x640` & `390x844` (`48px`+ touch targets), `Escape` closing dropdowns/mobile drawer/dialogs, `Ctrl+K` / `?` shortcuts, GitHub Issues links in Footer/Mobile Drawer/Support Modal, real UPI QR load (`985x1024`), live PNG compression flow opening `FileDeliveredModal`, expanded `DownloadDock` (`15px` clearance above `MobileBottomNav`), and `DownloadCenterModal`.

---

## Known Issues (Scheduled for Upcoming Stages)
- Stage 3+: Homepage repetitive icon-card grids & missing real product screenshots, DropZone mobile leading bullet (`· Browser RAM`), `<Sparkles />` icons on `Auto` tab / `WorkspaceView` CTA / tools, static hover borders in `/about`, remaining em dashes in tool/trust copy, `/terms` static publication date & `/contact` route.

---

## Deployment & Continuous Preview Workflow (Active)
- **Feature branch**: `redesign/workshop-bench-preview`
- **GitHub branch URL**: https://github.com/manishmeena513/FileFixer/tree/redesign/workshop-bench-preview
- **Baseline commit (pre-Stage-1 Workshop Bench)**: `ca88e06e35aa3b3e202b8d9533c44a52a5615c66`
- **Latest Stage 1 + Stage 2 code commit SHA**: `57ad65e868c67bc3d91001bc4cdd32eee2ad95e9`
- **Production branch (untouched)**: `main` (`e11de67f92814fb62a22291462707173a79776bb` -> https://filefixer.vercel.app/)
- **Vercel project connection**: Connected (`manishmeena513/FileFixer` -> project `filefixer` / `prj_V1QIRs5owkhLibPq985SXWJi9j9F`, Team `fire-4822`, Next.js `16.3.5`, Node `24.x`, `0` environment variables configured/required, SSO Protection `all_except_custom_domains`, Password Protection off)
- **Latest Preview Deployment ID**: `dpl_6xH2zD5jbFZ7feq1ysGSV1o1PkAD` (`target: null`, Preview)
- **Latest Preview Deployment URL (branch alias)**: https://filefixer-git-redesign-workshop-bench-preview-fire-4822.vercel.app
- **Latest Preview Deployment URL (immutable)**: https://filefixer-gdgnflvfz-fire-4822.vercel.app
- **Deployment status**: `READY` (33/33 static routes built inside Vercel root directory; `/`, `/workspace`, `/tools`, `/compress-image`, `/pdf-merge`, and `/privacy` verified HTTP 200 OK)
- **Last successfully deployed stage**: Stage 2 (Global Application Shell, built incrementally on Stage 1 Design Foundation & pre-Stage-1 Workshop Bench baseline)
- **Next implementation stage**: Stage 3 (Homepage) — awaiting explicit user approval before editing
- **Backup**: Full pre-Stage-1 working tree backup preserved in `C:\Users\nives\.gemini\antigravity\brain\a4480845-4fce-4d9b-a0cb-b10b1e0b0853\scratch\pre-stage1-backup\`.

### Permanent Stage Workflow
1. Complete the approved stage locally.
2. Run tests, lint, build, and browser verification checks.
3. Update `PROJECT_STATE.md`.
4. Review the exact `git diff` (excluding unrelated/untracked local files, secrets, `.env*`, and `profile/`).
5. Commit approved stage changes cleanly with a descriptive stage message.
6. Push `redesign/workshop-bench-preview` (never push directly to `main`).
7. Wait for automatic Vercel Preview Deployment to reach `READY` (`target: null`).
8. Verify the live preview URL routes (`/`, `/workspace`, navigation, tool routes).
9. Report the Preview URL + commit SHA and wait for explicit user approval before the next stage.
- **Production release rule**: Never merge into `main` or run `vercel --prod` until the user explicitly approves the complete redesign.

---

## Next Action
Wait for explicit user approval of Stage 2 live Vercel Preview Deployment (https://filefixer-git-redesign-workshop-bench-preview-fire-4822.vercel.app) before starting **Stage 3: Homepage**.
