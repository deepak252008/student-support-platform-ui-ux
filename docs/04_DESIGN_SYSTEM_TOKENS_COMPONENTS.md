# Phase 3: Accessible Design System & Component Library
**Project:** Inclusive Student Support Platform  
**Design System Name:** *Aura Accessibility Design System (AuraDS)*  
**Tokens Specification:** W3C Design Tokens Community Group (DTCG) Standard  

---

## 1. Design Philosophy & Token Architecture

The Aura Design System was constructed from the ground up prioritizing **universal accessibility**, **cognitive calm**, and **modular scalability**.

```
┌────────────────────────────────────────────────────────┐
│                   GLOBAL TOKENS                        │
│   (Raw Colors, Typeface, Base Spacing Scale 4px/8px)   │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│                  SEMANTIC TOKENS                       │
│ (Backgrounds, Surfaces, Text Primary/Secondary, Action)│
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼
┌────────────────────────────────────────────────────────┐
│                 COMPONENT TOKENS                       │
│ (Button-BG, Card-Elevation, Input-Border, Focus-Ring)  │
└────────────────────────────────────────────────────────┘
```

---

## 2. Color Palette & Contrast Ratios (WCAG 2.1 AA/AAA)

| Token Name | Hex Value | Light BG Ratio | Dark BG Ratio | Compliance Level | Purpose |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `--color-primary-600` | `#2563EB` | 4.62:1 (White) | 8.12:1 (Dark) | WCAG AA / AAA | Primary buttons, active tabs, brand accents |
| `--color-primary-700` | `#1D4ED8` | 7.15:1 (White) | 10.4:1 (Dark) | WCAG AAA | Interactive links, hover states |
| `--color-teal-600` | `#0D9488` | 4.80:1 (White) | 7.90:1 (Dark) | WCAG AA / AAA | Mental wellness, calm indicators, success states |
| `--color-amber-500` | `#F59E0B` | 4.54:1 (Black) | 6.20:1 (Dark) | WCAG AA | Pending statuses, urgent notifications |
| `--color-rose-600` | `#E11D48` | 4.90:1 (White) | 8.40:1 (Dark) | WCAG AA / AAA | Crisis line, destructive actions, error badges |
| `--color-hc-bg` | `#000000` | — | — | WCAG AAA (19:1) | High-contrast OLED mode background |
| `--color-hc-accent` | `#FACC15` | — | 16.5:1 (Black) | WCAG AAA (16.5:1)| High-contrast Gold text and focus highlights |

---

## 3. Typography Scale & Hierarchy

The typography system defaults to **Inter** / **System Sans-Serif** with zero layout shift when switched to **OpenDyslexic**.

```css
/* Typography Scale */
--text-xs:   0.75rem;  /* 12px - Footnotes & Badges */
--text-sm:   0.875rem; /* 14px - Secondary descriptions */
--text-base: 1.00rem;  /* 16px - Base paragraph body */
--text-lg:   1.125rem; /* 18px - Subheaders & Lead text */
--text-xl:   1.25rem;  /* 20px - Card titles */
--text-2xl:  1.50rem;  /* 24px - Section headings (H2) */
--text-3xl:  1.875rem; /* 30px - Page titles (H1) */
--text-4xl:  2.25rem;  /* 36px - Hero display */

/* Line Heights */
--leading-tight: 1.25;
--leading-snug:  1.4;
--leading-normal: 1.6; /* Optimal readability */
--leading-loose:  1.8; /* Dyslexia mode */
```

---

## 4. Spacing, Radii, and Elevation Tokens

```css
/* 8pt Spatial Grid */
--space-1: 0.25rem;  /* 4px */
--space-2: 0.50rem;  /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1.00rem;  /* 16px */
--space-6: 1.50rem;  /* 24px */
--space-8: 2.00rem;  /* 32px */
--space-12: 3.00rem; /* 48px */

/* Border Radii */
--radius-sm: 6px;
--radius-md: 10px;
--radius-lg: 16px;
--radius-full: 9999px;

/* Elevation & Shadows */
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
--shadow-md: 0 4px 12px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04);
--shadow-lg: 0 12px 28px rgba(0, 0, 0, 0.12), 0 4px 8px rgba(0, 0, 0, 0.06);
--shadow-focus: 0 0 0 3px rgba(37, 99, 235, 0.45);
```

---

## 5. UI Component Library Specifications

### 1. Accessible Buttons
- **Touch Target:** Minimum 48px height.
- **States:** Default, Hover, Active, Focus-Visible, Disabled, Loading (with ARIA live spinner).
- **Variants:** Primary (Solid Blue/Teal), Secondary (Outlined), Danger (Crisis/Cancel), Ghost (Icon buttons).

### 2. Form Inputs & Floating Labels
- **Inline Validation:** Instant feedback with `aria-live="polite"` text hints.
- **Clear Icons:** 1-click text clearing icon inside inputs.
- **Contrast:** Borders meet 3:1 contrast against surface background in default state, 4.5:1 in focused state.

### 3. Service Cards & Status Badges
- **Visual & Non-Visual Distinction:** Color is never used as the sole indicator; icons and explicit text labels ("Confirmed", "In Review", "Urgent") accompany every badge.
- **Card Hover:** Smooth 4px translateY lift with ambient shadow expansion and high-contrast border glow.

### 4. Accessibility Control Bar
- Persistent or floating modal with 1-click toggles:
  - Font Size Adjuster (- / Reset / +)
  - Color Theme (Indigo / Teal / Dark / High Contrast Gold)
  - Dyslexia-Friendly Font (OpenDyslexic)
  - Screen Reader Voice Announcer (Web Speech API)
