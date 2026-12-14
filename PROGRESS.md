# React Migration Progress Checklist

Branch: `react-migration`

## Step 1 & 2: Setup & Infrastructure
- [x] Create branch `react-migration` and `PROGRESS.md`
- [x] Move all original files into `/legacy` preserving relative structure
- [x] Copy all 133 local images into `public/` preserving folder structure and exact filenames
- [x] Scaffold Vite + React + React Router project (`package.json`, `vite.config.js`, `eslint.config.js`, `index.html`, `public/404.html`)
- [x] Port original CSS files to `src/styles/` (frozen, verbatim) + per-page inline `<style>` sheets
- [x] Implement `src/utils/` (`auth.js`, `wishlist.js`, `recentlyViewed.js`, `assets.js`, `paths.js`)
- [x] Implement `src/context/` (`ToastContext.jsx`, `AuthContext.jsx`, `WishlistContext.jsx`, `RecentlyViewedContext.jsx`)
- [x] Implement `RouteStyles.jsx` and `Layout.jsx` (per-route `<title>`, CSS isolation, scroll/hash reset, transient state reset)
- [x] Set up React Router with progressively registered page routes

## Step 3: Shared Components
- [x] `Toast.jsx`
- [x] `Header.jsx`
- [x] `Footer.jsx`
- [x] `IntroOverlay.jsx`
- [x] `WishlistButton.jsx`
- [x] `RecentlyViewedSection.jsx`
- [x] `NewsletterSection.jsx`

## Step 4: Page-by-Page Conversion & Parity Check (27 Pages + 404)
- [x] `HomePage` (`index.html` → `/`, `/index.html`) — verified against legacy at 320, 768, 1024, 1440px
- [x] `AboutPage` (`about.html` → `/about.html`) — verified against legacy at 320, 768, 1024, 1440px
- [x] `ContactPage` (`contact.html` → `/contact.html`) — verified against legacy at 320, 768, 1024, 1440px
- [x] `ThankYouPage` (`thankyou.html` → `/thankyou.html`) — verified against legacy at 320, 768, 1024, 1440px
- [x] `LoginPage` (`login.html` → `/login.html`) — verified against legacy at 320, 768, 1024, 1440px
- [x] `SignupPage` (`signup.html` → `/signup.html`) — verified against legacy at 320, 768, 1024, 1440px
- [x] `WishlistPage` (`wishlist.html` → `/wishlist.html`) — verified against legacy at 320, 768, 1024, 1440px
- [x] `OutfitDetailPage` — 8 Men detail pages:
  - [x] `/men/casual.html` (`men/casual.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/men/formal.html` (`men/formal.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/men/college.html` (`men/college.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/men/party.html` (`men/party.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/men/streetwear.html` (`men/streetwear.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/men/traditional.html` (`men/traditional.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/men/minimal.html` (`men/minimal.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/men/y2k.html` (`men/y2k.html`) — verified at 320, 768, 1024, 1440px
- [x] `OutfitDetailPage` — 8 Women detail pages:
  - [x] `/women/casual.html` (`women/casual.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/women/streetwear.html` (`women/streetwear.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/women/formal.html` (`women/formal.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/women/college.html` (`women/college.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/women/party.html` (`women/party.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/women/traditional.html` (`women/traditional.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/women/minimal.html` (`women/minimal.html`) — verified at 320, 768, 1024, 1440px
  - [x] `/women/y2k.html` (`women/y2k.html`) — verified at 320, 768, 1024, 1440px
- [x] `MenHubPage` (`men/men.html` → `/men/men.html`) — verified against legacy at 320, 768, 1024, 1440px
- [x] `WomenHubPage` (`women/index.html` → `/women/index.html`) — verified against legacy at 320, 768, 1024, 1440px
- [x] `WomenShowcasePage` (`women.html` → `/women.html`) — verified against legacy at 320, 768, 1024, 1440px (preserved missing images & no-op lookbook)
- [x] `MenShowcasePage` (`men.html` → `/men.html`) — verified against legacy at 320, 768, 1024, 1440px (preserved double-toggle hamburger & catalog modal)
- [x] `NotFoundPage` (`*`) — verified at 320, 768, 1024, 1440px

## Step 5: Final Deliverables & Verification
- [x] `README.md`
- [x] `PARITY_REPORT.md`
- [x] Visual & text comparison against `/legacy` at 320, 768, 1024, 1440px
- [x] CSS isolation acceptance test (navigating without reload)
- [x] Full interactive flows verification (dev + `vite preview` + refresh/deep links)
- [x] Zero console errors/warnings, `npm run build` & ESLint zero errors
