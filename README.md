# Nexus Tech Society — Community Website

A modern, responsive, multi-page website for **Nexus Tech Society**, an independent non-profit collective dedicated to empowering developers, engineers, and digital innovators through open hackathons, technical masterclasses, mentorship circles, and collaborative open-source projects.

---

## Project Overview

Nexus Tech Society provides an open community platform connecting aspiring developers with seasoned industry leads. The website showcases the organization's mission, scheduled conferences and hackathons, photo memories from community gatherings, and clear avenues to join as a member, speaker, or mentor.

### Live Deployment

- **Live Website:** [https://togin-dennis.github.io/stage2/](https://togin-dennis.github.io/stage2/)
- **Source Repository:** [https://github.com/Togin-Dennis/stage2](https://github.com/Togin-Dennis/stage2)

### Key Highlights

- **Dark / Light Mode Toggle:** Persistent theme switcher across all pages powered by CSS custom properties and `localStorage`.
- **Interactive Image Carousel:** Auto-playing community showcase slider on the Home page with pause/play controls, pagination dots, and touch swipe support.
- **Interactive Event Hub:** Dynamic keyword search, category filtering, date/title sorting, live result counters, and an interactive Event Details modal with spot reservation feedback.
- **Filterable Photo Gallery & Lightbox:** Category-filtered 9-photo grid featuring a custom Vanilla JavaScript lightbox with keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`).
- **Scroll Reveal & Back-to-Top:** Smooth `IntersectionObserver` scroll reveal animations and floating quick-return button (respecting `prefers-reduced-motion`).
- **Accessible Contact & Membership Portal:** Interactive form with client-side validation, live character counter, and one-click membership tier prefill.
- **Fluid Multi-Device Layouts:** Crafted with CSS Grid and Flexbox, tested across desktop, laptop, tablet, and mobile displays.

---

## Technologies Used

- **HTML5:** Semantic architecture (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), structured heading hierarchy, accessibility attributes (`aria-current`, `aria-label`, `aria-expanded`, `aria-hidden`), and native form controls.
- **CSS3:** Custom properties (`:root` tokens), CSS Grid, Flexbox, fluid typography, subtle micro-interactions, responsive media queries, and `prefers-reduced-motion` accessibility support.
- **Vanilla JavaScript (ES6+):** Pure client-side controller managing mobile drawer state, sticky header scroll elevation, gallery lightbox, modal dialogues, and form validation.

---

## Pages Included

The website consists of 5 dedicated pages linked through a unified navigation bar and footer:

1. **Home (`index.html`):**
   - High-impact hero section with primary and secondary calls to action.
   - Community statistics counter (active members, annual events, mentors, satisfaction rate).
   - Core Pillars section highlighting hackathons, masterclasses, mentorship, and open-source labs.
   - Upcoming events preview and an interactive 5-slide community highlights carousel.
   - Membership invitation banner.

2. **About Us (`about.html`):**
   - Detailed organization background and founding story.
   - Strategic Mission and Vision feature cards.
   - Four Core Values: Technical Excellence, Radical Inclusivity, Open Knowledge, and Human-Centered Tech.
   - The Nexus Advantage highlighting zero paywalls, project-based mastery, and direct industry pipelines.
   - Community leadership board profiles.

3. **Our Events (`events.html`):**
   - Live keyword search, category filter bar, and sorting dropdown (Soonest First, Latest First, Title A–Z).
   - Six structured event cards with dates, venues, categories, and descriptions.
   - Interactive Event Details modal dialog with full schedule details and free spot reservation confirmation.
   - Speaker proposal and event sponsorship call-to-action banner.

4. **Our Gallery (`gallery.html`):**
   - Category filter pills (`All Photos`, `Conferences & Community`, `Hackathons & Awards`, `Workshops & Labs`).
   - Responsive 9-card image grid showcasing keynotes, coding sprints, robotics labs, and community retreats.
   - Hover zoom effects with gradient metadata overlays.
   - Full-featured Vanilla JavaScript lightbox modal with next/previous controls and keyboard arrow navigation.

5. **Contact / Join (`contact.html`):**
   - Direct communication channels (email, phone, headquarters address, office hours).
   - Vector social media links (GitHub, LinkedIn, Twitter/X, Discord).
   - Inquiry form with client-side validation, live character counter, and instant confirmation feedback.
   - Three interactive community membership tier cards that scroll to and pre-fill the application form.

---

## Project Structure

```
├── index.html                   # Home page
├── about.html                   # About Us page
├── events.html                  # Events listing & details modal
├── gallery.html                 # Community photo gallery & lightbox
├── contact.html                 # Contact details, membership & inquiry form
│
├── css/
│   └── style.css                # Master stylesheet with design system tokens
│
├── js/
│   └── script.js                # Vanilla JavaScript controller
│
├── assets/
│   ├── images/
│   │   ├── logo.png             # Raster PNG brand logo
│   │   ├── logo.svg             # Vector SVG brand logo
│   │   ├── hero.jpg             # Hero background photograph
│   │   ├── about.jpg            # Community collaboration photograph
│   │   ├── event-1.jpg to 6.jpg # 6 event photographs
│   │   └── gallery/
│   │       ├── gallery-1.jpg to 9.jpg # 9 gallery photographs
│   │
│   └── icons/                   # Vector SVG icons
│
├── Project_Report_Togin_Dennis.docx # Stage 2 Applied Learning Project Report
└── README.md                    # Project documentation
```

---

## Design System & Palette

The visual identity is built around a modern, high-trust developer collective theme:

| Role                        | Color                    | Hex Code              |
| :-------------------------- | :----------------------- | :-------------------- |
| **Primary Brand**           | Vibrant Indigo           | `#4f46e5`             |
| **Accent / Highlight**      | Electric Cyan            | `#06b6d4`             |
| **Dark Neutral / Headings** | Deep Slate Navy          | `#0f172a`             |
| **Body Text**               | Slate                    | `#334155`             |
| **Muted Text**              | Cool Slate Gray          | `#64748b`             |
| **Light Surfaces**          | Soft Slate / Crisp White | `#f8fafc` / `#ffffff` |

### Responsive Breakpoints

- **Desktop:** Viewports `769px` and above (multi-column grids, horizontal navbar).
- **Tablet:** Viewports `577px` to `768px` (2-column grids, mobile drawer navigation).
- **Mobile:** Viewports `576px` and below (single-column cards, full-width touch targets, compact headers).

---

## Getting Started

The website is completely static and has no build steps or dependencies.

### Option 1: Direct File Opening

Double-click `index.html` (or right-click and select **Open with** your preferred browser: Chrome, Firefox, Safari, Edge).

### Option 2: Local HTTP Server (VS Code Live Server)

- In VS Code, right-click `index.html` and choose **"Open with Live Server"**.
- Alternatively, run Python's built-in HTTP server:
  ```bash
  python -m http.server 5500
  ```
  Then navigate to `http://localhost:5500` in your browser.
