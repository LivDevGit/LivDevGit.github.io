---
name: Liviu Iorga
description: Portfolio of an iOS developer and ML engineer: shipped apps first, adjectives after.
colors:
  paper: "#f4f1ea"
  paper-deep: "#ebe6db"
  field: "#fbf9f4"
  ink: "#1a1917"
  ink-mute: "#57524b"
  ink-soft: "#6b665e"
  line: "#d8d1c4"
  line-strong: "#7a746a"
  vermilion: "#d6431f"
  vermilion-ink: "#b3361a"
  ok: "#2f6b45"
  white: "#ffffff"
  elyr-text: "#a9a398"
  grade: "#d7e3e0"
  grade-ink: "#1f5f6e"
  nura: "#dfe9e1"
typography:
  display:
    fontFamily: "Fraunces, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(40px, 5vw, 64px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Fraunces, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(36px, 4.5vw, 56px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title-sm:
    fontFamily: "Fraunces, Georgia, 'Times New Roman', serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Fraunces, Georgia, 'Times New Roman', serif"
    fontSize: "26px"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Geist, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Geist, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.625
  body-sm:
    fontFamily: "Geist, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
  data:
    fontFamily: "'Geist Mono', ui-monospace, 'SF Mono', Menlo, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.02em"
    fontFeature: "tnum"
rounded:
  focus: "2px"
  sm: "6px"
  md: "10px"
  device: "24px"
  icon: "22%"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "64px"
  section: "80px"
  container: "1152px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.vermilion-ink}"
    textColor: "{colors.white}"
  button-on-dark:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
  button-grade:
    backgroundColor: "{colors.grade-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
  chip:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: "8px 14px"
    height: "44px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  nav-link:
    textColor: "{colors.ink-mute}"
    typography: "{typography.body-sm}"
    padding: "10px 0"
  nav-link-current:
    textColor: "{colors.vermilion-ink}"
  panel-inset:
    backgroundColor: "{colors.paper-deep}"
    rounded: "{rounded.md}"
    padding: "40px"
  panel-app-elyr:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "48px"
---

# Design System: Liviu Iorga

## Overview

**Creative North Star: "The Shipping Log"**

The site reads like a builder's record: plain, dated and checkable. Every claim sits next to the thing that proves it: a live app, a number with its baseline, an App Store link, a repository. The visitor should be able to verify the person before they are asked to believe him. Adjectives come last, and most of them are cut.

The material is warm paper and ink. Pages are flat and calm: wide margins, hairline rules, one serif voice for headings and a quiet sans for everything else. Colour is spent on the work, not the frame. Each app panel takes its field from the app's own icon, so the products are the only saturated things on the page. Vermilion is a signal, not a decoration.

Density is moderate and editorial on desktop, single-column and generous on phones. Motion is almost absent: state transitions of 0.2s, smooth anchor scrolling only when the visitor allows motion, and one interactive moment (the before/after comparison) that is there to prove something.

**Key Characteristics:**
- Proof before claims: numbers, apps and links lead; copy follows.
- Flat paper surfaces; depth from tonal panels and hairline rules, never shadows on page elements.
- One serif (Fraunces) for headings, one sans (Geist) for reading, mono (Geist Mono) only for dates, stacks and measurements.
- Vermilion marks state only: current section, focus, errors, hover, availability.
- App panels carry their own colour, taken from each icon.

## Colors

A warm-neutral paper-and-ink palette with a single signal colour; all other colour belongs to the apps.

### Primary
- **Signal Vermilion** (`vermilion`): the one accent. Large marks only: the availability dot, focus rings, the current-section underline in the nav, link-hover underlines, selection highlight.
- **Vermilion Ink** (`vermilion-ink`): the small-text version of the accent (5.4:1 on paper). Current nav link text, error text and invalid field borders, the primary button's hover fill.

### Neutral
- **Warm Paper** (`paper`): the page background everywhere except the footer and the Elyr panel.
- **Deep Paper** (`paper-deep`): inset blocks such as the contact form panel.
- **Field Paper** (`field`): the fill of inputs and option chips.
- **Press Ink** (`ink`): headings, body emphasis, primary buttons, the footer band, the rule above every section.
- **Muted Ink** (`ink-mute`): body copy and secondary text (6.9:1 on paper).
- **Soft Ink** (`ink-soft`): labels, dates, meta lines and list markers (5.0:1 on paper).
- **Hairline** (`line`): decorative dividers between rows and items. Never a control border.
- **Control Line** (`line-strong`): borders of inputs and chips, tag separators (3.7:1 on deep paper).
- **Sent Green** (`ok`): the form's success message only.
- **White** (`white`): text on vermilion-ink hovers, the comparison tags and the slider's divider and handle. Never a surface.

### App tones
- **Elyr Ink panel** (`ink` field, `elyr-text` for secondary text): the dark panel for Elyr, taken from its black icon.
- **Grade Mist** (`grade`) with **Grade Teal** (`grade-ink`): Grade Studio's panel, its App Store button and the comparison controls.
- **Nura Sage** (`nura`): Nura's panel, a pale sage that sits with its green screenshots.

### Named Rules
**The Signal Rule.** Vermilion marks state, never decoration: current section, focus, error, hover, availability. Bullets, company names, numbers and arrows are ink or soft ink.

**The Products Own the Colour Rule.** Saturated colour appears only inside app panels and screenshots. The frame around them stays paper and ink.

## Typography

**Display Font:** Fraunces (with Georgia, Times New Roman)
**Body Font:** Geist (with -apple-system, BlinkMacSystemFont, Segoe UI)
**Data Font:** Geist Mono (with ui-monospace, SF Mono, Menlo)

**Character:** A soft, optical-size serif carries the voice at heading sizes; a neutral grotesk does all the reading. The pairing says "careful maker" without costume. Fraunces is loaded upright at weight 400 only; there is no italic in the system.

### Hierarchy
- **Display** (400, clamp 40–64px, 1.02): the hero sentence only, one per page.
- **Headline** (400, clamp 36–56px, 1.08): section headings (h2). A compact section may use a fixed 36px.
- **Title** (400, 26px, or 36px from 640px up): app names, role titles, research headings, the large numbers in stat lists (stat numbers stay at 26px until 1024px).
- **Title small** (400, 20px, 1.2): the serif name in the nav, app names on the hero shelf, degree and certificate names.
- **Lead** (400, 20px, 1.625): the hero's supporting sentence.
- **Body** (400, 17px, 1.625): section ledes, contact copy, form inputs.
- **Body small** (400, 15px, 1.625): panel descriptions, list items, buttons, nav links, tags. Measure capped at 54ch (about 75 characters in Geist).
- **Label** (500, 13px): field labels, dt labels, small headings that name a group (Education, Skills).
- **Data** (400, 12px, 0.02em, tabular figures): dates, tech stacks, measurements. Nothing else is set in mono.

### Named Rules
**The Seven Steps Rule.** Every size comes from the scale: 12 · 13 · 15 · 17 · 20 · 26 · 36, plus the two clamped display and headline sizes. A new size needs a new role. Tech stacks are mono and skill lists are body-small sans; both separate items with wide gaps (1.25em), never separator glyphs, and items never break inside.

**The No Kicker Rule.** No small label, number or eyebrow above a heading. The heading carries its own weight.

## Layout

A single centred column of 1152px with 24px side gutters. Sections are separated by 64px (80px from 768px up), set as top padding only so gaps never stack, and each opens with a 1px ink rule, then a 7/5 split: heading on the left, a short lede on the right, aligned to the bottom. Sections that need no lede use a compact header.

Inside sections the grid is 12 columns. Row lists (experience, skills, earlier work) put a soft-ink meta column of 3 against 9 columns of content, divided by hairlines. App panels split 5/7: identity and evidence on the left, description and actions on the right, with the screenshot row full-width underneath.

The hero shelf stays stacked until 1024px, and screenshot rows centre only when they fit (`justify-content: safe center`). On phones everything stacks to one column. The portrait becomes a 64px round avatar above the heading. Screenshot rows become horizontal, snap-scrolling strips. The contact form comes before the contact details. Breakpoints follow Tailwind's defaults (640, 768, 1024px).

**The Proof Above the Fold Rule.** At 1440×900 the first screen shows the hero sentence and the three-app shelf with one real fact per app.

## Elevation & Depth

The system is flat. Page elements have no shadows; depth comes from tonal panels (deep paper, app tones, the dark Elyr field) and from 1px rules: ink for section openings, hairline for rows. The only shadow is on phone screenshots, a hairline ring plus a soft drop that makes them read as devices: `0 0 0 1px rgba(26,25,23,0.12), 0 12px 32px -12px rgba(26,25,23,0.25)`. The comparison slider's handle also has a small shadow so it reads as something to grab.

**The Flat Paper Rule.** Surfaces do not lift, at rest or on hover. Hover changes colour or fill, never elevation.

## Shapes

Quiet and exact. Controls (buttons, inputs, chips, look selectors, comparison tags) use a 6px radius; panels and the form block use 10px; focus rings round to 2px. App icons use the iOS-style 22% radius. Screenshots are rounded only at the top (24px), because the panel's bottom edge cuts them off, as if the phone continues below. Dividers are straight 1px lines; there are no pills, no blobs and no one-sided accent bars.

## Components

### Buttons
- **Shape:** 6px radius, at least 44px tall.
- **Primary:** ink fill, paper text, 15px medium, 12px × 22px padding, optional 16px leading icon (Apple or GitHub glyph).
- **Hover / Focus:** fill shifts to vermilion ink in 0.2s; focus shows a 2px vermilion outline offset 3px.
- **On app panels:** the Elyr panel inverts it (paper fill, ink text); the Grade Studio panel uses Grade Teal.
- **Skip link:** an ink button pinned top-left that appears only on keyboard focus.
- **Text link:** medium weight, 1px underline in the control-line colour, offset 4px; on hover the underline turns vermilion and the text vermilion ink. Links that open a new tab show ↗ and carry screen-reader text saying so.

### Chips (option choice)
- **Style:** field-paper fill, 1px inset control-line border, 15px text, 44px tall.
- **State:** selected chips fill with ink and paper text. Always offer an escape option ("Not sure yet") when the choice is optional.

### Cards / Containers
- **App panel:** 10px radius, the app's own tone as the field, 48px padding on desktop (32px on phones), a three-stat evidence row in the left column, screenshots bleeding off the bottom.
- **Inset panel:** deep paper, 10px radius, 40px padding (24px on phones). Used for the contact form and the comparison figure (in Grade Mist).
- **Shadow strategy:** none (see Elevation & Depth).

### Inputs / Fields
- **Style:** field-paper fill, 1px control-line border, 6px radius, 12px × 14px padding, 17px text, label above in 13px medium.
- **Focus:** 2px vermilion outline replaces the border.
- **Error:** vermilion-ink border plus a 1px inset ring, and an inline message under the field with an alert icon, linked through aria-describedby. Validation runs on submit and on blur after the first attempt.

### Navigation
- **Desktop:** fixed paper bar, 56px, hairline bottom border. Logo mark and name on the left; Apps, Research, Experience and Contact on the right in 15px medium muted ink. The current section turns vermilion ink with a vermilion underline.
- **Mobile:** a 44px toggle that swaps between two lines and an ×, opening a stacked list of 17px links in 44px+ rows divided by hairlines. Esc and an outside tap close it.

### App Shelf (signature)
Three equal cells under a single ink rule, divided by hairlines: app icon, serif name, one real fact in 13px muted ink, and "App Store ↗" on the right. Each cell links straight to the App Store. On phones the cells stack.

### Before/After Compare (signature)
A portrait photo with the original underneath and the graded version clipped from a draggable divider: a 2px white line with a 28px white handle. Dragging works anywhere on the photo with mouse, pen or finger; a hidden range input carries keyboard and screen-reader control and reports the split in words. Above it, small ink tags name each side; below it, three equal teal look selectors switch the graded image.

## Do's and Don'ts

### Do:
- **Do** put a checkable fact next to every claim: an app, a number with its baseline, or a link.
- **Do** take each app's panel colour from its icon, and keep everything around the panels paper and ink.
- **Do** keep body text at 54ch or less, and every size on the seven-step scale.
- **Do** make every target at least 44px tall, and mark new-tab links with ↗ plus screen-reader text.
- **Do** open each section with a 1px ink rule and a heading-plus-lede header.

### Don't:
- **Don't** use vermilion for bullets, company names, numbers, arrows or decoration; it marks state only.
- **Don't** put a label, number or eyebrow above a heading.
- **Don't** add shadows or hover lift to page elements; only phone screenshots carry a shadow.
- **Don't** set prose in Geist Mono; mono is for dates, stacks and measurements.
- **Don't** use italic Fraunces or gradient text.
- **Don't** repeat a fact in a second section; link to where it already lives.
