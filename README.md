# Elossence — React + React Router Port

Strict 1:1 migration of the **Elossence** luxury fashion showcase from plain HTML/CSS/JavaScript to React (`react` 19, `react-dom` 19, `react-router-dom` 7) bundled with Vite (`vite` 8). All original files are preserved untouched inside `/legacy`.

---

## Setup & Scripts

```bash
npm install
npm run dev       # Start Vite development server
npm run build     # Build production bundle into dist/
npm run preview   # Preview production build locally
npm run lint      # Run ESLint across the React source tree
```

---

## Folder Structure

```text
.
├── index.html                  # Vite SPA entry with GitHub Pages ?p= path restore
├── vite.config.js              # Single BASE_PATH setting + 404.html base injection
├── eslint.config.js            # ESLint flat config
├── package.json
├── legacy/                     # Original HTML/CSS/JS/assets preserved intact
├── public/
│   ├── 404.html                # SPA fallback redirect for static hosting
│   ├── images/                 # 63 root showcase images
│   ├── images2/                # 18 women's category images (preserved duplicate folder)
│   ├── men/images/             # 20 men's showcase images
│   ├── women/images/           # 14 women's casual/streetwear images
│   └── women/images2/          # 18 women's category images
└── src/
    ├── App.jsx                 # Route definitions & clean-URL redirects
    ├── main.jsx                # Root render & context providers
    ├── components/             # Layout, RouteStyles, Header, Footer, Toast, etc.
    ├── context/                # AuthContext/Provider, WishlistContext/Provider, etc.
    ├── data/                   # Static catalog & 16 outfit detail page datasets
    ├── hooks/                  # useAuth, useWishlist, useRecentlyViewed, useToast
    ├── pages/                  # All page components + NotFoundPage
    ├── styles/                 # Frozen original CSS & verbatim page style blocks
    └── utils/                  # auth, wishlist, recentlyViewed, assets, paths helpers
```

---

## Full Route Map

| Original File | Primary Route | Clean Redirect | Page Component |
| :--- | :--- | :--- | :--- |
| `legacy/index.html` | `/` | `/index.html` → `/` | `HomePage` |
| `legacy/about.html` | `/about.html` | `/about` → `/about.html` | `AboutPage` |
| `legacy/contact.html` | `/contact.html` | `/contact` → `/contact.html` | `ContactPage` |
| `legacy/login.html` | `/login.html` | `/login` → `/login.html` | `LoginPage` |
| `legacy/signup.html` | `/signup.html` | `/signup` → `/signup.html` | `SignupPage` |
| `legacy/thankyou.html` | `/thankyou.html` | `/thankyou` → `/thankyou.html` | `ThankYouPage` |
| `legacy/wishlist.html` | `/wishlist.html` | `/wishlist` → `/wishlist.html` | `WishlistPage` |
| `legacy/men.html` | `/men.html` | — | `MenShowcasePage` |
| `legacy/women.html` | `/women.html` | — | `WomenShowcasePage` |
| `legacy/men/men.html` | `/men/men.html` | `/men` → `/men/men.html` | `MenHubPage` |
| `legacy/men/casual.html` | `/men/casual.html` | `/men/casual` → `/men/casual.html` | `OutfitDetailPage` |
| `legacy/men/formal.html` | `/men/formal.html` | `/men/formal` → `/men/formal.html` | `OutfitDetailPage` |
| `legacy/men/college.html` | `/men/college.html` | `/men/college` → `/men/college.html` | `OutfitDetailPage` |
| `legacy/men/party.html` | `/men/party.html` | `/men/party` → `/men/party.html` | `OutfitDetailPage` |
| `legacy/men/streetwear.html` | `/men/streetwear.html` | `/men/streetwear` → `/men/streetwear.html` | `OutfitDetailPage` |
| `legacy/men/traditional.html` | `/men/traditional.html` | `/men/traditional` → `/men/traditional.html` | `OutfitDetailPage` |
| `legacy/men/minimal.html` | `/men/minimal.html` | `/men/minimal` → `/men/minimal.html` | `OutfitDetailPage` |
| `legacy/men/y2k.html` | `/men/y2k.html` | `/men/y2k` → `/men/y2k.html` | `OutfitDetailPage` |
| `legacy/women/index.html` | `/women/index.html` | `/women` → `/women/index.html` | `WomenHubPage` |
| `legacy/women/casual.html` | `/women/casual.html` | `/women/casual` → `/women/casual.html` | `OutfitDetailPage` |
| `legacy/women/streetwear.html` | `/women/streetwear.html` | `/women/streetwear` → `/women/streetwear.html` | `OutfitDetailPage` |
| `legacy/women/formal.html` | `/women/formal.html` | `/women/formal` → `/women/formal.html` | `OutfitDetailPage` |
| `legacy/women/college.html` | `/women/college.html` | `/women/college` → `/women/college.html` | `OutfitDetailPage` |
| `legacy/women/party.html` | `/women/party.html` | `/women/party` → `/women/party.html` | `OutfitDetailPage` |
| `legacy/women/traditional.html` | `/women/traditional.html` | `/women/traditional` → `/women/traditional.html` | `OutfitDetailPage` |
| `legacy/women/minimal.html` | `/women/minimal.html` | `/women/minimal` → `/women/minimal.html` | `OutfitDetailPage` |
| `legacy/women/y2k.html` | `/women/y2k.html` | `/women/y2k` → `/women/y2k.html` | `OutfitDetailPage` |
| *(Catch-all)* | `*` | — | `NotFoundPage` |

---

## Changing the Base Path for GitHub Pages

The base path is controlled in a single place in [`vite.config.js`](vite.config.js):

```js
const BASE_PATH = '/';
```

For GitHub Pages project hosting (e.g. `https://<user>.github.io/FEE-Evaluation/`):

1. Change `BASE_PATH` in `vite.config.js` to `'/FEE-Evaluation/'`.
2. Run `npm run build`.
3. `BrowserRouter` (`basename={import.meta.env.BASE_URL}`), `resolveAssetUrl` (`import.meta.env.BASE_URL`), `index.html` (`%BASE_URL%`), and `dist/404.html` (automatically updated during build by `spaFallbackBasePlugin`) all update from that single `BASE_PATH` setting.
