# Complete Technical Audit of Elossence – FEE Project

**Project Name:** Elossence – A Premium Fashion Website  
**Subject:** Front End Engineering 2  
**Course ID:** 25CSE0203  
**Repository:** `https://github.com/Jagrit-2007/FEE-Evaluation` (`git@github.com:Jagrit-2007/FEE-Evaluation.git`)  
**Live Website (Target):** `https://fee-evaluation.vercel.app/` (**Live comparison: Not verified** — see [Section 14](#14-development-and-deployment-workflow))  
**Checked-out Branch / HEAD:** `main` at commit `899ae7f` (`2026-12-14`)

---

## 1. Project Overview

**Elossence** is a client-side luxury fashion discovery and curation web application built for the Front End Engineering 2 academic course (`25CSE0203`). Rather than operating as a transactional e-commerce store with a shopping cart or payment gateway, the application functions as an editorial fashion showcase and style guide featuring separate **Men's** and **Women's** collections, **16 category-specific outfit detail pages**, an interactive **Wishlist**, a **Recently Viewed** browsing history tracker, simulated **Login / Sign Up** authentication, a **Concierge Contact** inquiry form, and an **Inner Circle Newsletter** subscription flow.

Inspection of the Git repository reveals that the project evolved across two major architectural phases:
1. **Phase 1 — Plain HTML/CSS/Vanilla JS (`legacy-html` branch, preserved in [legacy/](file:///home/jagrit/Desktop/FEE-Evaluation/legacy)):** Built collaboratively from August to November 2026 using 27 standalone HTML pages, multiple CSS stylesheets, `users.js`, `loginsign.js`, and `script.js`.
2. **Phase 2 — React 19 + React Router 7 + Vite 8 Migration (`main` branch, `src/`):** On December 14, 2026, all 27 legacy HTML pages (plus a new catch-all 404 route) were migrated into a Single Page Application (SPA) inside [src/](file:///home/jagrit/Desktop/FEE-Evaluation/src) while preserving the original files untouched in [legacy/](file:///home/jagrit/Desktop/FEE-Evaluation/legacy) and byte-identical copies of all 133 local images in [public/](file:///home/jagrit/Desktop/FEE-Evaluation/public).

The current checked-out codebase on `main` is a **100% frontend React SPA** (`53` route entries under `Layout`, `13` page components, `12` reusable UI/layout components, `4` Context/Provider pairs, `4` custom hooks, `5` utility modules, `2` static data catalogs, and `10` styling/route-meta files totaling `8,374` lines across `src/`). There are **zero backend servers, zero databases, and zero `fetch`/`XMLHttpRequest`/`axios` API calls** in the application.

---

## 2. Problem Statement

Fashion discovery websites frequently struggle to combine rich editorial presentation with responsive, stateful user personalization (such as saving favorite looks, tracking browsing history, and submitting styling inquiries) without incurring heavy page reloads or unmanageable multi-page code duplication.

In Phase 1 of Elossence (`legacy/`), each of the 27 HTML pages manually duplicated `<header>`, `<footer>`, `<script>` tags, and inline `onclick` bindings while relying on relative `../` path resolution across nested `men/` and `women/` directories. Furthermore, different showcase sections (`style.css`, `menStyle.css`, `womenStyle.css`, `menShowcasePage.css`) used conflicting global selectors (`body`, `header`, `.container`, `.product-card`, `.wishlist-btn`, `.elossence-toast`).

The project addresses two core engineering problems:
1. **Interactive Editorial Discovery Without Backend Infrastructure:** Providing stateful user accounts, wishlist synchronization across views, automatic browsing history tracking, and validated contact/newsletter workflows purely via browser storage (`localStorage` and `sessionStorage`).
2. **Componentized SPA Migration With Strict CSS Isolation:** Consolidating 27 static HTML documents into a modular React + React Router SPA while isolating conflicting page-level stylesheets at runtime so navigating across collections causes zero visual regressions or style leakage.

---

## 3. Project Objectives

Based strictly on the implemented source code and documentation in [README.md](file:///home/jagrit/Desktop/FEE-Evaluation/README.md), [PARITY_REPORT.md](file:///home/jagrit/Desktop/FEE-Evaluation/PARITY_REPORT.md), and `src/`:

1. **Multi-Collection Fashion Curation:** Present dedicated Men's and Women's hub grids ([MenHubPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/MenHubPage.jsx), [WomenHubPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/WomenHubPage.jsx)), `16` style-category detail pages ([OutfitDetailPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/OutfitDetailPage.jsx)) covering 8 styles each (`casual`, `formal`, `college`, `party`, `streetwear`, `traditional`, `minimal`, `y2k`), and standalone showcase pages ([MenShowcasePage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/MenShowcasePage.jsx), [WomenShowcasePage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/WomenShowcasePage.jsx)).
2. **Persistent Client-Side Personalization:** Maintain user sessions, saved wishlist outfits, recently viewed history (auto-seeded and capped at 8 items), newsletter subscribers, and concierge inquiry tickets across page reloads using Web Storage APIs.
3. **1:1 Visual & Functional Migration:** Port all 27 legacy HTML pages to React 19 + React Router 7 with strict CSS isolation via [RouteStyles.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/RouteStyles.jsx) and [routeMeta.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/routeMeta.js), plus clean-URL redirects and a 404 catch-all ([NotFoundPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/NotFoundPage.jsx)).
4. **Static-Host SPA Routing Portability:** Support direct deep links and refreshes on static hosts (such as GitHub Pages) via a single `BASE_PATH` configuration in [vite.config.js](file:///home/jagrit/Desktop/FEE-Evaluation/vite.config.js), [public/404.html](file:///home/jagrit/Desktop/FEE-Evaluation/public/404.html), and the `?p=` query restoration script in [index.html](file:///home/jagrit/Desktop/FEE-Evaluation/index.html).

---

## 4. Complete Technology Stack

Every technology listed below is directly verified in [package.json](file:///home/jagrit/Desktop/FEE-Evaluation/package.json), `package-lock.json`, [vite.config.js](file:///home/jagrit/Desktop/FEE-Evaluation/vite.config.js), [eslint.config.js](file:///home/jagrit/Desktop/FEE-Evaluation/eslint.config.js), and `src/`.

### 4.1 Frontend Technologies

| Technology | Exact Version / Standard | Evidence & Usage in Project |
| :--- | :--- | :--- |
| **HTML5** | Living Standard | SPA host document [index.html](file:///home/jagrit/Desktop/FEE-Evaluation/index.html) and static fallback [public/404.html](file:///home/jagrit/Desktop/FEE-Evaluation/public/404.html); semantic tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`) in JSX. |
| **CSS3** | Custom modular stylesheets | `8` stylesheets in `src/styles/` loaded via Vite `?inline` imports; uses CSS Custom Properties (`:root`), Flexbox, CSS Grid, `@keyframes`, `clip-path`, `backdrop-filter`, `aspect-ratio`, and `@media` queries. |
| **JavaScript (ES Modules / JSX)** | ES2022+ (`"type": "module"`) | Application logic across `.js` and `.jsx` modules (`ecmaVersion: 'latest'` in [eslint.config.js](file:///home/jagrit/Desktop/FEE-Evaluation/eslint.config.js#L11)). |
| **React** | `^19.3.1` (locked `19.3.1`) | Component rendering, `<StrictMode>`, Context API, Hooks (`useState`, `useEffect`, `useLayoutEffect`, `useRef`, `useCallback`, `useContext`). |
| **React DOM** | `^19.3.1` (locked `19.3.1`) | `createRoot` client mounting in [src/main.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/main.jsx#L2-L10). |

### 4.2 Routing, Build, Linting, and Development Tools

| Tool / Package | Declared Range | Locked Version | Purpose in Project |
| :--- | :--- | :--- | :--- |
| **`react-router-dom`** | `^7.18.7` | `7.18.7` | Client-side routing (`BrowserRouter`, `Routes`, `Route`, `Navigate`, `Outlet`, `Link`, `useLocation`, `useNavigate`, `useSearchParams`). |
| **`vite`** | `^8.4.3` | `8.4.3` | Dev server, ESM bundler, `?inline` CSS loader, and production build tool outputting to `dist/`. |
| **`@vitejs/plugin-react`** | `^6.3.1` | `6.3.1` | Enables React Fast Refresh and automatic JSX transform in [vite.config.js](file:///home/jagrit/Desktop/FEE-Evaluation/vite.config.js#L2). |
| **`npm`** | N/A | `11.21.3` (CLI output) | Package manager and script runner (`package-lock.json`, 85 KB). |
| **`eslint`** | `^10.17.0` | `10.17.0` | Static code linter configured via flat config in [eslint.config.js](file:///home/jagrit/Desktop/FEE-Evaluation/eslint.config.js). |
| **`@eslint/js`** | `^10.0.1` | `10.0.1` | Recommended core JS lint rules (`js.configs.recommended.rules`). |
| **`eslint-plugin-react-hooks`** | `^7.1.1` | `7.1.1` | Enforces Rules of Hooks and `exhaustive-deps`. |
| **`eslint-plugin-react-refresh`** | `^0.5.8` | `0.5.8` | Enforces `only-export-components` warning for HMR safety (explains why `*Context.js` and `*Provider.jsx` are split). |
| **`globals`** | `^17.15.0` | `17.15.0` | Provides `globals.browser` environment definitions to ESLint. |
| **Git & GitHub** | CLI / Remote | N/A | `50` commits on `main`, `34` on `legacy-html`, remote `git@github.com:Jagrit-2007/FEE-Evaluation.git`. |

### 4.3 External Assets & Services Used

- **Google Fonts:** Loaded via `@import url(...)` in [style.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/style.css#L1), [menStyle.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/menStyle.css#L1), [womenStyle.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/womenStyle.css#L1), and `<link>` injection in [routeStyleConfig.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/routeStyleConfig.js#L10-L17).
- **External Image CDNs (Static URLs):**
  - `images.unsplash.com` / `plus.unsplash.com` (hero backgrounds in `style.css`, auth images in `LoginPage`/`SignupPage`, winter look in `WomenShowcasePage`, and blocks/catalog in `menShowcaseCatalog.js`).
  - `i.pinimg.com` (4 showcase block images and 2 festive catalog images in `menShowcaseCatalog.js`).
  - `picsum.photos` (placeholder look images across `6` Men detail pages and `4` Women detail pages in `outfitPages.js`).

### 4.4 Technologies Explicitly Absent (Not Used)

Based on [package.json](file:///home/jagrit/Desktop/FEE-Evaluation/package.json) and source inspection, the project does **not** use:
- **UI / CSS Frameworks:** No Tailwind CSS, Bootstrap, Material UI, Chakra UI, or Styled Components.
- **Icon Libraries:** No `lucide-react`, `react-icons`, or Font Awesome — icons are Unicode glyphs (`♡`, `♥`, `✦`, `⚠`, `✓`, `✉`, `→`, `←`, `↓`, `✕`) and pure CSS circles for the infinity logo mark.
- **Animation Libraries:** No Framer Motion or GSAP — animations use native CSS `@keyframes` and `transition`.
- **Form Libraries:** No React Hook Form, Formik, Zod, or Yup — forms use controlled React state and custom validators.
- **HTTP / Backend / State Libraries:** No `axios`, `fetch` calls, Redux, Zustand, Firebase, Supabase, or Node/Express backend.
- **Testing Frameworks:** No Jest, Vitest, React Testing Library, Cypress, or Playwright in `package.json`.
- **Editor Tooling:** No `.vscode/` directory exists in the repository; IDE usage is **Not verified** from repository files.

---

## 5. Project Architecture

Elossence follows a **layered client-side SPA architecture** centered on React Context state management, a shared shell layout, dynamic per-route stylesheet injection, and static data catalogs.

### 5.1 Architectural Layers

1. **Application Root & Provider Stack ([src/main.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/main.jsx#L10-L23)):**
   Wraps `<App />` inside `<StrictMode>`, `<BrowserRouter basename={import.meta.env.BASE_URL}>`, and four nested Context Providers (`ToastProvider` -> `AuthProvider` -> `WishlistProvider` -> `RecentlyViewedProvider`). Putting `ToastProvider` outermost allows `WishlistProvider` and `RecentlyViewedProvider` to call `useToast()` directly.
2. **Router & Clean-URL Layer ([src/App.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/App.jsx#L39-L95)):**
   Defines a single parent `<Route element={<Layout />}>` containing `27` primary page routes, `25` `<Navigate replace />` redirects for extensionless/clean URLs, and `1` wildcard `*` fallback to `<NotFoundPage />`.
3. **Layout Shell & CSS Isolation ([Layout.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/Layout.jsx), [RouteStyles.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/RouteStyles.jsx)):**
   `Layout` queries `getRouteMeta(location.pathname)` to determine the route's `<title>`, CSS sheets, Google Fonts, header props, and footer variant. On route transitions, `Layout` resets `document.body.style.overflow`, hides active toasts, refreshes `Auth` and `Wishlist` state from `localStorage`, handles hash scrolling or `window.scrollTo(0, 0)`, and keys `<Outlet />` on `location.pathname` so shared dynamic pages (such as `OutfitDetailPage`) remount cleanly across outfit categories.
4. **Domain Hooks & Utilities (`src/hooks/`, `src/utils/`):**
   Thin custom hooks (`useAuth`, `useWishlist`, `useRecentlyViewed`, `useToast`) expose context values, while `src/utils/` encapsulates `localStorage` serialization, path resolution (`resolveAssetUrl`, `resolveRoutePath`), email regex checks, and legacy wishlist image path repair (`resolveWishlistImagePath`).
5. **Static Data Catalogs (`src/data/`):**
   `outfitPages.js` supplies structured metadata, color swatches, and 6 outfit cards for all 16 detail routes; `menShowcaseCatalog.js` supplies the 7 editorial blocks and overlay catalog items for `MenShowcasePage`.

### 5.2 Architecture Diagram

```mermaid
flowchart TD
    Main["main.jsx (StrictMode + BrowserRouter)"] --> ToastP["ToastProvider"]
    ToastP --> AuthP["AuthProvider"]
    AuthP --> WishP["WishlistProvider"]
    WishP --> RecentP["RecentlyViewedProvider"]
    RecentP --> App["App.jsx (53 Routes)"]

    App --> Layout["Layout.jsx"]
    Layout --> RouteMeta["routeMeta.js + routeStyleConfig.js"]
    RouteMeta --> RouteStyles["RouteStyles.jsx (head style/font injection)"]
    Layout --> Header["Header.jsx (conditional per route)"]
    Layout --> Outlet["Outlet (key=location.pathname)"]
    Layout --> Footer["Footer.jsx (conditional variant)"]
    Layout --> Toast["Toast.jsx"]

    Outlet --> Home["HomePage + IntroOverlay + NewsletterSection + RecentlyViewedSection"]
    Outlet --> Hubs["MenHubPage / WomenHubPage -> StyleGridTile"]
    Outlet --> Detail["OutfitDetailPage <- data/outfitPages.js"]
    Outlet --> Showcases["MenShowcasePage (custom header/footer) / WomenShowcasePage"]
    Outlet --> Auth["LoginPage / SignupPage -> AuthSignedInView"]
    Outlet --> Services["AboutPage / ContactPage / ThankYouPage / WishlistPage / NotFoundPage"]

    AuthP -.-> LS[("localStorage & sessionStorage")]
    WishP -.-> LS
    RecentP -.-> LS
```

---

## 6. Directory and File Structure

```text
FEE-Evaluation/
├── index.html                          # SPA entry HTML + ?p= GitHub Pages route restore script (25 lines)
├── package.json                        # Project manifest, scripts, React 19 / Router 7 / Vite 8 deps (26 lines)
├── package-lock.json                   # Exact dependency lockfile (85 KB)
├── vite.config.js                      # BASE_PATH = '/' + custom spaFallbackBasePlugin (26 lines)
├── eslint.config.js                    # ESLint 10 flat config ignoring dist/ and legacy/ (30 lines)
├── .gitignore                          # Ignores node_modules, dist, .DS_Store (3 lines)
├── README.md                           # Migration overview, route map, and base path guide (96 lines)
├── PARITY_REPORT.md                    # Legacy vs React parity verification checklist (77 lines)
├── PROGRESS.md                         # Step-by-step migration tracking checklist (63 lines)
├── dist/                               # Production build artifacts (gitignored; 1 bundled JS 398K, index.html, 404.html, copied public/)
├── legacy/                             # Preserved Phase 1 static HTML/CSS/JS site + 133 images + JAVASCRIPT_VIVA_GUIDE.md
├── public/                             # Static assets copied verbatim to dist/
│   ├── 404.html                        # Static-host SPA fallback redirecting unknown paths to ?p= (30 lines)
│   ├── images/                         # 63 root showcase images (byte-identical to legacy/images/)
│   ├── images2/                        # 18 women's category images (byte-identical to legacy/images2/)
│   ├── men/images/                     # 20 men's outfit images (byte-identical to legacy/men/images/)
│   ├── women/images/                   # 14 women's casual & streetwear images (byte-identical to legacy/women/images/)
│   └── women/images2/                  # 18 women's formal/college/party/traditional/minimal/y2k images
└── src/                                # React application source (8,374 total lines)
    ├── main.jsx                        # ReactDOM root + Provider tree (24 lines)
    ├── App.jsx                         # Route table & clean-URL Navigate redirects (95 lines)
    ├── components/                     # 12 shared components
    │   ├── AuthSignedInView.jsx        # Active-session guard screen on Login/Signup (46 lines)
    │   ├── Footer.jsx                  # Footer with 5 route-specific link variants (163 lines)
    │   ├── Header.jsx                  # Shared navbar, auth badge, wishlist counter, mobile drawer (208 lines)
    │   ├── IntroOverlay.jsx            # 4500ms first-visit splash screen gated by sessionStorage (66 lines)
    │   ├── Layout.jsx                  # Route metadata orchestration, scroll/hash reset, Outlet wrapper (60 lines)
    │   ├── NewsletterSection.jsx       # Inner Circle email form & ThankYou redirection (118 lines)
    │   ├── RecentlyViewedSection.jsx   # Responsive recently viewed grid + Clear History + WishlistButton (95 lines)
    │   ├── RouteStyles.jsx             # Synchronous head <style>/<link> injector/cleaner via useLayoutEffect (38 lines)
    │   ├── StyleGridTile.jsx           # Reusable category card for MenHubPage & WomenHubPage (11 lines)
    │   ├── Toast.jsx                   # Fixed bottom-right toast banner reading ToastContext (12 lines)
    │   ├── WishlistButton.jsx          # Reusable heart toggle button stopping event propagation (27 lines)
    │   └── WishlistCard.jsx            # Saved item card with onError fallback & Remove action (47 lines)
    ├── context/                        # Split Context definitions + Provider components (8 files)
    │   ├── AuthContext.js / AuthProvider.jsx
    │   ├── RecentlyViewedContext.js / RecentlyViewedProvider.jsx
    │   ├── ToastContext.js / ToastProvider.jsx
    │   └── WishlistContext.js / WishlistProvider.jsx
    ├── hooks/                          # 4 custom context consumer hooks (6 lines each)
    │   ├── useAuth.js
    │   ├── useRecentlyViewed.js
    │   ├── useToast.js
    │   └── useWishlist.js
    ├── data/                           # Static JSON-like ES module datasets
    │   ├── menShowcaseCatalog.js       # 7 blocks + 7 category catalogs for /men.html (144 lines)
    │   └── outfitPages.js              # 16 detail page configs (96 outfit cards total) (1,282 lines)
    ├── pages/                          # 13 route page components
    │   ├── AboutPage.jsx               # Static brand editorial manifesto (42 lines)
    │   ├── ContactPage.jsx             # Concierge form, validation, ELO-XXXXXX tickets (348 lines)
    │   ├── HomePage.jsx                # Hero, Heritage, Collections, Quote, Trending, Ethos, Recent, Newsletter (260 lines)
    │   ├── LoginPage.jsx               # Sign-in form + Forgot Password demo lookup (172 lines)
    │   ├── MenHubPage.jsx              # 8-tile Men's category hub (64 lines)
    │   ├── MenShowcasePage.jsx         # Editorial showcase with standalone header/footer & modal overlay (294 lines)
    │   ├── NotFoundPage.jsx            # Wildcard 404 recovery page (34 lines)
    │   ├── OutfitDetailPage.jsx        # Parameterized detail template for 16 Men/Women styles (121 lines)
    │   ├── SignupPage.jsx              # Account registration form + auto-login (162 lines)
    │   ├── ThankYouPage.jsx            # Newsletter confirmation reading ?email= & localStorage (79 lines)
    │   ├── WishlistPage.jsx            # Saved wishlist grid + RecentlyViewedSection (109 lines)
    │   ├── WomenHubPage.jsx            # 8-tile Women's category hub (64 lines)
    │   └── WomenShowcasePage.jsx       # Editorial showcase preserving legacy quirks (204 lines)
    ├── styles/                         # 8 CSS files + 2 JS route style/meta orchestrators
    │   ├── routeMeta.js                # Per-route title, stylesheets, fonts, header, footer config (185 lines)
    │   ├── routeStyleConfig.js         # Vite ?inline CSS imports, Google Fonts array, 8 slug hero themes (39 lines)
    │   ├── style.css                   # Main brand theme (1,498 lines)
    │   ├── menShowcasePage.css         # Styles for /men.html (1,004 lines)
    │   ├── womenShowcasePage.css       # Extra grid rules for /women.html (85 lines)
    │   ├── menStyle.css                # Men's hub & detail theme (294 lines)
    │   ├── womenStyle.css              # Women's hub & detail theme (300 lines)
    │   ├── aboutPage.css               # About page layout styles (47 lines)
    │   ├── authPage.css                # Split-screen auth page styles (22 lines)
    │   └── wishlistPage.css            # Wishlist grid & card styles (90 lines)
    └── utils/                          # Pure helper functions (5 modules)
        ├── assets.js                   # resolveAssetUrl() prefixing import.meta.env.BASE_URL (14 lines)
        ├── auth.js                     # localStorage user/session CRUD & isValidEmail() (82 lines)
        ├── paths.js                    # resolveRoutePath() normalizing relative paths (8 lines)
        ├── recentlyViewed.js           # Seeding, reading, saving elossence_recently_viewed (57 lines)
        └── wishlist.js                 # Reading, saving, path-repairing, fallback image resolution (116 lines)
```

---

## 7. Feature-by-Feature Technical Explanation

### A. Homepage and Navigation

1. **Homepage Layout ([src/pages/HomePage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/HomePage.jsx)):**
   `HomePage` renders 9 sequential vertical sections inside a `<Fragment>` (lines 72–258):
   - `<IntroOverlay />` (first-visit session splash).
   - `.hero-full`: Full-bleed Unsplash hero with `VIEW SHOWCASE` (smooth-scrolls to `#trending`) and `RECENTLY VIEWED` (smooth-scrolls to `#recently-viewed`) CTA `<Link>` elements (lines 88–109).
   - `.editorial-statement` ("Defining the Modern Epoch", lines 114–122).
   - `.heritage-section` ("The Heritage Collection", lines 124–137): Contains a placeholder `<Link to="#" className="btn-light">Discover The Magic</Link>`.
   - `.editorial-statement` ("The Duality of Form", lines 139–149).
   - `.collections`: Two-column showcase linking to `/men/men.html` ("The Men's Edit", `images/signatureMen.jpeg`) and `/women/index.html` ("The Women's Edit", `images/toppick.jpeg`) (lines 151–181).
   - `.interlude`: Brand quote banner (`— The Elossence Atelier`, lines 183–190).
   - `#trending` (`Trending Now`, lines 192–224): Maps `TRENDING_ITEMS` (4 hardcoded looks) into `.product-card` tiles. Clicking a card fires `handleTrendingClick(item)` (lines 61–70), which calls `addRecentlyViewed(...)` and `navigate(item.route)`. Each card nests `<WishlistButton />`.
   - `.values` (`The Elossence Ethos`, lines 226–253): 3-column grid highlighting material, design, and ethical standards.
   - `<RecentlyViewedSection />` and `<NewsletterSection />`.

2. **Loading / Intro Splash Screen ([src/components/IntroOverlay.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/IntroOverlay.jsx)):**
   - **Initial Check (lines 4–10):** Lazy `useState` initializer checks `!sessionStorage.getItem('elossence_intro_seen')`. If the key is absent, `visible` initializes to `true`; if present (or storage throws), it initializes to `false` and returns `null`.
   - **Lifecycle & Timer (lines 12–28):** `useEffect` writes `sessionStorage.setItem('elossence_intro_seen', 'true')` and schedules `setTimeout(() => setVisible(false), 4500)`. CSS in [style.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/style.css#L89-L202) animates the overlapping loops (`loop-in`), 9-letter staggered blur reveal (`wordmark span:nth-child(1..9)`), 3 bouncing dots (`fadeInOut`), and fades the overlay out starting at `3.2s` over `1.2s` (`4.4s` total before the `4.5s` React unmount).

3. **Shared Navigation Bar ([src/components/Header.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/Header.jsx)):**
   - Configured per route via `meta.header` in [routeMeta.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/routeMeta.js).
   - **Brand Logo (lines 80–90):** Only routes configured with `clickableLogo: true` (`/about.html`, `/contact.html`, `/login.html`, `/signup.html`, `/thankyou.html`, `/wishlist.html`, and 404) attach `onClick={() => navigate('/')}` and `cursor: 'pointer'`. On `/`, `/men/men.html`, `/women/index.html`, and `/women.html`, `clickableLogo` is `false`.
   - **Nav Links (lines 92–138):** Seven `<Link>` items: `Home` (`/`), `Men` (`/men/men.html`), `Women` (`/women/index.html`), `About Us` (`/about.html`), `Contact Us` (`/contact.html`), `Recently Viewed` (`recentlyViewedHref`), and Wishlist (`♡`/`♥` + live `wishlistCount` badge). Notice `activeNav` is `'none'` on `/`, so `Home` receives no `.active` class on the homepage.
   - **Recently Viewed Scroll (lines 64–72):** `handleRecentlyViewedClick()` resets the mobile menu (`setOpenRouteKey(null)`) and, when already on a page with `recentlyViewedHref === '#recently-viewed'` (`HomePage` or `WishlistPage`), calls `document.getElementById('recently-viewed')?.scrollIntoView({ behavior: 'smooth' })`.
   - **Mobile Hamburger State (lines 20–43, 194–204):** Rather than needing an effect to close the menu on route change, `Header` stores `openRouteKey` and derives `const menuOpen = openRouteKey === routeKey` where `routeKey = "${location.pathname}${location.search}${location.hash}"`. Navigating to a different URL automatically evaluates `menuOpen` to `false`. A `document` click listener checks `!hamburgerRef.current.contains(e.target) && !navLinksRef.current.contains(e.target)` to dismiss the drawer on outside clicks.

4. **Page Transitions, CSS Isolation & Scroll Handling ([Layout.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/Layout.jsx), [RouteStyles.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/RouteStyles.jsx)):**
   - `RouteStyles` uses `useLayoutEffect` (lines 4–35) to synchronously append `<link data-route-style="true">` and `<style data-route-style="true">` tags to `document.head` before paint, and removes them in its cleanup function on navigation.
   - `Layout` runs effects on route change to sync `document.title`, reset `document.body.style.overflow = ''`, call `hideToast()`, `refreshUser()`, `refreshWishlist(location.pathname)`, and scroll either to `location.hash` via `requestAnimationFrame` or top `(0, 0)`.

---

### B. Men's and Women's Collections

Elossence implements **three distinct collection views** for Men and Women:

1. **Category Hub Pages ([MenHubPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/MenHubPage.jsx), [WomenHubPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/WomenHubPage.jsx)):**
   - Linked from the main navbar (`Men` -> `/men/men.html`, `Women` -> `/women/index.html`) and from `HomePage` `.collections`.
   - Each page defines an 8-element array (`MEN_TILES` and `WOMEN_TILES`, lines 3–52) and renders a 4-column `.grid` (`2` columns `<=900px`) of `<StyleGridTile />` components ([StyleGridTile.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/StyleGridTile.jsx)), each wrapping an image (`resolveAssetUrl(img)`) and bottom gradient label inside a `<Link>` to `/men/<slug>.html` or `/women/<slug>.html`.

2. **16 Category Outfit Detail Pages ([OutfitDetailPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/OutfitDetailPage.jsx), [src/data/outfitPages.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/data/outfitPages.js)):**
   - A single parameterized component `OutfitDetailPage({ folder, slug })` renders all `8` Men pages (`casual`, `formal`, `college`, `party`, `streetwear`, `traditional`, `minimal`, `y2k`) and all `8` Women pages (`casual`, `streetwear`, `formal`, `college`, `party`, `traditional`, `minimal`, `y2k`).
   - Looks up `OUTFIT_PAGES["${folder}/${slug}"]` (`1,282` lines of data across 16 keys, 6 cards per page = `96` cards total).
   - **Theme Styling:** `routeMeta.js` (lines 159–164) pairs `menStyle.css` or `womenStyle.css` with `DETAIL_HERO_STYLES[slug]`, setting distinct `.hero-text` background/foreground colors per style (e.g., `.hero-text { background: #232323; color: #d7ff4e; }` for `streetwear`).
   - **Internal Helper `resolveFolderAsset(folder, imgPath)` (lines 9–18):** Preserves `http`/`data:` URLs (used for `picsum.photos` on 6 Men pages and 4 Women card grids) and prefixes local relative paths with `men/` or `women/` before passing to `resolveAssetUrl()`.
   - **UI Structure:** Renders `<Link className="back" to={data.backTo}>`, `.hero-split` (hero image, eyebrow, `<h1>`, description, `.theme-box` with 2 color swatches), and `.more-grid` (`3` columns on desktop, `2` `<=900px`, `1` `<=520px`) containing 6 `.card` items, each with `<WishlistButton />` and `onClick={() => handleCardClick(card)}`.
   - **No Filtering/Sorting:** Detail pages display fixed 6-card arrays with no client-side search, price filter, size selector, or sorting controls.

3. **Editorial Showcase Pages ([MenShowcasePage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/MenShowcasePage.jsx), [WomenShowcasePage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/WomenShowcasePage.jsx)):**
   - Accessible at `/men.html` and `/women.html` (linked from `Footer` `womenShowcase` variant for `/women.html`, or direct URL; notably not linked from `Header`!).
   - **`MenShowcasePage` (`/men.html`):** Sets `header: null, footer: null` in `routeMeta.js` and renders its own custom sticky `<header>` and `<footer>` styled by [menShowcasePage.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/menShowcasePage.css) with Google Fonts (`DM Serif Display`, `Montserrat`). Renders `MEN_SHOWCASE_BLOCKS` (7 asymmetric 2-column image blocks, block 7 spanning 2 columns). Clicking `Explore` calls `openPage(block.category)` (lines 44–59), which sets `overlayCategory`, sets `overlayDisplay = 'flex'`, locks body scroll (`document.body.style.overflow = 'hidden'`), and adds `.active` after `10ms` to fade in `#pageOverlay` populated from `MEN_SHOWCASE_CATALOG[overlayCategory]`. `closePage()` (lines 61–74) removes `.active`, waits `400ms`, hides the overlay, and sets `overflow = 'auto'`. **Two legacy quirks are preserved:** (1) `handleHamburgerClick()` (lines 87–91) toggles `menuOpen` twice in a row (`setMenuOpen(prev => !prev)` × 2), resulting in a no-op; (2) the `"Quick Add +"` label inside modal cards (lines 270–281) has no `onClick` handler.
   - **`WomenShowcasePage` (`/women.html`):** Uses `Layout`'s `Header`/`Footer` (`womenShowcase` variant), renders a `#aboutus` `.about-target` block (hidden unless `#aboutus` is targeted via CSS `:target`), and displays 5 `.wf-block` tiles despite the hero copy reading `"Six curated looks"`. Three local image paths (`images/chic.jpeg`, `images/sumfit.jpeg`, `images/atmfit.jpeg`) do not exist in `public/images/`, and all `"Explore Outfits"` / `"Close ✕"` buttons invoke `noopLookbook()` (`function noopLookbook() {}`, line 4).

---

### C. Login and Signup

**Implementation Type:** **100% frontend simulation** using `localStorage` with plaintext passwords — **not production authentication**.

1. **Seed User & Storage Helpers ([src/utils/auth.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/auth.js)):**
   - Storage keys: `USERS_KEY = 'elossence_users'`, `CURRENT_USER_KEY = 'elossence_current_user'`, `SESSION_KEY = 'elossence_session'`.
   - `DEFAULT_LOCAL_USERS` (lines 5–14) seeds one demo account on first read in `getUsers()` (lines 16–38):
     ```js
     {
       id: 'usr-1',
       name: 'Jagrit Bansal',
       email: 'demo@elossence.com',
       password: 'password123',
       role: 'Inner Circle Member',
       registeredAt: '2026-10-25',
     }
     ```
   - `saveUsers(users)` serializes to `elossence_users`; `setSessionUser(user)` writes `{ name, email }` to `elossence_current_user` and `user.email` to `elossence_session`; `clearSessionUser()` removes both session keys. `getCurrentUser()` (lines 48–67) reads `elossence_current_user` and falls back to reconstructing `{ name, email }` from `elossence_session` + `getUsers()`.
   - `isValidEmail(email)` (lines 80–82) validates `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`.

2. **Context & Hook ([AuthProvider.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/context/AuthProvider.jsx), [useAuth.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/hooks/useAuth.js)):**
   - Holds `currentUser` in `useState(() => getCurrentUser())` and exposes `refreshUser`, `loginSession`, and `logoutSession`.

3. **Login Interface ([src/pages/LoginPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/LoginPage.jsx)):**
   - Controlled inputs: `email` (`#loginEmail`), `password` (`#loginPassword`), with `noValidate` on `#loginForm` so custom JS validation replaces browser bubbles.
   - `handleSubmit(e)` (lines 25–77): trims & lowercases email; checks non-empty email, `isValidEmail(cleanEmail)`, non-empty password; searches `getUsers().find((u) => u.email.toLowerCase() === cleanEmail)`; verifies plaintext `user.password !== password`; calls `loginSession(user)`, sets `isRedirecting(true)`, shows success text, and redirects via `navigate('/')` after `750ms`.
   - `handleForgotPassword(e)` (lines 79–96): looks up `emailVal` in `getUsers()` and prints the plaintext password directly into `.form-message`: ``Demo password reminder for ${user.email}: "${user.password}"``.

4. **Signup Interface ([src/pages/SignupPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/SignupPage.jsx)):**
   - Controlled inputs: `name` (`#signupName`), `email` (`#signupEmail`), `password` (`#signupPassword`).
   - `handleSubmit(e)` (lines 26–80): checks `cleanName.length >= 2`, `isValidEmail(cleanEmail)`, `password.length >= 6`, and duplicate email via `users.some(...)`. Appends `{ name: cleanName, email: cleanEmail, password }` via `saveUsers(users)`, calls `loginSession(newUser)`, displays confirmation, and navigates to `/` after `750ms`.

5. **Switching & Active Session Guard ([AuthSignedInView.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/AuthSignedInView.jsx)):**
   - Both pages link to each other (`/signup.html` and `/login.html`).
   - If `currentUser && !isRedirecting` is true, both pages render `<AuthSignedInView currentUser={currentUser} onSignOut={logoutSession} />` displaying the signed-in user's name/email, a `Go to Home` link, and an immediate `Sign Out` button (`#authLogoutBtn`).
   - In `Header.jsx` (lines 53–62, 141–191) and `MenShowcasePage.jsx` (lines 76–85, 131–184), signing in replaces the `Login` / `Sign Up` buttons with `#navUserBadge` (`✦ FirstName`, clicking triggers a toast showing name, email, and `Stored in localStorage`) and `#navLogoutBtn` (`350ms` delay before `logoutSession()` after showing `'Signed out of Elossence.'` toast).

---

### D. Wishlist

1. **Storage & Path Repair ([src/utils/wishlist.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/wishlist.js)):**
   - Stored under `WISHLIST_KEY = 'elossence_wishlist'` as an array of `{ id, name, image, category }`. Not scoped per user account (shared across browser sessions regardless of login).
   - `resolveWishlistImagePath(image, category, name, currentPathname)` (lines 17–71): Maps legacy `picsum.photos/seed/trad-0..5` URLs or matching saree/kurta names to `women/images2/traditional1..6.jpeg`, leaves external `http(s):`/`data:` URLs intact, preserves `ROOT_IMAGES` under `images/`, and prepends `women/` or `men/` based on `category` or `currentPathname`. `getWishlist()` (lines 86–108) runs this repair automatically on load and writes back repaired items.
   - `getWishlistFallbackImage(origImage, category)` (lines 73–84): Computes a secondary path (defaulting to `images/signatureMen.jpeg`) used by `<WishlistCard />` if `<img>` triggers `onError`.

2. **State Management ([src/context/WishlistProvider.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/context/WishlistProvider.jsx)):**
   - Reads initial state via `useState(() => getWishlist())`.
   - `isWishlisted(id, name)` (lines 18–25): Returns `true` if `wishlistItems.some((item) => item.id === id || (name && item.name === name))`.
   - `toggleWishlist({ id, name, image, category, pathname })` (lines 27–62): Checks `existingIndex` matching `item.id === uniqueId || (item.name === name && item.category === category)`. Removes via `items.splice(existingIndex, 1)` + toast `Removed "${name}" from wishlist.`, or resolves image via `resolveWishlistImagePath(...)`, pushes new item, and shows toast `Added "${name}" to wishlist.`, then calls `saveWishlist(items)` and `setWishlistItems(items)`.
   - `removeFromWishlist(id)` (lines 64–72): Filters out `item.id !== id`, persists via `saveWishlist(items)`, updates state, and shows `'Item removed from wishlist.'` toast.

3. **UI Integration ([WishlistButton.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/WishlistButton.jsx), [WishlistCard.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/WishlistCard.jsx), [WishlistPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/WishlistPage.jsx)):**
   - `WishlistButton` calls `e.stopPropagation()` inside `onClick` so clicking the heart inside a clickable `HomePage` trending card or `OutfitDetailPage` card does not trigger parent navigation/tracking. Renders `♥` with `.active.is-saved` when saved, or `♡` otherwise.
   - `WishlistPage` reads `wishlistItems` and `removeFromWishlist` from `useWishlist()`. When empty, renders `.empty-wishlist` with links to `/men/men.html` and `/women/index.html`; otherwise maps `wishlistItems` to `<WishlistCard />` (which appends `' Collection'` to `item.category` if absent and supports `onError` image fallback) and also embeds `<RecentlyViewedSection />`.
   - `Header` displays the global live `wishlistCount` badge across all pages.

---

### E. Recently Viewed

1. **Seeding & Persistence ([src/utils/recentlyViewed.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/recentlyViewed.js)):**
   - Stored under `RECENT_KEY = 'elossence_recently_viewed'`.
   - `getRecentlyViewed()` (lines 3–49): If `localStorage.getItem(RECENT_KEY)` is null/falsy (first visit), it automatically seeds **4 default looks** (`trend-noir`, `men-casual`, `trend-organza`, `trend-overcoat`), writes them to `localStorage`, and returns them. Once cleared via `clearRecentlyViewed()`, `RECENT_KEY` stores `'[]'` (a truthy string), so subsequent visits preserve the cleared empty state instead of re-seeding.

2. **Deduplication, Ordering & Cap ([src/context/RecentlyViewedProvider.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/context/RecentlyViewedProvider.jsx)):**
   - `addRecentlyViewed(item)` (lines 18–38): Guards `!item || !item.name`, filters out existing matches (`i.id !== item.id && i.name !== item.name`), prepends the new record with `filtered.unshift({ id, name, category, image, url, timestamp: Date.now() })` so newest items appear first, caps the array to **8 items** via `filtered.slice(0, 8)`, calls `saveRecentlyViewed(capped)`, and updates React state `setRecentItems(capped)`.
   - `clearRecentlyViewed()` (lines 40–44): Writes `'[]'` to `RECENT_KEY`, sets `recentItems` to `[]`, and shows toast `'Recently viewed history cleared.'`.

3. **Recording Triggers:**
   - **Homepage Trending Cards ([HomePage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/HomePage.jsx#L61-L70)):** `handleTrendingClick(item)` calls `addRecentlyViewed(...)` and navigates to `item.route`.
   - **Outfit Detail Page Auto-Tracking ([OutfitDetailPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/OutfitDetailPage.jsx#L27-L37)):** A `useEffect` fires on mount/route change and records `{ id: "${gender.toLowerCase()}-${data.heading.toLowerCase()}", name: "${gender}'s ${data.heading} Ensemble", category: "${gender} · ${data.heading}", image: heroImagePath, url: "${folder}/${data.filename}" }`.
   - **Outfit Detail Card Clicks ([OutfitDetailPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/OutfitDetailPage.jsx#L41-L57)):** Clicking any `.card` triggers `handleCardClick(card)`, recording `'card-' + card.caption.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 20)` and showing toast `Added "${card.caption}" to Recently Viewed.`.

4. **Display Component ([RecentlyViewedSection.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/RecentlyViewedSection.jsx)):**
   - Rendered on `HomePage` and `WishlistPage`. Calls `refreshRecentlyViewed()` on mount, hides `#btnClearRecent` when `recentItems.length === 0`, renders `.recently-viewed-empty` when cleared, or maps `recentItems` into `.recent-card` elements with `resolveAssetUrl(item.image)`, `resolveRoutePath(item.url)`, and a synchronized `<WishlistButton />`.

---

### F. Contact Us

Implemented in [src/pages/ContactPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/ContactPage.jsx) (lines 1–348).

- **Layout:** Hero header + 2-column `.contact-grid` containing `<aside className="contact-info-panel">` (static concierge email `mailto:concierge@elossence.com`, hours, Paris/London showroom text, services list) and `<section className="contact-form-panel">`.
- **Controlled Inputs:** `form` state `{ name, email, subject, message }` (`#contactName`, `#contactEmail`, `#contactSubject` dropdown with 5 options, `#contactMessage` textarea) and `errors` state `{ name, email, subject, message }`.
- **Validation (`getFieldError(field, value)`, lines 20–36):**
  - `name`: trimmed length `< 2` -> `'Please enter your full name.'`
  - `email`: empty -> `'Email address is required.'`; fails `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` -> `'Please provide a valid email format.'`
  - `subject`: empty -> `'Please select a topic of inquiry.'`
  - `message`: trimmed length `< 10` -> `'Please include a message with at least 10 characters.'`
- **Real-Time Blur & Input Feedback (lines 56–67):** `handleBlur(field)` validates immediately when leaving an input; `handleChange(field, value)` updates state and clears/re-validates in real time only if `errors[field]` is currently non-empty.
- **Submission & Simulated Concierge Ticket (`handleSubmit(e)`, lines 69–116):**
  1. Validates all 4 fields; on error, calls `showToast('Please correct the highlighted fields.', '⚠')` and aborts.
  2. Sets `isSubmitting(true)` (button displays `'Transmitting...'`).
  3. Generates random ticket ID `'ELO-' + Math.floor(100000 + Math.random() * 900000)`.
  4. Unshifts `{ id, name, email, subject, message, submittedAt }` to `localStorage` key `'elossence_inquiries'`. **Nothing is sent to any server or email API.**
  5. After a `600ms` `setTimeout`, sets `submittedTicket(inquiryData)`, hides `#contactForm`, displays `#contactSuccess` with client name, email, and ticket ID, and fires toast `'Your inquiry has been delivered to the atelier concierge.'`.
- **Reset (`handleReset()`, lines 118–127):** Resets `form`, `errors`, and `submittedTicket`, and focuses `#contactName` inside `requestAnimationFrame`.

---

### G. Newsletter Subscription

Implemented in [src/components/NewsletterSection.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/NewsletterSection.jsx) and [src/pages/ThankYouPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/ThankYouPage.jsx).

- **Form & Validation (`handleSubmit(e)`, lines 23–80):**
  - Uses controlled `email` state (`#newsletter-email`), `feedback` `{ text, status }`, and `hasError` boolean (`borderColor: '#b94a48'`).
  - Trims input; empty string sets `'Please enter your email address.'` and focuses `inputRef.current`; regex mismatch (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) sets `'Please provide a valid email address (e.g. name@domain.com).'`.
- **Storage & Deduplication (lines 44–68):**
  - Reads `localStorage.getItem('elossence_subscribers')`, checks case-insensitive duplicates via `.some(...)`, pushes `{ email: cleanEmail, subscribedAt: new Date().toISOString() }` if new, and always updates `localStorage.setItem('elossence_last_subscriber', cleanEmail)`. **No mailing-list API or email dispatch exists.**
- **Redirection & Confirmation Page:**
  - Shows `'Preparing your invitation...'` (`status: 'success'`) and navigates to ``/thankyou.html?email=${encodeURIComponent(cleanEmail)}`` after `450ms`.
  - `ThankYouPage` reads `searchParams.get('email')` via `useSearchParams()`, falls back to `localStorage.getItem('elossence_last_subscriber')` and finally `'your email'`, and renders the subscriber pill and navigation actions.

---

### H. Other Meaningful Features Found in the Repository

1. **Global Singleton Toast Engine ([ToastProvider.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/context/ToastProvider.jsx), [Toast.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/Toast.jsx)):**
   `showToast(message, icon = '✦')` clears any prior `timerRef.current`, displays `.elossence-toast.show`, and auto-hides after `3500ms`. `Layout` calls `hideToast()` on route transitions.
2. **GitHub Pages / Static Host 404-to-SPA Recovery ([public/404.html](file:///home/jagrit/Desktop/FEE-Evaluation/public/404.html), [index.html](file:///home/jagrit/Desktop/FEE-Evaluation/index.html), [vite.config.js](file:///home/jagrit/Desktop/FEE-Evaluation/vite.config.js)):**
   On static hosts without server rewrite rules, hitting a nested path directly serves `dist/404.html`, whose inline script rewrites the URL to `/?p=<path>&q=<query><hash>`, where `index.html`'s inline `<script>` restores the clean URL via `window.history.replaceState(...)` before React Router mounts. `spaFallbackBasePlugin` in `vite.config.js` replaces `'__VITE_BASE__'` inside `dist/404.html` during `vite build`.
3. **Catch-All 404 Page ([src/pages/NotFoundPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/NotFoundPage.jsx)):**
   Matches `path="*"` for unknown client routes, updating `document.title` to `'Page Not Found | Elossence'` and offering recovery links to Home, Men's Edit, and Women's Edit.
4. **Asset & Route Path Normalizers ([src/utils/assets.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/assets.js), [src/utils/paths.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/paths.js)):**
   `resolveAssetUrl` strips leading `./`/`/` and prepends `import.meta.env.BASE_URL` (preserving `http://`, `https://`, `data:`, and falling back to `images/signatureMen.jpeg`). `resolveRoutePath` normalizes relative links stored in `localStorage` (such as `'women/formal.html'`) into leading-slash SPA routes (`'/women/formal.html'`).
5. **About Page & Legacy Hash Anchor ([AboutPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/AboutPage.jsx), [WomenShowcasePage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/WomenShowcasePage.jsx#L9-L55)):**
   `AboutPage` renders brand curation philosophy at `/about.html`. `WomenShowcasePage` also retains the hidden `#aboutus` `.about-target` section revealed only when targeted via `/women.html#aboutus` (`display: none` -> `.about-target:target { display: block; }` in [style.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/style.css#L44-L50)).

---

## 8. Actual JavaScript and React Methods Used

To maintain technical precision for academic evaluation, symbols are grouped strictly by category:

- **React Components (JSX):** `App`, `Layout`, `RouteStyles`, `Header`, `Footer`, `IntroOverlay`, `Toast`, `WishlistButton`, `WishlistCard`, `RecentlyViewedSection`, `NewsletterSection`, `StyleGridTile`, `AuthSignedInView`, `HomePage`, `AboutPage`, `ContactPage`, `ThankYouPage`, `LoginPage`, `SignupPage`, `WishlistPage`, `OutfitDetailPage`, `MenHubPage`, `WomenHubPage`, `MenShowcasePage`, `WomenShowcasePage`, `NotFoundPage`, `AuthProvider`, `WishlistProvider`, `RecentlyViewedProvider`, `ToastProvider`.
- **Built-in React APIs & Hooks:** `createRoot`, `StrictMode`, `Fragment`, `createContext`, `useState`, `useEffect`, `useLayoutEffect`, `useRef`, `useCallback`, `useContext`.
- **React Router (`react-router-dom`) Components & Hooks:** `BrowserRouter`, `Routes`, `Route`, `Navigate`, `Outlet`, `Link`, `useLocation`, `useNavigate`, `useSearchParams`.
- **Custom Hooks (`src/hooks/`):** `useAuth`, `useWishlist`, `useRecentlyViewed`, `useToast`.
- **Custom JS Functions & Helpers (`src/utils/`, `src/styles/`, module scope):** `getUsers`, `saveUsers`, `getCurrentUser`, `setSessionUser`, `clearSessionUser`, `isValidEmail`, `resolveWishlistImagePath`, `getWishlistFallbackImage`, `getWishlist`, `saveWishlist`, `getRecentlyViewed`, `saveRecentlyViewed`, `resolveAssetUrl`, `resolveRoutePath`, `resolveFolderAsset`, `getRouteMeta`, `getFieldError`, `noopLookbook`, `spaFallbackBasePlugin`.
- **Context Actions & Component Event Handlers:** `refreshUser`, `loginSession`, `logoutSession`, `refreshWishlist`, `isWishlisted`, `toggleWishlist`, `removeFromWishlist`, `refreshRecentlyViewed`, `addRecentlyViewed`, `clearRecentlyViewed`, `showToast`, `hideToast`, `handleSubmit`, `handleForgotPassword`, `handleBlur`, `handleChange`, `handleReset`, `handleLogout`, `handleRecentlyViewedClick`, `handleDocumentClick`, `handleTrendingClick`, `handleCardClick`, `openPage`, `closePage`, `handleHamburgerClick`.
- **Browser / Web APIs:** `localStorage.getItem`, `localStorage.setItem`, `localStorage.removeItem`, `sessionStorage.getItem`, `sessionStorage.setItem`, `document.getElementById`, `document.createElement`, `document.head.appendChild`, `document.addEventListener`, `document.removeEventListener`, `document.title`, `document.body.style.overflow`, `window.scrollTo`, `window.history.replaceState`, `element.scrollIntoView`, `setTimeout`, `clearTimeout`, `requestAnimationFrame`, `cancelAnimationFrame`, `URLSearchParams`, `encodeURIComponent`.
- **Built-in JS Methods:** `JSON.parse`, `JSON.stringify`, `Array.prototype.map`, `.filter`, `.find`, `.findIndex`, `.some`, `.forEach`, `.push`, `.unshift`, `.splice`, `.slice`, `.includes`, `Object.values`, `String.prototype.trim`, `.toLowerCase`, `.toUpperCase`, `.startsWith`, `.endsWith`, `.replace`, `.replaceAll`, `.split`, `.pop`, `.match`, `RegExp.prototype.test`, `Math.floor`, `Math.random`, `Date.now`, `Date.prototype.toISOString`, `e.preventDefault`, `e.stopPropagation`.

---

## 9. Technical Feature-to-Method Mapping Table

| Feature | Component / File | Actual Function or Method Names | Technology / Concept Used | Working |
| :--- | :--- | :--- | :--- | :--- |
| **App Boot & Provider Stack** | [src/main.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/main.jsx#L10-L23) | `createRoot()`, `StrictMode`, `BrowserRouter`, `ToastProvider`, `AuthProvider`, `WishlistProvider`, `RecentlyViewedProvider` | React 19 Mounting, Context API, React Router 7 | Mounts SPA into `#root` with `basename={import.meta.env.BASE_URL}` and nests 4 global state providers around `App`. |
| **Routing & Clean URL Redirects** | [src/App.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/App.jsx#L39-L95) | `App()`, `Routes`, `Route`, `Navigate`, `MEN_STYLES.map()`, `WOMEN_STYLES.map()` | Declarative SPA Routing | Maps 27 primary routes, 25 `replace` redirects (e.g., `/about` → `/about.html`), and `*` → `NotFoundPage` inside `Layout`. |
| **Per-Route CSS & Font Isolation** | [RouteStyles.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/RouteStyles.jsx#L3-L38), [routeMeta.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/routeMeta.js), [routeStyleConfig.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/routeStyleConfig.js) | `RouteStyles()`, `useLayoutEffect`, `getRouteMeta()`, `document.createElement()`, `document.head.appendChild()`, `parentNode.removeChild()` | Vite `?inline` CSS imports + Synchronous DOM Style Injection | Injects route-specific `<style data-route-style="true">` and Google Font `<link>` before paint; removes them on route exit to prevent CSS collisions. |
| **Layout Orchestration & Scroll Reset** | [Layout.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/Layout.jsx#L12-L60) | `Layout()`, `useLocation()`, `useEffect`, `getRouteMeta()`, `hideToast()`, `refreshUser()`, `refreshWishlist()`, `requestAnimationFrame()`, `scrollIntoView()`, `window.scrollTo()` | React Router `Outlet`, Lifecycle Synchronization | Updates `document.title`, unlocks body overflow, clears toasts, re-syncs Auth/Wishlist state, and resets scroll or scrolls to `#hash` target on navigation. |
| **First-Visit Intro Splash** | [IntroOverlay.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/IntroOverlay.jsx#L3-L66) | `IntroOverlay()`, `useState()`, `useEffect()`, `sessionStorage.getItem()`, `sessionStorage.setItem()`, `setTimeout()`, `clearTimeout()` | `sessionStorage` + CSS `@keyframes` | Plays 9-letter blur animation on first tab visit (`elossence_intro_seen`), sets flag, and unmounts after `4500ms` so reload/navigation skips it. |
| **Header Navigation & Mobile Drawer** | [Header.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/Header.jsx#L7-L208) | `Header()`, `useState()`, `useRef()`, `useEffect()`, `useAuth()`, `useWishlist()`, `useToast()`, `handleDocumentClick()`, `handleLogout()`, `handleRecentlyViewedClick()`, `e.target`, `contains()` | Controlled Drawer via `openRouteKey === routeKey`, DOM Event Delegation | Renders 7 nav links, live `wishlistCount`, auth badge/logout (`350ms` delay), and responsive drawer that auto-closes on route change or outside click. |
| **Trending Showcase & Collection Links** | [HomePage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/HomePage.jsx#L57-L260) | `HomePage()`, `useNavigate()`, `useRecentlyViewed()`, `handleTrendingClick()`, `addRecentlyViewed()`, `resolveAssetUrl()`, `TRENDING_ITEMS.map()` | React Navigation, Prop Composition | Displays Hero, Heritage, Collections, Quote, 4 Trending cards (tracking click + navigating while nested `WishlistButton` stops bubbling), and Ethos. |
| **Men's & Women's Category Hubs** | [MenHubPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/MenHubPage.jsx), [WomenHubPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/WomenHubPage.jsx), [StyleGridTile.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/StyleGridTile.jsx) | `MenHubPage()`, `WomenHubPage()`, `StyleGridTile()`, `MEN_TILES.map()`, `WOMEN_TILES.map()`, `resolveAssetUrl()` | Reusable Presentational Tile + CSS Grid | Renders 8 clickable style tiles (`Casual`..`Y2K`) per gender linking to `/men/<slug>.html` or `/women/<slug>.html`. |
| **16 Outfit Style Detail Pages** | [OutfitDetailPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/OutfitDetailPage.jsx#L9-L121), [outfitPages.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/data/outfitPages.js) | `OutfitDetailPage()`, `resolveFolderAsset()`, `useEffect()`, `addRecentlyViewed()`, `handleCardClick()`, `showToast()`, `data.swatches.map()`, `data.cards.map()` | Data-Driven Dynamic Rendering, `useEffect` Auto-Tracking | Looks up `OUTFIT_PAGES["${folder}/${slug}"]`, auto-logs page visit on mount, renders hero + color swatches + 6 cards with `WishlistButton` and click tracking. |
| **Men's Showcase & Catalog Modal** | [MenShowcasePage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/MenShowcasePage.jsx#L11-L294), [menShowcaseCatalog.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/data/menShowcaseCatalog.js) | `MenShowcasePage()`, `openPage()`, `closePage()`, `handleLogout()`, `handleHamburgerClick()`, `window.scrollTo()`, `setHoveredCard()`, `document.body.style.overflow` | Modal State Machine, Scroll Locking, Inline Hover Scale | Renders 7 blocks; `Explore` opens full-screen catalog overlay (`10ms` fade-in + scroll lock); `Close [X]` fades out (`400ms`). Preserves double-toggle hamburger no-op and inert `"Quick Add +"`. |
| **Women's Showcase Page** | [WomenShowcasePage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/WomenShowcasePage.jsx#L4-L204) | `WomenShowcasePage()`, `noopLookbook()`, `resolveAssetUrl()` | Static Grid + CSS `:target` | Renders hidden `#aboutus` block and 5 `.wf-block` tiles; `noopLookbook` is an empty function and 3 local images (`chic`, `sumfit`, `atmfit`) 404 verbatim to legacy. |
| **Login, Signup & Session Auth** | [LoginPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/LoginPage.jsx), [SignupPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/SignupPage.jsx), [AuthSignedInView.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/AuthSignedInView.jsx), [AuthProvider.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/context/AuthProvider.jsx), [auth.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/auth.js) | `LoginPage()`, `SignupPage()`, `AuthSignedInView()`, `AuthProvider()`, `useAuth()`, `handleSubmit()`, `handleForgotPassword()`, `getUsers()`, `saveUsers()`, `getCurrentUser()`, `setSessionUser()`, `clearSessionUser()`, `isValidEmail()`, `loginSession()`, `logoutSession()` | Client-Side Simulated Auth (`localStorage`) + Context API | Validates inputs, seeds `DEFAULT_LOCAL_USERS`, verifies plaintext credentials in `elossence_users`, sets `elossence_current_user` + `elossence_session`, reveals demo password on Forgot Password, and guards signed-in state. |
| **Wishlist Engine** | [WishlistProvider.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/context/WishlistProvider.jsx), [WishlistButton.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/WishlistButton.jsx), [WishlistCard.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/WishlistCard.jsx), [WishlistPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/WishlistPage.jsx), [wishlist.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/wishlist.js) | `WishlistProvider()`, `useWishlist()`, `isWishlisted()`, `toggleWishlist()`, `removeFromWishlist()`, `getWishlist()`, `saveWishlist()`, `resolveWishlistImagePath()`, `getWishlistFallbackImage()`, `e.stopPropagation()` | Context API + `localStorage` + Event Propagation Control | Toggles saved items in `elossence_wishlist`, auto-repairs legacy relative/picsum image paths, stops card-click bubbling, syncs nav badge, and renders `WishlistCard` with `onError` fallback. |
| **Recently Viewed History Engine** | [RecentlyViewedProvider.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/context/RecentlyViewedProvider.jsx), [RecentlyViewedSection.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/RecentlyViewedSection.jsx), [recentlyViewed.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/recentlyViewed.js) | `RecentlyViewedProvider()`, `useRecentlyViewed()`, `refreshRecentlyViewed()`, `addRecentlyViewed()`, `clearRecentlyViewed()`, `getRecentlyViewed()`, `saveRecentlyViewed()`, `unshift()`, `slice(0, 8)` | Context API + `localStorage` Auto-Seeding + LRU-style Cap | Seeds 4 default looks on first visit (`elossence_recently_viewed`), deduplicates, prepends newest look, caps at 8 items, and supports clearing to `[]`. |
| **Concierge Contact Form** | [ContactPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/ContactPage.jsx#L20-L348) | `ContactPage()`, `getFieldError()`, `handleBlur()`, `handleChange()`, `handleSubmit()`, `handleReset()`, `Math.floor(100000 + Math.random() * 900000)`, `unshift()`, `requestAnimationFrame()` | Controlled Form, Blur/Input Validation, `localStorage` Simulation | Validates 4 fields live on blur/error-edit, generates `ELO-XXXXXX` ticket, saves to `elossence_inquiries`, shows success card after `600ms`, and resets focus to `#contactName`. |
| **Newsletter & Thank You Flow** | [NewsletterSection.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/NewsletterSection.jsx), [ThankYouPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/ThankYouPage.jsx) | `NewsletterSection()`, `ThankYouPage()`, `handleSubmit()`, `useNavigate()`, `useSearchParams()`, `encodeURIComponent()`, `some()`, `push()` | Controlled Input, Regex Check, Query Param + `localStorage` Fallback | Validates email, deduplicates into `elossence_subscribers`, stores `elossence_last_subscriber`, navigates to `/thankyou.html?email=...` after `450ms`, and displays subscribed email. |
| **Toast Notification System** | [ToastProvider.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/context/ToastProvider.jsx), [Toast.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/Toast.jsx) | `ToastProvider()`, `Toast()`, `useToast()`, `showToast()`, `hideToast()`, `setTimeout()`, `clearTimeout()` | Singleton UI Context + Resettable Timer | Shows bottom-right notification with icon and text for `3500ms`, resetting timer on consecutive triggers and hiding on route navigation. |
| **Static SPA 404 Fallback** | [public/404.html](file:///home/jagrit/Desktop/FEE-Evaluation/public/404.html), [index.html](file:///home/jagrit/Desktop/FEE-Evaluation/index.html#L7-L19), [vite.config.js](file:///home/jagrit/Desktop/FEE-Evaluation/vite.config.js#L9-L21) | `spaFallbackBasePlugin()`, `URLSearchParams()`, `window.history.replaceState()`, `encodeURIComponent()`, `location.replace()` | Vite Build Hook + HTML5 History API | Injects `BASE_PATH` into `dist/404.html`; redirects static-host 404s to `/?p=...` and restores the original path in browser history before SPA boot. |

---

## 10. Data Storage and Data Flow

### 10.1 Storage Mechanisms Inventory

| Storage Mechanism | Key / Variable | Stored Schema & Sample Value | Read By | Updated By | Persists Refresh? | Shared Across Pages? |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`localStorage`** | `elossence_users` | `[{ id, name, email, password, role, registeredAt }]` (plaintext password) | `getUsers()` ([auth.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/auth.js#L16-L38)) | `getUsers()` (initial seed), `SignupPage.handleSubmit` → `saveUsers()` | Yes | Yes |
| **`localStorage`** | `elossence_current_user` | `{ name, email }` | `getCurrentUser()` ([auth.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/auth.js#L48-L67)) | `setSessionUser()`, `clearSessionUser()` | Yes | Yes |
| **`localStorage`** | `elossence_session` | Email string (e.g. `"demo@elossence.com"`) | `getCurrentUser()` fallback ([auth.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/auth.js#L52)) | `setSessionUser()`, `clearSessionUser()` | Yes | Yes |
| **`localStorage`** | `elossence_wishlist` | `[{ id, name, image, category }]` | `getWishlist()` ([wishlist.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/wishlist.js#L86-L108)) | `WishlistProvider` (`toggleWishlist`, `removeFromWishlist`) + auto-repair in `getWishlist` | Yes | Yes |
| **`localStorage`** | `elossence_recently_viewed` | `[{ id, name, category, image, url, timestamp }]` (max 8) | `getRecentlyViewed()` ([recentlyViewed.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/utils/recentlyViewed.js#L3-L49)) | `getRecentlyViewed` (seeds 4 defaults), `RecentlyViewedProvider` (`addRecentlyViewed`, `clearRecentlyViewed`) | Yes | Yes |
| **`localStorage`** | `elossence_subscribers` | `[{ email, subscribedAt }]` | `NewsletterSection.handleSubmit` ([NewsletterSection.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/NewsletterSection.jsx#L45-L63)) | `NewsletterSection.handleSubmit` | Yes | Yes |
| **`localStorage`** | `elossence_last_subscriber` | Email string | `ThankYouPage` ([ThankYouPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/ThankYouPage.jsx#L9)) | `NewsletterSection.handleSubmit` | Yes | Yes |
| **`localStorage`** | `elossence_inquiries` | `[{ id, name, email, subject, message, submittedAt }]` | `ContactPage.handleSubmit` ([ContactPage.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/pages/ContactPage.jsx#L99-L102)) | `ContactPage.handleSubmit` | Yes | Yes |
| **`sessionStorage`** | `elossence_intro_seen` | `"true"` | `IntroOverlay` ([IntroOverlay.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/IntroOverlay.jsx#L6)) | `IntroOverlay` `useEffect` | Yes (tab session only) | N/A (Home only) |
| **React Context + `useState`** | `currentUser`, `wishlistItems`, `recentItems`, `toast` | Live JS objects/arrays in memory | Components via `useAuth`, `useWishlist`, `useRecentlyViewed`, `useToast` | Providers + `Layout` route-change refresh | Rehydrated from `localStorage` | Yes (across SPA routes) |
| **Static ES Modules** | `OUTFIT_PAGES`, `MEN_SHOWCASE_BLOCKS`, `MEN_SHOWCASE_CATALOG`, `DEFAULT_LOCAL_USERS` | Read-only JS objects/arrays | `OutfitDetailPage`, `routeMeta.js`, `MenShowcasePage`, `utils/auth.js` | Immutable at runtime | N/A (bundled) | Yes |
| **External APIs / Backend / DB** | *None* | *None* | *None* | *None* | No server persistence | No |

### 10.2 Data Flow Diagram

```mermaid
flowchart LR
    User(["User Interaction"]) --> Nav["Click Trending / Visit Detail Page"]
    User --> Heart["Click Wishlist Heart"]
    User --> AuthForm["Submit Login / Signup"]
    User --> SubForm["Submit Newsletter / Contact"]

    Nav --> RV["RecentlyViewedProvider.addRecentlyViewed()"]
    RV -->|"unshift + slice(0,8)"| LS_RV[("localStorage: elossence_recently_viewed")]
    LS_RV -->|"useRecentlyViewed()"| RVUI["RecentlyViewedSection + HomePage + WishlistPage"]

    Heart -->|"e.stopPropagation()"| WP["WishlistProvider.toggleWishlist()"]
    WP -->|"resolveWishlistImagePath()"| LS_W[("localStorage: elossence_wishlist")]
    LS_W -->|"useWishlist()"| WUI["Header Badge + WishlistButton + WishlistPage"]

    AuthForm -->|"isValidEmail() + getUsers()"| AP["AuthProvider.loginSession()"]
    AP --> LS_A[("localStorage: elossence_users / current_user / session")]
    LS_A -->|"useAuth()"| AUI["Header Badge + AuthSignedInView"]

    SubForm -->|"localStorage.setItem()"| LS_S[("localStorage: elossence_subscribers / inquiries")]
    SubForm -->|"450ms navigate / 600ms state"| Confirm["ThankYouPage (?email=) / Contact Success Card"]
```

---

## 11. UI and Styling Implementation

### 11.1 Stylesheet Organization & CSS Isolation Strategy

Instead of importing stylesheets globally in `main.jsx`, [src/styles/routeStyleConfig.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/routeStyleConfig.js#L1-L8) imports all `8` CSS files using Vite's `?inline` suffix so each CSS file compiles into a raw JavaScript string:

- [style.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/style.css) (1,498 lines): Main site theme (intro splash, header, hero, editorial sections, trending, ethos, recently viewed, newsletter, contact, thank-you, toast, footer).
- [menStyle.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/menStyle.css) (294 lines) & [womenStyle.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/womenStyle.css) (300 lines): Hub grid & detail page layout, hero-split, swatches, card grid, `.wishlist-btn`, `.elossence-toast`.
- [menShowcasePage.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/menShowcasePage.css) (1,004 lines): Self-contained theme for `/men.html` including sticky blurred header and `#pageOverlay` catalog modal.
- [womenShowcasePage.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/womenShowcasePage.css) (85 lines): Cream `#f5f1eb` 2-column `.wf-grid` rules layered after `style.css` on `/women.html`.
- [aboutPage.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/aboutPage.css) (47 lines), [authPage.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/authPage.css) (22 lines), [wishlistPage.css](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/wishlistPage.css) (90 lines).

`RouteStyles` appends only the sheets listed for the active route in [routeMeta.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/routeMeta.js) in exact cascade order (for example, `/men/men.html` loads `menStyleCss` before `styleCss` so `style.css` controls shared header/body, while `/women/index.html` loads `styleCss` before `womenStyleCss` so `womenStyle.css` applies its `#f6efe1` cream background and `Poppins` font).

### 11.2 Color Palettes, Typography, Layout & Effects

1. **Color Palettes (CSS Custom Properties):**
   - **Main Luxury Theme (`style.css` `:root`, lines 8–20):** `--ivory: #FBF3EF`, `--plum: #4B3230`, `--plum-soft: #7A5450`, `--rose: #C1877E`, `--bg-alt: #f4eae4`, `--bg: #faf6ef`, `--text-color: #2e2320`. Error accent: `#b94a48` (`style.css`) / `#b3392f` (`authPage.css`); success: `#3d7a4f` (`authPage.css`).
   - **Hub & Detail Theme (`menStyle.css` / `womenStyle.css` `:root`, lines 3–9):** `--cream: #f6efe1`, `--cream-deep: #efe4cd`, `--brown: #3b2a1e`, `--brown-soft: #6b4f3a`, `--line: #d9cbaf`. Plus 8 per-slug `.hero-text` palettes in `DETAIL_HERO_STYLES` (`routeStyleConfig.js`, lines 19–28).
   - **Men's Showcase Theme (`menShowcasePage.css` `:root`, lines 20–32):** `--bg-primary: #f8f1ed`, `--bg-secondary: #fbf6f2`, `--brown: #4a302d`, `--brown-light: #765e58`, `--border: #ded2cc`.

2. **Typography (Google Fonts):**
   - Main theme: `'Cormorant Garamond', serif` (headings, logo wordmark, `.serif`) + `'Jost', sans-serif` (body copy, buttons, nav).
   - Hub/Detail pages: `'Playfair Display', serif` + `'Poppins', sans-serif`.
   - Men's Showcase: `'DM Serif Display', serif` + `'Montserrat', sans-serif`.

3. **Layout Techniques (Flexbox & Grid):**
   - **Flexbox:** `.nav-wrapper`, `.nav-links`, `.nav-actions`, `#ellosence-intro`, `.hero-full`, `.heritage-section`, `.collection-block`, `.interlude`, `.form-group`, `.hero-split` (50/50 split on detail pages), `.auth-wrapper`, `.wishlist-card`, `.recent-card`, `.contact-form`.
   - **CSS Grid:** `.collections` (`repeat(2, minmax(0, 445px))`), `.grid-4` (`repeat(4, 1fr)`), `.grid-3` (`repeat(3, 1fr)`), `.footer-grid` (`2fr 1fr 1fr 1fr`), `.contact-grid` (`1fr 1.35fr`), `.recently-grid` & `.wishlist-grid` (`repeat(auto-fill, minmax(260px, 1fr))` / `250px`), Hub `.grid` (`repeat(4, 1fr)`), Detail `.more-grid` (`repeat(3, 1fr)`), `MenShowcasePage` `.grid-container` (`repeat(2, 1fr)` with `.block-7 { grid-column: span 2 }`).

4. **Responsive Breakpoints, Animations & Image Presentation:**
   - **Media Queries:** `max-width: 992px` in `style.css` (hamburger drawer using `clip-path: polygon(...)`, single-column grids, scaled hero text); `900px` in `style.css` (contact/thank-you stack) and `menStyle.css`/`womenStyle.css` (`2`-col hubs/grids, stacked `.hero-split`); `520px` in `menStyle.css`/`womenStyle.css` (`1`-col detail cards); `768px` in `authPage.css` & `womenShowcasePage.css`; `1000px`, `750px`, `480px` in `menShowcasePage.css`.
   - **Animations & Hover Effects:** `@keyframes loop-in`, `letter-in`, `fadeInOut`, `logo-zoom-out`, `intro-fade-out` (`style.css`), `recentSectionPulse` (`#recently-viewed:target`), `fadeIn` (`contact-success-state`), hover `transform: scale(1.05)`/`1.06` on images, `translateY(-4px/-5px)` card lift, `scale(1.12/1.15)` on `.wishlist-btn`, and `sepia(15%–18%) saturate(85%–90%)` on hub/detail card images (`object-fit: cover` and `aspect-ratio: 3/4` or `4/5`).

---

## 12. Routing and Navigation

Defined in [src/App.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/App.jsx#L39-L95) inside `<BrowserRouter basename={import.meta.env.BASE_URL}>` ([src/main.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/main.jsx#L12)):

- **Parent Route:** `<Route element={<Layout />}>` wraps all `53` child routes.
- **27 Primary Rendered Routes:**
  - Core pages: `/`, `/about.html`, `/contact.html`, `/thankyou.html`, `/login.html`, `/signup.html`, `/wishlist.html`.
  - Collection hubs & editorial showcases: `/men/men.html`, `/women/index.html`, `/men.html`, `/women.html`.
  - `8` Men's detail pages: `/men/{casual,formal,college,party,streetwear,traditional,minimal,y2k}.html` → `<OutfitDetailPage folder="men" slug={slug} />`.
  - `8` Women's detail pages: `/women/{casual,streetwear,formal,college,party,traditional,minimal,y2k}.html` → `<OutfitDetailPage folder="women" slug={slug} />`.
- **25 Clean-URL `<Navigate replace />` Redirects:** `/index.html` → `/`, `/about` → `/about.html`, `/contact` → `/contact.html`, `/thankyou` → `/thankyou.html`, `/login` → `/login.html`, `/signup` → `/signup.html`, `/wishlist` → `/wishlist.html`, `/men` → `/men/men.html`, `/women` → `/women/index.html`, plus all `16` extensionless `/men/<slug>` and `/women/<slug>` paths → `.html` equivalents.
- **1 Catch-All Fallback:** `path="*"` → `<NotFoundPage />`.
- **Static Host Deep-Link Recovery:** [public/404.html](file:///home/jagrit/Desktop/FEE-Evaluation/public/404.html) intercepts unknown static requests (such as direct visits to `/about` on GitHub Pages) and redirects to `/?p=/about`, which [index.html](file:///home/jagrit/Desktop/FEE-Evaluation/index.html#L7-L19) restores via `window.history.replaceState` before React Router evaluates routes.

---

## 13. Software and Hardware Requirements

### 13.1 Verified Software Requirements (From Repository & Configs)

- **Operating System:** Cross-platform OS capable of running Node.js and a modern browser (verified development environment: Linux; `.gitignore` also accounts for macOS `.DS_Store`).
- **Runtime & Package Manager:** Node.js (supporting ES Modules and Vite 8) and npm (verified npm `11.21.3` in workspace).
- **Web Browser:** Modern evergreen browser supporting ES2022 modules, CSS Grid, Flexbox, `clip-path`, `backdrop-filter`, `localStorage`, `sessionStorage`, and HTML5 History API (e.g., Chrome/Chromium, Firefox, Edge, Safari; [PARITY_REPORT.md](file:///home/jagrit/Desktop/FEE-Evaluation/PARITY_REPORT.md#L4) records verification in Google Chrome for Testing `156.0.8078.4`).
- **Core Stack & Tooling:** HTML5, CSS3, JavaScript (ES6+/JSX), React `19.3.1`, React Router DOM `7.18.7`, Vite `8.4.3`, ESLint `10.17.0`, Git.
- **Network Requirement (Runtime):** Internet connection required to load Google Fonts (`fonts.googleapis.com`) and external imagery (`images.unsplash.com`, `plus.unsplash.com`, `i.pinimg.com`, `picsum.photos`).

### 13.2 Reasonable Hardware Recommendations (Academic Presentation Reference)

*Note: Not enforced by code; practical minimums for smooth Vite bundling and browser rendering:*
- **Developer Machine:** Dual-core CPU (2.0 GHz+), 4 GB RAM minimum (8 GB recommended for Vite + browser DevTools), ~500 MB free disk space (project assets + `node_modules` + `dist/`), 1280×720+ display.
- **End-User / Client Device:** Any smartphone, tablet, or desktop computer (tested widths in `PARITY_REPORT.md`: `320px`, `768px`, `1024px`, `1440px`) with 2 GB+ RAM and standard internet connectivity.

---

## 14. Development and Deployment Workflow

### 14.1 Git Repository History

- **Branches:** `main` (`50` commits total) and `legacy-html` (`34` commits total).
- **Contributors (`git shortlog -sn --all`):** `Jagrit-2007` (31 commits), `Deepali` (11 commits) / `Deepali Goyal` (2 commits), `Dexter` (4 commits), `Tripti` (2 commits).
- **Migration History:** Commits `476555f` through `899ae7f` (Dec 14, 2026) migrated the codebase progressively page-by-page from `legacy/` into `src/`.

### 14.2 npm Scripts, Build, and Linting

From [package.json](file:///home/jagrit/Desktop/FEE-Evaluation/package.json#L6-L11):
- `npm run dev` → runs `vite` development server with HMR.
- `npm run build` → runs `vite build`, bundling `src/` into `dist/assets/index-CRbRr7Ex.js` (`398 KB`), `dist/index.html` (`817 B`), `dist/404.html` (`773 B`, processed by `spaFallbackBasePlugin` in [vite.config.js](file:///home/jagrit/Desktop/FEE-Evaluation/vite.config.js#L9-L21)), and copying all `public/` assets (`133` images).
- `npm run preview` → serves `dist/` locally via `vite preview`.
- `npm run lint` → runs `eslint .` (excluding `dist` and `legacy`). **Verified directly in this session:** exited with code `0` (`0` errors, `0` warnings).

### 14.3 Testing & Verification Status

- **Automated Unit / Integration / E2E Test Suite:** **None present** in `package.json` or repository.
- **Manual / Scripted Parity Audit ([PARITY_REPORT.md](file:///home/jagrit/Desktop/FEE-Evaluation/PARITY_REPORT.md)):** Documents parity checks against `legacy/` across `320px`, `768px`, `1024px`, and `1440px` viewports in headless Google Chrome for Testing `156.0.8078.4` (`0` console errors, `diff -qr` image parity).
- **Session Asset Parity Check (Verified):** `diff -qr` across all `5` asset directories confirmed all `133` images in `public/` are byte-identical to `legacy/`.
- **Live Deployed Site Comparison (`https://fee-evaluation.vercel.app/`):** **Not verified.** When the `browser` subagent invoked `chrome_devtools` MCP `list_pages`, it failed because Chrome remote debugging was inactive (`Could not find DevToolsActivePort for chrome at /home/jagrit/.config/google-chrome/DevToolsActivePort`). Consequently, runtime differences on Vercel (such as whether Vercel serves the current `main` React build vs `legacy-html`, or how Vercel handles `/about` clean URLs without a `vercel.json` rewrite) cannot be confirmed from tool output.

---

## 15. Implemented Features

Verified directly in `src/` source files:
1. Full 27-page + 404 SPA routing and 25 clean-URL `<Navigate replace />` redirects ([App.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/App.jsx)).
2. First-visit `4500ms` CSS-animated intro splash gated by `sessionStorage` ([IntroOverlay.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/IntroOverlay.jsx)).
3. Per-route stylesheet & Google Font isolation without style leakage ([RouteStyles.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/RouteStyles.jsx), [routeMeta.js](file:///home/jagrit/Desktop/FEE-Evaluation/src/styles/routeMeta.js)).
4. Responsive header with route-specific active highlighting, dynamic wishlist counter, auth badge/logout, and mobile hamburger drawer (`Header.jsx`, except on `MenShowcasePage`).
5. Men's & Women's 8-category Hub pages and all 16 parameterized `OutfitDetailPage` views (`96` outfit cards, color swatches, back navigation).
6. Men's Showcase (`/men.html`) interactive category catalog modal overlay with body scroll lock (`MenShowcasePage.jsx`).
7. Full client-side Wishlist engine (`add`/`remove`/sync, `e.stopPropagation()`, image path auto-repair, image `onError` fallback, empty state, shared counter).
8. Full client-side Recently Viewed engine (seeds 4 defaults, auto-tracks on 16 detail pages + trending/card clicks, deduplicates, caps at 8, clears to empty state).
9. Global singleton Toast notification system with `3500ms` resettable timer (`ToastProvider.jsx`, `Toast.jsx`).
10. Static-host `404.html` `?p=` redirect and `index.html` history restoration (`public/404.html`, `index.html`, `vite.config.js`).

---

## 16. Partially Implemented Features

Features that provide complete or partial UI and client-side behavior, but are simulated or incomplete internally:

1. **Login & Signup Authentication (`LoginPage.jsx`, `SignupPage.jsx`, `utils/auth.js`):** Full form UI, validation, duplicate checks, and session state exist, but credentials and plaintext passwords live only in browser `localStorage` (`elossence_users`), seeded with `demo@elossence.com` / `password123`, and `Forgot Password?` displays the plaintext password in the UI.
2. **Contact Us Concierge Form (`ContactPage.jsx`):** Complete real-time blur/input validation, `ELO-XXXXXX` ticket generation, and `600ms` success confirmation card, but inquiries are only unshifted into `localStorage` (`elossence_inquiries`) with zero server transmission or email delivery.
3. **Newsletter Subscription (`NewsletterSection.jsx`, `ThankYouPage.jsx`):** Email regex validation, duplicate prevention, and redirect to `/thankyou.html?email=...` work end-to-end, but subscribers are stored locally in `elossence_subscribers` with no mailing-list backend.
4. **`MenShowcasePage` `"Quick Add +"` & Hamburger (`MenShowcasePage.jsx`):**
   - Catalog modal cards render a `"Quick Add +"` span (`cursor: 'pointer'`, lines 270–281) with **no `onClick` handler** and no cart/bag integration.
   - `handleHamburgerClick()` (lines 87–91) toggles `menuOpen` twice, making the mobile hamburger button a no-op on `/men.html` (intentionally preserved from legacy).
5. **Placeholder Links (`HomePage.jsx`, `Footer.jsx`):**
   - `"Discover The Magic"` button in `HomePage` `.heritage-section` (line 133) points to `to="#"`.
   - `Footer` `index` and `womenShowcase` variants contain `to="#"` dead links across Discover, Maison, and Services columns.
6. **`WomenShowcasePage` Legacy Incomplete Elements (`WomenShowcasePage.jsx`):**
   - `noopLookbook()` (line 4) makes all 5 `"Explore Outfits"` buttons and `"Close ✕"` non-functional.
   - Three image paths (`images/chic.jpeg`, `images/sumfit.jpeg`, `images/atmfit.jpeg`) do not exist in `public/images/` (yielding HTTP 404 images).
   - Hero subtitle states `"Six curated looks"` while the grid renders `5` blocks.

---

## 17. Limitations and Future Scope

### Current Not-Implemented Production Capabilities
- **No Backend / REST or GraphQL API:** No server endpoints; zero `fetch`, `XMLHttpRequest`, or `axios` calls.
- **No Database:** All persistence disappears if browser site data is cleared and cannot sync across devices.
- **No Production Security:** No password hashing (bcrypt/Argon2), no JWT/HTTP-only cookies, no OAuth, and no email verification.
- **No E-Commerce Checkout:** No shopping bag/cart state, sizing/quantity selector, pricing/currency data, inventory management, order history, or payment gateway.
- **No Search, Filtering, or Sorting:** Users cannot search outfits by keyword or filter/sort collections by price, color, or garment type.
- **No Automated Test Suite:** No unit tests (Vitest/Jest) or automated CI end-to-end checks.
- **No Vercel Rewrite Config:** No `vercel.json` is present in the repository root (Vercel relies on static `404.html` `?p=` redirect if deployed from `main`).

### Future Scope
1. Connect a Node.js/Express or BaaS backend (e.g., Firebase/Supabase/PostgreSQL) with hashed credentials and JWT/session cookies.
2. Replace `localStorage` inquiry/newsletter sinks with real transactional email APIs (e.g., Resend, SendGrid, Nodemailer).
3. Wire `"Quick Add +"` in `MenShowcasePage` and add a Cart Context, product pricing, sizing options, search bar, and category filters.
4. Fix the missing images and implement the lookbook modal on `WomenShowcasePage`, replace `#` footer/CTA links, and add Vitest + Playwright tests.

---

## 18. Technical Summary for Project Presentation

For viva and faculty presentation, **Elossence** can be summarized clearly across four talking points:

1. **Architecture & Stack:** A React `19.3.1` + React Router `7.18.7` + Vite `8.4.3` Single Page Application migrated 1:1 from 27 legacy HTML/CSS/JS pages. State is cleanly separated into 4 React Contexts (`ToastContext`, `AuthContext`, `WishlistContext`, `RecentlyViewedContext`), 4 custom hooks, 5 pure utility modules, and 2 static catalog datasets.
2. **Standout Engineering Solution (CSS Isolation):** Because the legacy pages used 8 conflicting stylesheets, [RouteStyles.jsx](file:///home/jagrit/Desktop/FEE-Evaluation/src/components/RouteStyles.jsx) uses Vite `?inline` CSS imports and `useLayoutEffect` to dynamically mount and unmount `<style>` tags in `<head>` per route, preserving pixel-accurate themes without global style collisions.
3. **Interactive Frontend Engines:**
   - **Wishlist (`elossence_wishlist`):** `toggleWishlist()` with `e.stopPropagation()`, auto-repairing path resolver (`resolveWishlistImagePath()`), `onError` image fallback, and global header counter.
   - **Recently Viewed (`elossence_recently_viewed`):** Auto-seeds 4 curated items on first visit, auto-tracks `OutfitDetailPage` visits via `useEffect`, prepends via `.unshift()`, and caps history at 8 items via `.slice(0, 8)`.
   - **Client Services & Simulated Auth:** Real-time blur/input validation on `ContactPage` generating `ELO-XXXXXX` tickets (`elossence_inquiries`), regex-validated `NewsletterSection` passing query params to `ThankYouPage`, and `LoginPage`/`SignupPage` managing demo sessions (`elossence_users`, `elossence_current_user`).
4. **Honest Academic Transparency:** The application showcases complete frontend engineering, responsive CSS Grid/Flexbox design, SPA routing with static-host `404.html` `?p=` recovery, and modular React state flow, while explicitly acknowledging that authentication, contact tickets, and newsletter persistence are client-side `localStorage` simulations awaiting backend API integration.
