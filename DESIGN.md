# Design System — Quiet Authority

**Identity:** Leul Dereje — Real Estate Advisory | Addis Ababa  
**Direction:** Printed professional services prospectus reworked as a navy-and-white editorial system. Calm, high-contrast navy typography on a pure-white canvas with hairline borders, soft blue tints, fluid viewport-responsive type and spacing, and one deep navy accent. Zero glassmorphism, zero glow shadows, zero scroll animations, and zero runtime CSS frameworks.

---

## 1. Design Tokens

### Color Palette
- `--color-canvas`: `#FFFFFF` (Primary pure-white page background)
- `--color-surface`: `#FFFFFF` (Clean paper card surface)
- `--color-surface-subtle`: `#F2F6FC` (Table rows, subtle sections, input fills)
- `--color-border`: `#DCE6F2` (1px hairline structural borders)
- `--color-border-strong`: `#B6C6DC` (Input borders and focus dividers)
- `--color-ink`: `#0A1F3C` (Deep navy ink for all text, headings, labels, metadata, and prose links — 15.5:1 contrast on `#FFFFFF`)
- `--color-ink-muted`: `#2C4160` (Navy-slate secondary metadata, dates, and captions — 9.2:1 contrast)
- `--color-ink-subtle`: `#536784` (Muted hints and helper copy — 5.7:1 contrast)
- `--color-accent`: `#13315C` (Primary CTA button fill, footer band, and focus rings, paired with `#FFFFFF` button label)
- `--color-accent-hover`: `#0A2144` (Interactive hover state)
- `--color-accent-tint`: `#E9F0FA` (Subtle highlight fill, hero and page-header wash)
- `--color-error`: `#991B1B` (Error alert text)
- `--color-error-bg`: `#FEF2F2` (Error alert background)
- `--color-success`: `#166534` (Confirmation text)
- `--color-success-bg`: `#F0FDF4` (Confirmation background)

### Typography
- **Display & Headings:** `"Newsreader", Georgia, "Times New Roman", serif` — Editorial gravitas, sentence case only, `font-weight: 400` or `500`, `line-height: 1.18`, tight tracking `-0.015em`.
- **Body & UI Labels:** `"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` — `font-weight: 400` for body copy, `500`/`600` strictly reserved for labels, table headers, and buttons. `line-height: 1.6`, maximum measure `65ch`.
- **Tabular Figures & Eyebrows:** `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` — Used for numeric steps (`01`), dates, and metric units.

#### Modular Scale (fluid, viewport-responsive)
- `--text-xs`: `clamp(0.75rem, 0.72rem + 0.14vw, 0.8125rem)` (12–13px — section eyebrows only, uppercase, tracking `0.08em`, max one per section)
- `--text-sm`: `clamp(0.875rem, 0.84rem + 0.16vw, 0.9375rem)` (14–15px — captions, supporting stats copy, metadata)
- `--text-base`: `clamp(1rem, 0.96rem + 0.2vw, 1.0625rem)` (16–17px — primary body text)
- `--text-lg`: `clamp(1.125rem, 1.06rem + 0.32vw, 1.25rem)` (18–20px — lead paragraphs and subheadings)
- `--text-xl`: `clamp(1.25rem, 1.13rem + 0.6vw, 1.5rem)` (20–24px — card and sub-section titles)
- `--text-2xl`: `clamp(1.5rem, 1.28rem + 1.1vw, 2.125rem)` (24–34px — section headings)
- `--text-3xl`: `clamp(1.875rem, 1.5rem + 1.9vw, 2.75rem)` (30–44px — mobile display heading)
- `--text-4xl`: `clamp(2.25rem, 1.6rem + 3.2vw, 3.625rem)` (36–58px — desktop hero `h1`)

### Spacing & Layout Grid
- Base unit: `8px` (`0.5rem`)
- Container maximum width: `1200px`, gutters fluid via `clamp(1.25rem, 4vw, 2.5rem)`
- Vertical section spacing: `clamp(3rem, 6.5vw, 6rem)` (48–96px)
- Grids reflow fluidly with `repeat(auto-fit, minmax(min(100%, …px), 1fr))`

### Borders & Radius
- Subtle radius: `--radius-sm: 6px` (buttons, inputs, tags), `--radius-md: 10px` (cards, portrait frames)
- Hairline border: `1px solid var(--color-border)`
- Shadows: Navy-tinted `0 6px 24px rgba(19, 49, 92, 0.05)` on the sticky header only. The booking WhatsApp button keeps its supplied neumorphic gray/teal treatment as a standalone element.

### Motion
- Zero decorative keyframes or parallax effects.
- Interaction transitions: `150–200ms ease` for `color`, `background-color`, `border-color`, and `box-shadow`; the WhatsApp button keeps its 500ms circular flood fill.
- Homepage stat figures count up once when each stat scrolls into view (`1500ms`, ease-out, `90ms` stagger); the settled figure is exposed to assistive tech.
- Respects `@media (prefers-reduced-motion: reduce)`; reduced-motion users see the final figures immediately.

---

## 2. Core Components

1. **Header (`.site-header`)**: Single horizontal bar on desktop (`#FFFFFF`, 3px navy top edge, bottom `1px` border). Contains one canonical identity mark (*Leul Dereje — Real Estate Advisory*), 4 direct navigation links, and one primary CTA button (*Book a call*). Mobile viewports use a native HTML `<details class="mobile-menu">` toggle requiring zero JavaScript.
2. **Primary & Secondary Buttons (`.btn`, `.btn--primary`, `.btn--secondary`)**: `44px` minimum height for touch accessibility, `4px` radius, sentence-case labels.
3. **Stat Strip (`.stat-strip`)**: Hairline-divided 4-column factual track record row displaying large tabular numerals, plain metric label, and contextual scope/period caption below.
4. **Service Row List (`.service-list`)**: Horizontal grid detailing each practice area's buyer outcome, target client profile ("who this is for"), deliverables, and transparent scoping terms.
5. **Case Study Card (`.case-card`)**: Structured editorial brief on `#FFFFFF` paper using clean definition lists (`Context`, `Challenge`, `Action`, `Outcome`) without decorative icons or stock gradients.
6. **Process List (`.process-list`)**: Four numbered steps with explicit timelines.
7. **FAQ Accordion (`.faq-item`)**: Native HTML `<details>` / `<summary>` rows separated by hairline rules, accessible via keyboard without JavaScript.
8. **Intake Form (`.form-panel`)**: Clean solid white surface card, maximum 5 logical fields with visible labels, explicit helper copy, error alert role, and realistic 24-hour response notice.
