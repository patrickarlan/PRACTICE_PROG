# Portfolio Polish Review & Test Checklist

Quick reference of **Steps 1–10** plus all layout, resume, animation, and color-theme retouches so you can review and test everything tomorrow (`npm run dev` inside `PORTFOLIO_PROD`).

---

## 1. Full Build & Polish Summary (Steps 1–10 + Retouches)

| Step | Files | Status / Notes |
|---|---|---|
| **Step 1: Semantic Tokens & Base** | `src/index.css`, `index.html` | Registered `brand-bg`, `brand-surface`, `brand-muted`, `brand-text`, `brand-accent`, and `brand-deep` in `@theme` + smooth radial background. *(Note: `index.html` `<title>` still says `portfolio-prod` if you want to rename it tomorrow.)* |
| **Step 2: Semantic Footer** | `src/components/Footer.tsx` | Frosted footer with semantic tokens, Resume download (`/Patrick_Arlan_Resume.pdf`), and Chat (Beta) placeholder alert. |
| **Step 3: Social Links** | `src/components/SocialLinks.tsx` | Reusable inline-SVG icons (GitHub, LinkedIn, Facebook, Instagram) with `rel="noreferrer noopener"` and `aria-label`. |
| **Step 4: Route-Aware Sticky Navbar** | `src/components/Navbar.tsx`, `src/utils/smoothScroll.ts` | Sticky frosted header with **Home / Projects / Skills / Contact** using eased `requestAnimationFrame` `smoothScrollToId` (works from both `/` and `/projects`), plus Socials, **ThemeToggle**, **Resume**, and **Chat**. |
| **Step 5 + Retouch: Repeatable Scroll Blur/Fade** | `src/hooks/useInView.ts`, `src/components/ScrollReveal.tsx` | `useInView` (`threshold = 0.35`, `rootMargin = '-80px 0px -60px 0px'`, `once = false`) triggers symmetric blur + scale + fade (`blur-[8px] scale-[0.95]` ↔ `blur-0 scale-100`) when scrolling **both down and up**. |
| **Step 6 + Retouch: Tech Marquee** | `src/components/TechCarousel.tsx`, `src/index.css` | Seamless `32s` horizontal marquee of resume skills with `.marquee-mask` edge fade. Pauses reliably on cursor hover (`.marquee-container:hover`) and keyboard focus (`:focus-within`). |
| **Hero & About Retouch** | `src/components/Hero.tsx`, `src/components/BentoGrid.tsx`, `src/components/AboutCard.tsx` | Hero updated to *"My React Portfolio"* badge, **Patrick Arlan R. Brequillo** + gradient divider + **Computer Engineer** title, and formal resume intro. Removed `InteractiveWidgetCard`, `TechStackCard`, and `FeaturedProjectCard`; `AboutCard` is a minimal borderless panel with appearing frosted hover/focus card (`scale-[1.015]`). |
| **Step 7: Projects Showcase & Archive** | `src/components/ProjectsSection.tsx`, `src/pages/ProjectsPage.tsx` | Updated with real resume projects (**HRIS at Finteq**, **AFICS Thesis**, **Dynamics 365 ERP Reports**, plus **Portfolio** on `/projects`), appearing hover/focus panels (`scale-[1.015]`), and sibling dimming (`md:group-hover/list:opacity-60`). |
| **Step 8: Skills, Experience & Education** | `src/components/SkillsSection.tsx` | `#skills` (`scroll-mt-20`) with `<TechCarousel />`, **Experience** (HSN Philippines Technical Support Representative + Finteq Solutions Inc. + McDonald's Eastland Heights), and **Education** (RTU – Pasig BS CpE 2022–2026 + Antipolo City SHS STEM), using appearing hover/focus panels. |
| **Step 8b + 9: Contact & Section Dividers** | `src/components/ContactSection.tsx`, `src/pages/HomePage.tsx` | `#contact` (`scroll-mt-20`) with one-click Copy Email (`patrickAB28th@gmail.com`), `mailto:`, `<SocialLinks />`, Antipolo City location, and appearing hover/focus panel (no unfocused top glare). Tightened section padding + added subtle `SectionDivider` lines in `HomePage.tsx`. |
| **Step 10: App Shell + 4 Color Themes** | `src/App.tsx`, `src/components/ThemeToggle.tsx`, `src/index.css` | Semantic `selection:` highlight tokens in `App.tsx`, plus 4 switchable themes in the navbar (`Plum` default, `Noir` white/grey/black, `Teal` midnight navy/teal, `Amber` slate/gold) saved to `localStorage`. |

---

## 2. Quick Browser Test Checklist (For Tomorrow)

### Theme Testing (Pick Your New Default)
- [ ] Click the **Plum / Noir / Teal / Amber** button in the top-right navbar to compare all 4 themes across Hero, About, Projects, Skills, Contact, and `/projects`.
- [ ] Decide which theme you want as the permanent default (and whether to keep or hide the switcher).

### Navigation & Scroll Effects
- [ ] Clicking **Home**, **Projects**, **Skills**, **Contact**, and **Get In Touch** glides smoothly past intermediate sections and lands cleanly below the sticky navbar.
- [ ] From `/projects`, clicking any navbar link or the **Patrick.dev** logo navigates back to `/` cleanly.
- [ ] Scrolling **down** and **back up** visibly blurs, scales, and fades panels at both the top navbar edge and bottom screen edge.
- [ ] Hovering or focusing **About**, **Projects**, **Experience**, **Education**, and **Contact** reveals the frosted panel + subtle scale with **no top white glare** when unfocused.
- [ ] Hovering or focusing a skill badge in the **Tech Carousel** pauses rotation.

### Content, Links & Polish Items Left
- [ ] Verify `/Patrick_Arlan_Resume.pdf` downloads properly from both Navbar and Footer.
- [ ] Verify **Copy Email** (`Copied!`), **Send Direct Email**, and all 4 social links.
- [ ] Optional tomorrow: update `<title>` in `PORTFOLIO_PROD/index.html` from `portfolio-prod` to `Patrick Arlan | Computer Engineer`.
- [ ] Optional tomorrow: add mobile hamburger menu (navbar links hide below `md`) and specific GitHub repo URLs per project.

---

## 3. Latest Verification
- `npm run lint` (`oxlint`): **0 errors** (1 pre-existing warning in `src/components/Footer.tsx` for `new Date().getFullYear()`).
- `npm run build` (`tsc -b && vite build`): **passed** (`1.41s`).
