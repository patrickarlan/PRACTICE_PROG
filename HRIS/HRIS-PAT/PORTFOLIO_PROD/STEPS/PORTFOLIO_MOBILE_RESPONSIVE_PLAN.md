# 📱 Portfolio Mobile Responsiveness Plan

> **Goal:** Make the macOS window shell, collapsible sidebar, PlayStation/presentation horizontal deck, and interactive panels feel native and effortless on phones (`320px–639px`) and tablets (`640px–1023px`) without changing the desktop design you already like.

---

## 🎯 Target Viewports to Test
- **Small Mobile (`320px–375px`):** iPhone SE / compact Android (tightest horizontal fit)
- **Standard Mobile (`390px–430px`):** Modern phones + bottom home-indicator safe area
- **Tablet (`768px–1023px`):** Transition point where the sidebar and peeking deck appear (`md:`)
- **Desktop (`1280px+`):** Current reference layout

---

## 📋 Step-by-Step Mobile Plan

### Step M1: Viewport Height, Safe Areas & Mobile Top Chrome (`App.tsx`, `Sidebar.tsx`, `HomePage.tsx`)
**Current behavior:** `App.tsx` uses `h-screen` (`100vh`) and hides the macOS top edge bar below `md`. On mobile browsers, `100vh` includes the collapsible URL/address bar, which can clip the bottom floating slide dock.

**Planned improvements:**
- [ ] Replace `h-screen` in `src/App.tsx` with `h-dvh` (`100dvh`) so mobile browser address bars never push the bottom slide dock off-screen.
- [ ] Add `pb-[calc(6.5rem+env(safe-area-inset-bottom))]` on mobile slide containers and `bottom-[calc(1rem+env(safe-area-inset-bottom))]` on the floating dock in `src/pages/HomePage.tsx` for iPhone/Android gesture-bar clearance.
- [ ] Add `overscroll-behavior-x: contain` on `.slide-deck` in `src/index.css` so horizontal touch swipes switch slides instead of triggering browser Back/Forward page navigation.
- [ ] Optionally echo the 3 tiny macOS dots (`#FF5F56`, `#FFBD2E`, `#27C93F`) subtly inside `Sidebar.tsx`'s mobile header bar so the window theme stays consistent on phones.

---

### Step M2: Hero & About Me Portrait Flow on Narrow Screens (`Hero.tsx`)
**Current behavior:** In **About Me** view, the overlapping circular portrait (`w-28 h-28`) uses `float-left` + `[shape-outside:circle(50%)]` even on `< sm` (`360px` phones), leaving only ~`140px` of horizontal space beside the circle for the heading and paragraph.

**Planned improvements:**
- [ ] Keep the `float-left` + `[shape-outside:circle(50%)]` curved text wrap scoped to `sm:` and above (`sm:float-left sm:[shape-outside:circle(50%)]`), where there is plenty of width.
- [ ] On `< sm` mobile screens, center the circular portrait cleanly at the top edge (`mx-auto -mt-14 mb-4 w-24 h-24` instead of `float-left`) so the **About Patrick** heading and bio get full card width without 1–2 word line breaks.
- [ ] Ensure Slide 0 (`Hero.tsx`) has extra mobile top spacing (`pt-20 md:pt-8` or `mt-10` clearance) so the overlapping top portrait never touches the fixed `h-14` mobile navbar.
- [ ] Stack **View My Projects** and **Get In Touch** cleanly on very small phones (`w-full sm:w-auto justify-center`).

---

### Step M3: Touch-Friendly Slides & Peeking Deck (`HomePage.tsx`, `index.css`)
**Current behavior:** Peeking neighbor slides are hidden on `< md` (`md:opacity-55`), and desktop tracks use `68%` width.

**Planned improvements:**
- [ ] Keep mobile at `100%` slide width (`--slide-w: 100%`) so copy remains readable, while optionally adding a subtle pill hint or visible edge arrow on the floating dock so first-time mobile visitors know they can swipe left/right.
- [ ] Guard all hover-only panel lift/dimming effects with `@media (hover: hover)` (or keep `md:` scoping) so tapping a card on a phone doesn't leave it stuck in a pseudo-hover state.
- [ ] Reset or preserve scroll position intentionally when swiping between slides on mobile (e.g., scroll to top if switching via the bottom dock/menu).

---

### Step M4: Card Padding, Lists & Typography Tuning (`ProjectsSection.tsx`, `ProjectsPage.tsx`, `SkillsSection.tsx`, `TechCarousel.tsx`, `ContactSection.tsx`)
**Current behavior:** Desktop-sized paddings (`p-8`, `p-14`, `text-3xl`) and `list-inside` bullets can look slightly tight on `320px–375px` screens.

**Planned improvements:**
- [ ] **Projects (`ProjectsSection.tsx` & `ProjectsPage.tsx`):** Use `p-5 sm:p-8` on mobile cards and compact `text-xs` header links so project badges and external links don't collide.
- [ ] **Tech Stack & Skills (`TechCarousel.tsx`):** Use `grid-cols-2 md:grid-cols-3` for the expanded directory so mobile doesn't become a 25-row vertical stack, and apply `leading-tight` / `text-xs` for multi-word items like `Hardware Troubleshooting` and `Entity Framework Core`.
- [ ] **Experience Timeline (`SkillsSection.tsx`):** Switch bullet lists from `list-inside` to `list-outside pl-4` so wrapped multi-line bullets align neatly under the text instead of under the bullet dot.
- [ ] **Contact (`ContactSection.tsx`):** Scale padding (`p-6 sm:p-14`), heading (`text-2xl sm:text-5xl`), and email button (`px-4 sm:px-6 text-xs sm:text-sm`) so `patrickAB28th@gmail.com` + copy icon fits comfortably on `320px` phones without clipping.

---

### Step M5: Mobile Browser Verification Checklist
- [ ] Test in Chrome/Edge DevTools at `320x568`, `375x667`, `390x844`, and `768x1024` across **Plum**, **Noir**, **Teal**, **Amber**, and **Google** themes.
- [ ] Confirm zero horizontal page overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
- [ ] Confirm vertical scrolling inside `Projects` and `Skills` (both collapsed & expanded) does not accidentally trigger horizontal slide swipes.
- [ ] Confirm **About Me** portrait never clips under the mobile header bar (`h-14`).
- [ ] Confirm **Copy Email**, **ThemeToggle**, **Resume** download, and the mobile slide-out drawer all work cleanly with touch taps.
