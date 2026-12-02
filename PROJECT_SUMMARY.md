# Local Seba (লোকাল সেবা) — Project Summary & AI Evaluation Handoff

> **Purpose of this Document:**  
> This file gives an external AI (Claude / Cloud AI) a complete, accurate technical and product overview of the **Local Seba** project as it exists today, so it can assess:
> 1. **Completion status** (how much is built vs. remaining),
> 2. **What work is left** (backend, Android packaging, unwired UI, admin, compliance), and
> 3. **Recommended launch strategy & timeline** (MVP vs. full production Android launch).

---

## 1. Executive Overview & Product Vision

- **App Name:** Local Seba (`লোকাল সেবা`)
- **Tagline:** *All Local Services in One Place | সকল লোকাল সেবা, এক জায়গায়*
- **What It Is:** A hyper-local, location-based service marketplace for Bangladesh (initially scoped to **Bhola Sadar's 13 Unions**). It connects local customers with nearby skilled service providers (Electricians, Masons/Rajmistri, Plumbers, Home Tutors, Auto Drivers, Mechanics, Doctors, Technicians, etc.).
- **Target Platform:** The owner plans to launch this as an **Android app** (and web/PWA marketplace).
- **Current Technical Reality (Important for Assessment):**  
  Right now, the project is a **Frontend-Only Responsive Web App & PWA Prototype** (`HTML5 + CSS3 + Bootstrap 5.3.3 + Vanilla JS`) hosted inside a Vite project scaffold. **There is no backend database, no live API/auth server, no Admin Panel, and no native Android (`android/` / Kotlin / Capacitor / TWA) wrapper yet.**

---

## 2. Current Tech Stack & File Structure

| File / Path | Role & Current State |
|---|---|
| `index.html` (1,228 lines) | Complete single-page UI: Header (Logo, Location Picker, Live Search, Desktop Nav, Language Toggle), 6 App Views, Dark Marketplace Footer, Mobile Bottom Nav, and 6 Bootstrap Modals. |
| `css/style.css` (1,972 lines) | Custom Material Design 3-inspired theme, mobile-first layout, desktop horizontal provider cards, split-pane chat UI, footer grid, and responsive breakpoints. |
| `js/app.js` (2,251 lines) | All client-side state, `TRANSLATIONS` (EN/BN), 13 Bhola Sadar unions, 28 service categories, mock providers, `localStorage` persistence, search, chat simulation, and profile/auth flows. |
| `manifest.json` | Basic PWA manifest (`display: standalone`, `theme_color: #0F4C81`, external Flaticon icon URLs). |
| `sw.js` | Stale-while-revalidate Service Worker caching `/`, `/index.html`, `/css/style.css`, `/js/app.js`, `/manifest.json` (**Note:** not registered in `js/app.js` yet). |
| `package.json` & `vite.config.ts` | Vite + React/Tailwind/Express dependencies installed in template, though **`src/App.tsx` is an empty stub** and the live app runs directly from root `index.html`, `css/style.css`, and `js/app.js`. |
| `metadata.json` | App metadata (`Local Seba`). |

---

## 3. What Is Already Built (Completed in Frontend Prototype)

Overall **UI/UX & Client-Side Prototype Progress: ~80–85%**

### A. Core Discovery & Location Scoping
- **Bhola Sadar Union Selector:** 13 official unions (`All Unions`, Rajapur, Purba Ilisha, Paschim Ilisha, Char Samaiya, Bapta, Dhania, Shibpur, Alinagar, Char Shibpur, Velumia, Veduria, North Dighaldi, South Dighaldi) with modal picker and live filtering of home grids.
- **28 Local Service Categories:** Carpenter, Mason, Electrician, Plumber, Auto Driver, Home Tutor, House Rent, Mechanic, Cleaning, Delivery, Beauty & Salon, Doctor & Medical, AC Tech, Fridge Tech, Mobile Repair, Painter, Tiles Worker, Welder, Computer Repair, Internet Tech, Generator Mechanic, Motorcycle Mechanic, Nurse & Caregiver, Lawyer, Photographer, Tailor, etc.
- **Home Discovery Sections:** Welcome Hero Banner, Top 8 Categories Grid (+ "See All" 28-category view), Top Rated Providers, Pro/Boosted Providers, Recently Active Providers, and Providers Near You.
- **Provider Cards:** Responsive layout (stacked on mobile, horizontal marketplace cards on desktop/tablet) showing avatar, verified badge, name, category/profession, union location, rating, experience, bio, online badge, favorite heart button, **Call** button (opens Quick Call modal with `tel:` dialer), and **Chat** button.

### B. Search, Profiles & Role Switching
- **Global Live Search:** Single search bar matching both service categories and service providers (by name, phone, category, union, bio) with instant dropdown results.
- **Provider Detail Modal:** Full provider modal showing avatar, verified tick, rating & review count, experience, working area, bio, sample reviews, favorite toggle, direct call, and send message.
- **Dual-Role Account System (Customer & Provider):**
  - **Customer Dashboard:** Edit photo/name/phone/union, select favorite category chips, view saved providers, quick stats.
  - **Service Provider Dashboard:** Availability toggle (Online/Busy), Boosted badge, full profile edit form (photo URL, name, profession, phone, category, union, experience, working hours, bio, boost toggle) synced to `localStorage`.
- **Add Service Flow:** Modal form allowing providers to publish a new listing directly into the local provider list.

### C. Messaging UI (Simulated)
- **Messenger/WhatsApp-Style Chat View:** Split-pane view on desktop; 2-screen list-to-chat navigation with back button on mobile.
- **Features:** Conversation search, unread count badges, online/offline status dots, quick-reply chips, header call/profile shortcuts, and simulated `1.2s` auto-reply.

### D. Bilingual Support, Navigation & Footer
- **Language Switcher (`বাংলা | English`):** Translates UI labels, categories, unions, and provider cards dynamically and persists choice in `localStorage`.
- **Responsive Navigation:** Separate **Mobile Bottom Navigation** (Home, Saved, floating `+` Add Service button, Messages, Profile) and **Desktop Top Header Navigation**.
- **Marketplace Footer:** 6-column responsive dark footer (Company, Support, Resources, For Service Providers, Follow Us, Contact with Email/WhatsApp/Phone).

---

## 4. What Is Mocked, Unwired, or Missing for Production & Android Launch

### 1. Backend, Database & Storage (0% Built — Critical)
- **Current State:** Everything uses hardcoded mock arrays (`DEFAULT_PROVIDERS`, `conversationsData`) and browser `localStorage` (`loc_sheba_*`). Data disappears if cache is cleared and cannot be shared between users.
- **Needed:**
  - Cloud database (e.g., **Firebase Firestore** or **PostgreSQL / Supabase / Node+Express**) for users, providers, categories, unions, reviews, and chats.
  - Cloud media storage (e.g., **Firebase Storage / Cloudinary / S3**) for real profile photo uploads (currently only accepts image URLs) and NID/verification documents.

### 2. Real Authentication & Security (UI Only — Critical)
- **Current State:** Login, Signup, Google/Facebook buttons, and Forgot Password only set `localStorage.setItem('loc_sheba_logged_in', 'true')` with no real validation.
- **Needed:**
  - Real Phone OTP (crucial for Bangladesh users) + Email/Password + Google Sign-In (e.g., **Firebase Auth**).
  - Role-based access control (Customer vs. Verified Provider vs. Admin).

### 3. Real-Time Chat, Booking & Reviews (Simulated — High Priority)
- **Chat:** Replace `setTimeout` mock replies with real-time messaging (Firestore listeners or WebSockets/Socket.io) + push notifications (**FCM**).
- **Bookings / Job Requests:** Customer dashboard currently shows static hardcoded stats (`04 Booked Jobs`, `03 Active Chats`). There is no job request / hire / booking status lifecycle yet.
- **Reviews & Ratings:** `openProviderProfileModal` displays 3 hardcoded sample reviews; customers cannot submit real reviews/ratings yet.

### 4. Admin Panel & Trust/Safety (0% Built — Critical)
- Mentioned in codebase comments as planned for future connection, currently non-existent:
  - Provider verification workflow (NID/phone verification approval before getting the `Verified` checkmark).
  - Boosted / Pro listing management & monetization (e.g., bKash / Nagad / SSLCommerz integration or manual admin approval).
  - CMS management for footer pages (About Us, FAQ, Terms, Privacy Policy, Guidelines) and user/provider moderation & report handling.

### 5. Unwired UI Elements & Minor Frontend Gaps
- **Filter Modal (`#filterModal`):** HTML exists in `index.html` (filter by category, union, min rating, verified only, boosted only), **but no JS click trigger or filter submit handler is connected in `js/app.js`**.
- **Category Sort Dropdown (`#catListSortSelect`):** Options (`rating`, `experience`, `recent`) exist in `index.html`, **but no `change` event listener is wired in `js/app.js`**.
- **Home "See All" Triggers (`.filter-trigger-section`):** `data-filter="top_rated"` and `data-filter="boosted"` spans exist in `index.html`, **but no click handlers are wired**.
- **Placeholder Footer & Policy Pages:** Terms & Conditions, Privacy Policy, Cookie Policy, Provider Guidelines, Verification Process, About Us, FAQ, Report a Problem have `#` / placeholder links. (**Privacy Policy & Terms are mandatory for Google Play Store approval.**)
- **Minor Mixed-Language Strings:** A few hardcoded strings in `js/app.js` and `index.html` still mix or hardcode one language (e.g., `providerProfileModal` headings like `অভিজ্ঞতা (Experience)`, `কর্মক্ষেত্র (Working Area)`, `আমার সম্পর্কে (About)`, `গ্রাহকদের রিভিউ (Reviews)`, `"${unionName}, ভোলা সদর"`, dropdowns showing `(${c.en})`, quick-reply chat chips only in Bengali, and `provEdit*` default values).
- **Production Build Check:** Since the app loads `/css/style.css` and `/js/app.js` directly from root rather than `src/App.tsx`, Vite's `vite build` output (`dist/`) must be configured (e.g., moving static assets to `public/` or bundling via Vite entry) before deploying to production hosting.

### 6. Android App Packaging & Play Store Requirements (0% Built — Critical for Android Launch)
- **Current State:** Web/PWA files exist (`manifest.json`, `sw.js`), **but:**
  - `sw.js` is **not registered** in `js/app.js` or `index.html`.
  - `manifest.json` points to external `cdn-icons-png.flaticon.com` icons instead of local app icons (`192x192`, `512x512`, maskable).
  - No **Capacitor** (`@capacitor/android`) or **TWA / Bubblewrap** Android project exists yet.
- **Needed for Android Launch:**
  1. Decide Android strategy: **Capacitor** (wraps web app into native `.apk`/`.aab` with native plugins for Camera, Push Notifications, Phone Dialer, Back Button handling) OR **TWA (Bubblewrap)** (requires hosted HTTPS PWA + Digital Asset Links `assetlinks.json`) OR **Native Kotlin / React Native**.
  2. Hardware Back Button handling (so Android Back closes modals/chat screen instead of exiting the app).
  3. Proper image upload (Camera/Gallery picker) instead of pasting an image URL.
  4. Play Store compliance: Privacy Policy page, Account Deletion flow (Play Store policy requirement), Data Safety declaration, App Signing Keystore, Store listing graphics.

---

## 5. Questions for Claude / Cloud AI to Answer

Based on the project state above, please analyze and provide:
1. **Current Completion Assessment:** Exact percentage breakdown (Frontend UI/UX vs. Backend vs. Admin vs. Android Readiness).
2. **Missing Critical Features Checklist:** Prioritized into **P0 (Must-have before any public launch)**, **P1 (Important shortly after launch)**, and **P2 (Future growth)**.
3. **Recommended Architecture for Fast Launch:**
   - Best backend stack (e.g., Firebase Auth + Firestore + Storage + FCM vs. Supabase vs. Custom Node/Express + PostgreSQL) for a solo/small-team Bangladesh local marketplace.
   - Best Android approach (Capacitor vs. TWA vs. React Native) given the existing HTML/CSS/JS codebase.
4. **Launch Readiness & Timeline Recommendation:**
   - What a realistic **Soft Launch / Beta (Bhola Sadar pilot)** date/timeline looks like vs. a **Full Public Play Store Launch**.
   - Key operational blockers before launch (e.g., onboarding real providers in Bhola Sadar, manual verification vs. automated verification, privacy/account-deletion compliance).
