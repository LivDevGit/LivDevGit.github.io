# Figma Redesign Prompt — Liviu Iorga Portfolio

## Overview

Redesign the existing DevPortfolio website (screenshots attached) for **Liviu Iorga**, an indie iOS developer, automation engineer, ML master's student, and CS teacher based in Iași, Romania. The redesign should keep the existing dark-themed, single-page scroll structure but update all content, branding, and visual style to reflect Liviu's actual identity.

---

## Personal Information to Use

- **Name:** Liviu Iorga
- **Email:** contact.liviuiorga@gmail.com
- **Phone:** 0775 103 379
- **Location:** Iași, Romania

---

## Hero Section (Section 1)

**Keep the general structure** (full-height centered layout, dark background, nav at top).

### Navigation
- Logo/Brand: `<LiviuIorga />`  (instead of `<DevPortfolio />`)
- Nav links: Home · About · Apps · Contact
- Remove "Skills" and "Projects" — replace with "Apps"

### Hero Text
- Eyebrow label: `Hello, I'm`
- Main headline: `Liviu Iorga`
- Subtitle: `I'm an` **`Indie iOS Developer`** `&` **`ML Engineer`**
  - "Indie iOS Developer" = teal/emerald color (same style as current)
  - "ML Engineer" = violet/purple color (same style as current)
- Body copy:
  > I build smart mobile apps powered by AI — from calorie trackers to retro cameras. Automation engineer by diploma, machine learning master's student, and CS teacher by day.

### CTA / Social Icons
- Keep "View My Work" button → rename to **"See My Apps"**
- Keep the 3 social icon circles. Update links to:
  - GitHub icon (https://github.com/LivDevGit)
  - LinkedIn icon (https://www.linkedin.com/in/liviu-andrei-iorga-panaite-36214b2b6?utm_source=share_via&utm_content=profile&utm_medium=member_ios)
  - Email icon (contact.liviuiorga@gmail.com)
- Remove the down-arrow floating icon (it overlaps the button, looks broken)

---

## About Section (Section 2)

**Keep 2-column layout** (text left, 4 trait cards right).

### Left Column — Heading & Bio
- Section title: `About Me`
- Subheading: `Building apps that make people's lives a little better`
- Body:
  > I'm a software engineer with a background in automation and control systems, currently doing a master's in Machine Learning, Robotics & Control. I've been teaching computer science for over a year, and in parallel I've been building and shipping iOS apps — 4 published on the App Store so far.
  > 
  > I use React Native, TypeScript, Firebase, and RevenueCat to ship full-featured apps with AI integrations. When I'm not coding or teaching, I'm creating content about indie dev life.

- Tags below the bio (pill badges): `Indie Developer` · `iOS Apps` · `AI & ML` · `CS Teacher`

### Right Column — 4 Trait Cards (keep grid layout)
Replace existing cards with:

1. **Icon: mobile phone** — `Shipping Real Apps` — Publishing to the App Store and iterating based on real user data.
2. **Icon: brain/AI** — `AI-First Thinking` — Building ML integrations into everyday mobile experiences.
3. **Icon: people/group** — `Teaching & Sharing` — CS teacher and content creator explaining the indie dev journey.
4. **Icon: code brackets** — `Full-Stack Mobile` — React Native, TypeScript, Firebase, RevenueCat end-to-end.

---

## Skills Section — REMOVE ENTIRELY

Remove the "Skills & Technologies" section with progress bars. It doesn't fit Liviu's positioning and adds clutter. The apps section already communicates expertise.

---

## Apps Section (replaces "Projects") — Section 3

**Section title:** `My Apps`
**Subtitle:** `4 apps live on the App Store — each solving a real problem.`

### Featured Apps (2-column grid, large cards)

**App 1 — Nura**
- Title: `Nura — Smart Calorie Tracker`
- Description: `An AI-powered nutrition tracker that lets you log meals by photo or voice, tracks macros, and gives personalized dietary insights. Built with React Native, Firebase, and a custom food database.`
- Tags: `React Native` · `AI` · `Firebase` · `RevenueCat`
- App Store link: https://apps.apple.com/in/app/nura-smart-calorie-tracker/id6770693757
- **Note for designer:** The first 4 screenshots provided are from the Nura app — use them as the card's hero image/preview.

**App 2 — Verve**
- Title: `Verve — Defy your Fridge`
- Description: `Point your camera at any ingredients and Verve generates creative recipes using computer vision and AI. No more "what do I cook today?" Built with React Native and YOLOv8-based detection.`
- Tags: `Computer Vision` · `React Native` · `AI` · `Recipe Generation`
- App Store link: https://apps.apple.com/in/app/verve-defy-your-fridge/id6768292425

### Other Apps (3-column grid, smaller cards)

**App 3 — RetroSnap**
- Title: `RetroSnap — Time in a Frame`
- Description: `A retro film camera app that applies authentic Fuji-style effects to your photos. Built for the aesthetic-obsessed iPhone photographer.`
- Tags: `React Native` · `Photography` · `Skia`
- App Store link: https://apps.apple.com/in/app/retrosnap-time-in-a-frame/id6771443625

**App 4 — Echoes**
- Title: `Echoes — Listen to yourself`
- Description: `A mood journal that helps you track your emotional patterns over time. Log emotions daily, visualize your mood history, and develop self-awareness.`
- Tags: `React Native` · `Mental Health` · `Firebase`
- App Store link: https://apps.apple.com/in/app/echoes-listen-to-yourself/id6773039017

### Card Design Notes
- Each card: project image thumbnail at top, title, short description, tech tags (pill badges), App Store icon link button
- On hover: subtle lift or glow border effect (keep consistent with current style)
- **Remove "View All Projects" button** — all 4 apps are listed here, there is no separate page

---

## Contact Section (Section 4)

**Keep the 2-column layout** (form left, contact info right).

### Section Header
- Title: `Get In Touch`
- Subtitle: `Open to freelance projects, consulting, and conversations about AI apps.`

### Left Column — Contact Form
Keep the same form fields:
- First Name / Last Name (2-col)
- Email
- Subject
- Message
- Submit button: `Send Message` (keep green/teal button style)

### Right Column — Contact Details

**"Let's connect" heading stays.**

Body copy:
> I'm available for freelance mobile development and AI integrations. Whether you have an app idea or just want to talk about indie dev, I'm listening.

**Contact info cards (3 cards, same icon+label+value style):**
1. 📧 Email — contact.liviuiorga@gmail.com
2. 📞 Phone — 0775 103 379
3. 📍 Location — Iași, Romania

**Follow me icons:**
- GitHub
- LinkedIn
- TikTok (replace Twitter/X)
- Email

---

## Footer

Update copyright line:
> © 2025 Liviu Iorga. Designed & built with ❤️ using React Native & Expo.

---

## Visual Style Preservation

Keep all of the following from the current design:
- Dark navy/near-black background color scheme
- Teal/emerald accent for primary CTAs and icon highlights  
- Violet/purple accent for secondary highlights (subtitle text)
- White text on dark backgrounds
- Rounded card components with subtle dark borders
- Green pill badges for tech tags
- Same font sizing hierarchy (large hero name, smaller subtitle, small body)
- Star/particle subtle background on the hero section
- Teal underline accent below section headings

---

## What to Remove

- All references to "Alex Johnson"
- The Skills & Technologies section (progress bars)
- "View All Projects" button
- Twitter icon (replace with TikTok)
- Any San Francisco, CA references
- The floating arrow icon in the hero that overlaps the CTA button
