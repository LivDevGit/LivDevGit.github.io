# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally:

- **Hiring managers and recruiters** filling a full-time mobile or AI role. They skim to judge whether Liviu can ship, and whether to start a conversation.
- **Freelance and consulting clients**: startup founders and companies who want an iOS app built, or AI added to an existing product. They want evidence that he can take an idea to the App Store on his own.

Both want proof of shipped, working software, then a way to get in touch.

## Product Purpose

The personal portfolio of Liviu Iorga, an indie iOS developer and ML engineer. It shows his shipped apps and turns visitors into conversations, either job offers or freelance work. Success means a visitor reaches the contact section, or opens an App Store link, convinced that he ships.

## Positioning

One engineer with four edges that rarely come together, all of which the site must carry:

1. **Ships real native iOS apps** that are live and earning, not side projects.
2. **AI that works inside products**: on-device ML (Core ML, Metal) and LLM-powered features, not demos.
3. **Explains clearly**: a computer science teacher who communicates trade-offs to teams.
4. **Systems thinking**: an automation and control systems background, with an MSc in Machine Learning, Robotics & Control in progress.

## Operating Context

- A static site hosted on GitHub Pages at LivDevGit.github.io: the portfolio (`index.html`) and an Elyr product page (`elyr/index.html`). Both share `assets/base.css` and the compiled Tailwind in `assets/site.css`. Portfolio sections: Hero (with an App Store shelf), Apps, Research, Experience, Contact.
- For search and AI search: `robots.txt`, `sitemap.xml`, `llms.txt`, and JSON-LD in each page (Person, MobileApplication, FAQPage). When app facts or counts change, update them in the page, its JSON-LD and `llms.txt` together, and bump `lastmod` in the sitemap. The CV is deliberately not published on the site (it carries private contact details); LinkedIn stands in for it.
- Visitors arrive from CVs, LinkedIn and App Store links, on desktop and phones.
- `src/` holds an older React (Figma export) version of the site that is not deployed; it mirrors the Apps data.

## Capabilities and Constraints

- **Stack claim: Swift first, React Native too.** The featured apps (Elyr, Grade Studio, Nura) are native Swift/SwiftUI; Nura was migrated from React Native. React Native and Expo stay on the site as real, current experience for cross-platform work.
- **App order is fixed:** Elyr first, Grade Studio second, Nura third.
- **Six apps are live on the App Store** (developer page id1896557716, first release May 20, 2026): Elyr, Grade Studio, Nura, Verve, Forma and Echoes. Only the first three are featured.

## Brand Commitments

- Name: Liviu Iorga. The site's logo mark is `src/imports/IMG_0102.JPG`, and the portrait is a working photo, `src/imports/IMG_3041.jpg` (cropped to `assets/img/portrait.webp` and `assets/img/avatar.webp`). The formal suit portrait `src/imports/pozacv.JPG` is no longer used on the site.
- App names and icons are used exactly as they appear on the App Store.

## Evidence on Hand

- **Elyr: Aesthetic Home Widgets** (App Store id6796691588): 1,000+ downloads, 80+ Pro purchases and ~8% free-to-Pro conversion in the first month after launch (Aug 15, 2026), with no paid acquisition. Icon and screenshots are in `src/imports/elyr*`.
- **Grade Studio: AI color grading and film camera** (id6771443625): on-device AI looks, reference color matching, and 56 live film and cinema grades. Assets are in `src/imports/grade*`.
- **Nura: Smart Calorie Tracker** (id6770693757): voice, text, photo and barcode logging, AI insights, and local-only storage. Assets are in `src/imports/nura*`.
- About a year of teaching computer science, and an MSc in progress.
- **Absent:** there are no testimonials, client logos, case studies or press. Future work must not invent them.

## Product Principles

1. **Proof before claims.** Live apps, real numbers and App Store links carry the argument, and adjectives follow.
2. **Speak to both readers at once.** Every section should work for a hiring manager and a freelance client without forking the page.
3. **Native craft is the message.** The site itself should feel as considered as an Apple-platform app.
4. **Plain and clear.** Explain like the teacher he is: no jargon walls.
