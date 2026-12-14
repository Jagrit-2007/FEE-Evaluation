# Elossence React Migration — Parity Report

Branch: `react-migration`  
Verification Environment: Headless Google Chrome for Testing `156.0.8078.4` via Chrome DevTools Protocol against static `/legacy` server (`http://127.0.0.1:4174`), Vite dev server (`http://127.0.0.1:5179`), and Vite production preview (`http://127.0.0.1:4175`).

---

## 1. Page-by-Page Parity Checklist (320px, 768px, 1024px, 1440px)

| Route | Original File | Status | Notes |
| :--- | :--- | :--- | :--- |
| `/` (+ `/index.html`) | `legacy/index.html` | PASS | 0 text, font, color, or layout diffs across 320/768/1024/1440px; intro splash plays once per session (`4500ms`) |
| `/about.html` | `legacy/about.html` | PASS | 0 diffs across all 4 widths |
| `/contact.html` | `legacy/contact.html` | PASS | 0 diffs across all 4 widths |
| `/thankyou.html` | `legacy/thankyou.html` | PASS | 0 diffs across all 4 widths; query param & `elossence_last_subscriber` fallback verified |
| `/login.html` | `legacy/login.html` | PASS | 0 diffs across all 4 widths (no footer, matching original) |
| `/signup.html` | `legacy/signup.html` | PASS | 0 diffs across all 4 widths (no footer, matching original) |
| `/wishlist.html` | `legacy/wishlist.html` | PASS | 0 diffs across all 4 widths; active solid heart `♥` in nav |
| `/men/men.html` | `legacy/men/men.html` | PASS | 0 diffs across all 4 widths (`menStyle.css` loaded before `style.css`) |
| `/women/index.html` | `legacy/women/index.html` | PASS | 0 diffs across all 4 widths (`style.css` loaded before `womenStyle.css`) |
| `/men/casual.html` | `legacy/men/casual.html` | PASS | 0 diffs across all 4 widths |
| `/men/formal.html` | `legacy/men/formal.html` | PASS | 0 diffs across all 4 widths |
| `/men/college.html` | `legacy/men/college.html` | PASS | 0 diffs across all 4 widths |
| `/men/party.html` | `legacy/men/party.html` | PASS | 0 diffs across all 4 widths; all 7 external `picsum.photos` images verified loaded (`naturalWidth > 0`) |
| `/men/streetwear.html` | `legacy/men/streetwear.html` | PASS | 0 diffs across all 4 widths |
| `/men/traditional.html` | `legacy/men/traditional.html` | PASS | 0 diffs across all 4 widths |
| `/men/minimal.html` | `legacy/men/minimal.html` | PASS | 0 diffs across all 4 widths |
| `/men/y2k.html` | `legacy/men/y2k.html` | PASS | 0 diffs across all 4 widths |
| `/women/casual.html` | `legacy/women/casual.html` | PASS | 0 diffs across all 4 widths |
| `/women/streetwear.html` | `legacy/women/streetwear.html` | PASS | 0 diffs across all 4 widths |
| `/women/formal.html` | `legacy/women/formal.html` | PASS | 0 diffs across all 4 widths |
| `/women/college.html` | `legacy/women/college.html` | PASS | 0 diffs across all 4 widths |
| `/women/party.html` | `legacy/women/party.html` | PASS | 0 diffs across all 4 widths |
| `/women/traditional.html` | `legacy/women/traditional.html` | PASS | 0 diffs across all 4 widths |
| `/women/minimal.html` | `legacy/women/minimal.html` | PASS | 0 diffs across all 4 widths |
| `/women/y2k.html` | `legacy/women/y2k.html` | PASS | 0 diffs across all 4 widths |
| `/women.html` | `legacy/women.html` | PASS | 0 diffs across all 4 widths; preserved 3 missing image paths (`chic.jpeg`, `sumfit.jpeg`, `atmfit.jpeg`) and no-op `openLookbook` |
| `/men.html` | `legacy/men.html` | PASS | 0 text, font, color, or `scrollWidth` diffs across all 4 widths; all 7 external images verified loaded |
| `*` (404) | *(new catch-all)* | PASS | Renders `"Page Not Found \| Elossence"` cleanly across all 4 widths |

---

## 2. Feature & Verification Checklist

| Feature / Check | Status | Observed Details |
| :--- | :--- | :--- |
| CSS Isolation (no reload across `/` → `/men/men.html` → `/men/casual.html` → `/` → `/women/index.html` → `/women/casual.html` → `/women.html` → `/men.html`) | PASS | `isolationDiffs: []` against fresh loads (0 font, background, height, or layout leaks) |
| Intro Splash (`elossence_intro_seen`) | PASS | Visible (`flex`) on initial visit, unmounts after `4500ms`, stays hidden on reload and return visits |
| Hamburger Menu (`Header`) | PASS | Opens at 320px/768px, closes on outside click, closes on route navigation |
| Toast Notifications (`.elossence-toast`) | PASS | Singleton toast displays with exact icon/text and `3500ms` resettable auto-hide; cleared on route change |
| Newsletter Flow | PASS | Empty/invalid email errors, `#b94a48` border, saves `elossence_subscribers` & `elossence_last_subscriber`, navigates to `/thankyou.html?email=...` after `450ms` |
| Contact Form | PASS | Real-time `blur`/`input` & submit validation, `ELO-XXXXXX` ticket ID, `elossence_inquiries` unshift, `600ms` success card transition, reset focuses `#contactName` |
| Auth (`LoginPage`, `SignupPage`, `Header` session) | PASS | `DEFAULT_LOCAL_USERS` seeding (`elossence_users`), login/signup validation, duplicate check, Forgot Password demo reminder, `750ms` redirect, `✦ FirstName` badge click toast, Already Signed In view, Sign Out / Logout (`350ms` in Header) |
| Wishlist Engine (`elossence_wishlist`) | PASS | Add/remove/sync across Home, detail pages, and Wishlist page; badge counter; category `"Collection"` formatting; `onError` fallback (`WishlistCard`); persists across reload |
| Recently Viewed Engine (`elossence_recently_viewed`) | PASS | Seeds 4 defaults if empty, trending card click tracks + navigates, auto-tracks on 16 detail pages, card click tracks without heart propagation, deduplicates & caps at 8, Clear History button, persists across reload |
| `men.html` Catalog Overlay | PASS | `10ms` fade-in with `body.style.overflow = 'hidden'`, `400ms` close with `overflow = 'auto'`, hover image scale |
| Production Build (`vite preview`) Deep Links, Redirects, Back/Forward & Refresh | PASS | All 39 tested routes/redirects/404 loaded with `rootLen > 0` on direct navigation and `location.reload()`; `history.back()`/`history.forward()` verified; `?p=` GitHub Pages SPA restore verified |
| Console Errors / Warnings & Tooling | PASS | 0 console errors, 0 console warnings, 0 page errors in dev and production preview; `npm run lint` (0 errors/warnings) and `npm run build` succeed |
| Local Assets (`public/`) | PASS | All 133 images verified byte-identical to `/legacy` via `diff -qr` |

---

## 3. Preserved Original Quirks & Intentional Decisions

1. **Root `women.html` missing images & undefined lookbook**: Kept `images/chic.jpeg`, `images/sumfit.jpeg`, and `images/atmfit.jpeg` as plain string paths (returning HTTP 404 at runtime identically to original HEAD), omitted the missing `women.css`, and kept `openLookbook` as a no-op.
2. **Root `men.html` double-bound hamburger**: Preserved the net no-op behavior caused by `men.html` and `script.js` both binding toggle handlers to `.hamburger`.
3. **Header `.logo-area` clickability & active link parity**: Kept `.logo-area` clickable only on `about`, `contact`, `login`, `signup`, `thankyou`, `wishlist` (and scroll-to-top on `men.html`), omitted `.active` on `Home` when on `/`, and preserved the exact per-page Footer link differences via `Footer` variants.
4. **Navbar Auth vs `loginsign.js` minor discrepancy**: Unified `Header` session UI via `AuthContext` matching `script.js` (`navUserBadge` click toast + `350ms` logout toast) across all pages with the standard header, while keeping `AuthSignedInView` immediate sign-out on `login.html`/`signup.html`.
5. **Unreferenced original files**: Moved `local_users.json` and `wishlist.css` (along with all original HTML/CSS/JS/MD/images) to `/legacy` without importing them.
6. **HTML tag balance cleanup in JSX**: Fixed unclosed/extra `</div>` tags in `legacy/men/*.html` (`casual.html` missing `</div>`, others having an extra `</div>`) during JSX conversion while producing the identical browser layout tree.

---

## 4. Exceptions (`dangerouslySetInnerHTML` & Browser Tooling Note)

- **`dangerouslySetInnerHTML`**: **0 uses** across the entire React codebase.
- **Browser Verification Note**: The `chrome_devtools` MCP subagent (`--autoConnect`) could not connect because desktop Chrome with remote debugging enabled was not running (`/home/jagrit/.config/google-chrome/DevToolsActivePort` absent). Instead, full visual, DOM, computed-style, screenshot, and interactive verification was executed directly against **Google Chrome for Testing `156.0.8078.4`** in headless CDP mode across 320px, 768px, 1024px, and 1440px widths.
