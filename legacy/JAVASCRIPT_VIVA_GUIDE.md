# 🎓 Complete JavaScript Viva & Code Architecture Guide
### Project: **Elossence — Luxury Fashion Showcase & Client Services**
**Target**: Front-End Engineering (FEE) Oral Examination / Viva Prep  
**Author / Developer**: Jagrit Bansal  

---

## 📌 Table of Contents
1. [Architectural Overview & Core Technologies](#1-architectural-overview--core-technologies)
2. [File 1: `users.js` — Offline Local User Database](#2-file-1-usersjs--offline-local-user-database)
3. [File 2: `loginsign.js` — Authentication & Session Engine](#3-file-2-loginsignjs--authentication--session-engine)
   - Form Handling & Validation Details
   - Sign-Up Workflow
   - Login Workflow & "Forgot Password" Feature
   - Session Management & Storage Keys
4. [File 3: `script.js` — Core Client Services & Interactive Engine](#4-file-3-scriptjs--core-client-services--interactive-engine)
   - Master Initialization (`DOMContentLoaded`)
   - Section 0: Intro Animation Controller
   - Section 1: Toast Notification System (Singleton)
   - Section 2: Responsive Hamburger Navigation
   - Section 3: Newsletter Subscription & Redirection
   - Section 4: Contact Us Form (Deep Validation & Inquiry Tickets)
   - Section 5: Subscribed / Thank You Dynamic Engine
   - Section 6: Dynamic Navbar Session State
   - Section 7: Wishlist Engine (Add/Remove, Badge Counter, Local Storage)
   - Section 8: Recently Viewed Engine (Auto-tracking, Seeding, History)
5. [File 4: `index.html` (Inline Script) — Splash Screen Pre-loader](#5-file-4-indexhtml-inline-script--splash-screen-pre-loader)
6. [File 5: `men.html` (Inline Script) — Dynamic Catalog Modal Engine](#6-file-5-menhtml-inline-script--dynamic-catalog-modal-engine)
7. [Inline Event Handlers across All HTML Files](#7-inline-event-handlers-across-all-html-files)
8. [Comprehensive Viva Questions & Rapid-Fire Answers Cheat Sheet](#8-comprehensive-viva-questions--rapid-fire-answers-cheat-sheet)

---

## 1. Architectural Overview & Core Technologies

- **Language**: Pure Vanilla JavaScript (ES6+ standard).
- **Libraries / Frameworks**: **Zero external dependencies** (no jQuery, no React, no external auth libraries). Everything is engineered with raw browser APIs.
- **Client-Side Storage**:
  - `localStorage`: Used for permanent client-side data that survives browser restarts (Registered Users, Active User Session, Wishlist Items, Newsletter Subscribers, Contact Inquiries, Recently Viewed Outfits).
  - `sessionStorage`: Used for temporary session-scoped states (e.g. `elossence_intro_seen` flag to prevent re-playing the 4.5-second intro animation during the same browser tab session).
- **Multi-Directory Architecture**: The website is structured into root files (`index.html`, `wishlist.html`, `contact.html`, etc.) and subfolders (`men/`, `women/`). JavaScript dynamically detects the relative URL depth to resolve image paths and page links correctly.

---

## 2. File 1: `users.js` — Offline Local User Database

### Purpose
Acts as the default offline database seed. When the website is opened on a brand-new browser where `localStorage` has no registered users, this file ensures there is an immediately usable demo account.

### Code Breakdown
```javascript
window.DEFAULT_LOCAL_USERS = [
  {
    id: "usr-1",
    name: "Jagrit Bansal",
    email: "demo@elossence.com",
    password: "password123",
    role: "Inner Circle Member",
    registeredAt: "2026-10-25"
  }
];
```

### Viva Explanation
- **Why attach to `window`?** Attaching to `window.DEFAULT_LOCAL_USERS` places the array in the global scope. This allows any subsequent script (`loginsign.js` or `script.js`) loaded on any HTML page to check and consume this default dataset without requiring build tools or ES modules.
- **Data Structure**: An array of user objects containing properties: `id`, `name`, `email`, `password`, `role`, and `registeredAt`.

---

## 3. File 2: `loginsign.js` — Authentication & Session Engine

### Purpose
Implements complete client-side user registration (Sign-up), credential verification (Login), session persistence, dynamic navbar states, and input validation.

### Key Variables & Storage Keys
- `USERS_KEY = "elossence_users"`: Key in `localStorage` storing all registered user objects (`[{ name, email, password, ... }]`).
- `CURRENT_USER_KEY = "elossence_current_user"`: Stores the active logged-in user object (`{ name, email }`).
- `SESSION_KEY = "elossence_session"`: Stores the active session email string.
- `BASE`: Dynamic path resolver checking `<script src*="loginsign.js">`. If loaded from a subfolder with `../`, `BASE` becomes `"../"`; otherwise `""`.

### Core Helper Functions

#### 1. `getUsers()`
- Reads raw string from `localStorage.getItem(USERS_KEY)`.
- If no data exists, initializes `localStorage` with `window.DEFAULT_LOCAL_USERS` (or fallback Jagrit Bansal demo user) and converts it to string via `JSON.stringify()`.
- Uses `JSON.parse(raw)` to return an active JavaScript array.
- Wrapped in `try...catch` to prevent JSON parsing crashes.

#### 2. `saveUsers(users)`
- Serializes the user array back to `localStorage` using `JSON.stringify(users)`.

#### 3. `getCurrentUser()`, `setSessionUser(user)`, `clearSessionUser()`
- `getCurrentUser()`: Checks `CURRENT_USER_KEY`. If empty, checks `SESSION_KEY`, finds the user in `getUsers()`, re-saves `CURRENT_USER_KEY`, and returns the user object.
- `setSessionUser(user)`: Saves active user to both `CURRENT_USER_KEY` and `SESSION_KEY`.
- `clearSessionUser()`: Calls `localStorage.removeItem()` on both keys to log the user out.

#### 4. `showMessage(text, type)`
- Locates `<p id="formMessage"></p>`.
- Updates `box.textContent = text` and sets `box.className = "form-message " + type` (styles error in red/rose or success in green).

#### 5. `isValidEmail(email)`
- Regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
  - `^[^\s@]+`: Beginning of string, one or more non-whitespace, non-`@` characters.
  - `@`: Literal `@` symbol.
  - `[^\s@]+`: Domain name (non-whitespace, non-`@`).
  - `\.`: Literal dot (`.`).
  - `[^\s@]+$`: Top-level domain to the end of the string.

---

### Form 1: Sign-Up Form Workflow (`#signupForm`)

#### Step-by-Step Execution:
1. **Already Logged In Check**:
   - On page load, calls `getCurrentUser()`.
   - If a session is active, it replaces the form container with an **"Already Signed In"** screen showing the user's name and email, a "Go to Home" button, and a "Sign Out" button (which invokes `clearSessionUser()` and reloads).
2. **Submit Event Listener (`e.preventDefault()`)**:
   - Prevents browser default HTTP page refresh.
   - Queries inputs: `name` (index 0), `email` (index 1), `password` (index 2).
   - Sanitizes with `.trim()` and converts email to `.toLowerCase()`.
3. **Validation Rules**:
   - Full Name: Must be at least 2 characters long (`name.length < 2`).
   - Email: Must match `isValidEmail(email)`.
   - Password: Must be at least 6 characters long (`password.length < 6`).
4. **Duplicate Prevention**:
   - Uses `users.some(u => u.email.toLowerCase() === email)`.
   - If true, halts and shows: *"An account with this email already exists."*
5. **Account Creation & Session Activation**:
   - Constructs new user `{ name, email, password }`.
   - Pushes to array and executes `saveUsers(users)`.
   - Calls `setSessionUser(newUser)` to immediately log in the new user.
   - Displays success message: *"Account created! Welcome, [FirstName]. Redirecting..."*.
   - Uses `setTimeout(..., 750)` to redirect to `index.html`.

---

### Form 2: Login Form Workflow (`#loginForm`)

#### Step-by-Step Execution:
1. **Already Logged In Check**: Identical guard as Sign-Up; prevents double-login.
2. **Submit Event Listener (`e.preventDefault()`)**:
   - Extracts `email` and `password`.
   - Validates that email and password fields are non-empty and email has valid syntax.
3. **Authentication Check**:
   - Searches registered array via `users.find(u => u.email.toLowerCase() === email)`.
   - If user not found: Shows error *"No account found with this email. Please sign up first."*
   - If found, compares passwords: `if (user.password !== password)`.
   - If mismatch: Shows error *"Incorrect password. Please verify and try again."*
4. **Successful Login**:
   - Invokes `setSessionUser(user)`.
   - Displays success feedback.
   - Redirects to `index.html` after 750ms.
5. **Forgot Password Demo Feature**:
   - Listens to click on `<a href="#">Forgot Password?</a>`.
   - Reads email input field. If email matches a user in `getUsers()`, displays the demo password directly in the message box for easy testing during evaluation!

---

### Dynamic Navbar Actions (`DOMContentLoaded` in `loginsign.js`)
- Checks `.nav-actions` container on auth pages.
- If logged in: Renders stylized badge: `✦ [FirstName]` and a `Logout` button.
- If clicked, clears storage session and reloads the page.
- If logged out: Renders `Login` and `Sign Up` buttons.

---

## 4. File 3: `script.js` — Core Client Services & Interactive Engine

### Master Event Listener (`DOMContentLoaded`)
```javascript
document.addEventListener('DOMContentLoaded', () => {
  initIntroAnimation();
  initHamburger();
  initNewsletter();
  initContactForm();
  initThankYouPage();
  updateNavSession();
  updateWishlistCount();
  syncWishlistButtons();
  renderWishlist();
  initRecentlyViewedAutoTrack();
  initOutfitCardTracking();
  renderRecentlyViewed();
});
```

---

### Section 0: Intro Animation Session Controller (`initIntroAnimation`)
- Checks for element `#ellosence-intro`.
- Hides it after 4500ms (4.5 seconds) via `setTimeout`.
- Sets `sessionStorage.setItem('elossence_intro_seen', 'true')` so subsequent page navigations within the session know the intro has already run.

---

### Section 1: Luxury Toast Notification (`showToast(message, icon)`)
- **Singleton DOM Pattern**: Checks `document.querySelector('.elossence-toast')`. If not found, dynamically creates `<div class="elossence-toast"></div>` and appends to `document.body`.
- Injects HTML with icon and message: `<span class="toast-icon">${icon}</span><span>${message}</span>`.
- Adds CSS class `.show` to trigger CSS slide/fade-in.
- **Timer Reset**: Uses `clearTimeout(toast._timeout)` before setting a new `setTimeout` (3500ms) to ensure rapid consecutive notifications don't vanish prematurely.

---

### Section 2: Responsive Hamburger Menu Navigation (`initHamburger`)
- Selects `.hamburger` and `.nav-links`.
- On click, toggles the `.active` class on both elements to open/close mobile navigation drawer.
- **Outside-Click Dismissal**: Listens to clicks on `document`. If `e.target` is not contained inside the hamburger or nav drawer (`!hamburger.contains(e.target) && !navLinks.contains(e.target)`), it removes `.active` to close the menu.

---

### Section 3: Newsletter Subscription & Redirection (`initNewsletter`)

#### How it works:
1. Selects `#newsletter-form`, `#newsletter-email`, and `#newsletter-msg` (with graceful fallback to `.newsletter .form-group`).
2. Listens to `submit` on the form or `click`/`Enter` on input.
3. **Validation**:
   - Trims input. If empty: prompts *"Please enter your email address."*
   - Checks against `emailRegex`. If invalid: prompts *"Please provide a valid email address."*
   - Highlights input border in crimson (`#b94a48`).
4. **Storage & De-duplication**:
   - Reads `elossence_subscribers` array from `localStorage`.
   - Uses `.some()` to check if email already exists.
   - If new, pushes `{ email, subscribedAt: new Date().toISOString() }` and saves to `localStorage`.
   - Stores `elossence_last_subscriber` with the email string.
5. **Dynamic Subfolder Redirection**:
   - Detects if currently in `/men/` or `/women/`.
   - Formulates target URL: `(isInSubfolder ? '../' : '') + 'thankyou.html?email=' + encodeURIComponent(cleanEmail)`.
   - Redirects user after 450ms.

---

### Section 4: Contact Us Form System (`initContactForm`)

#### Form Fields Validated:
- `contactName`: Full name (minimum 2 characters).
- `contactEmail`: Valid email format using regex.
- `contactSubject`: Dropdown `<select>` must not be empty.
- `contactMessage`: `<textarea>` must contain at least 10 characters.

#### Real-Time Interactive Validation:
- **`blur` event**: When a user leaves an input, `validateField()` executes immediately. If invalid, adds `.error` CSS class and injects specific guidance into `error-[fieldName]`.
- **`input` event**: If a field currently has an error, as the user types, it re-validates in real time and automatically clears the error once corrected.

#### Form Submission & Concierge Ticket Generation:
1. Prevents default reload (`e.preventDefault()`).
2. Runs validation loop across all fields. If any field fails, triggers `showToast('Please correct the highlighted fields.', '⚠')` and halts.
3. Disables submit button and updates text to *"Transmitting..."* to prevent multiple clicks.
4. Generates an inquiry ticket reference ID:
   ```javascript
   const ticketId = 'ELO-' + Math.floor(100000 + Math.random() * 900000);
   ```
5. Constructs inquiry object:
   ```javascript
   {
     id: ticketId,
     name: fields.name.value.trim(),
     email: fields.email.value.trim(),
     subject: fields.subject.value,
     message: fields.message.value.trim(),
     submittedAt: new Date().toISOString()
   }
   ```
6. Appends to `localStorage` under `elossence_inquiries` using `.unshift()` (latest inquiry first).
7. Transitions UI: hides form (`contactForm.style.display = 'none'`), displays `#contactSuccess`, injects user's name, email, and generated `#ELO-` ticket ID into the confirmation card.
8. Displays toast notification: *"Your inquiry has been delivered to the atelier concierge."*
9. **Reset Button (`#btnResetContact`)**: Resets form values, clears error states, restores form display, and focuses the name field.

---

### Section 5: Subscribed / Thank You Dynamic Engine (`initThankYouPage`)
- Reads email from URL query string using:
  ```javascript
  const urlParams = new URLSearchParams(window.location.search);
  const emailParam = urlParams.get('email');
  ```
- Fallback chain: `emailParam || localStorage.getItem('elossence_last_subscriber') || 'your email'`.
- Injects email into `<strong id="user-email"></strong>`.

---

### Section 6: Dynamic Navbar Session State (`updateNavSession`)
- Scans `localStorage` for `elossence_current_user`.
- If user is logged in:
  - Replaces `.nav-actions` with user badge: `✦ [FirstName]` and a `Logout` button.
  - Clicking badge triggers a luxury toast: `Account: [Name] ([Email]) - Stored in localStorage`.
  - Clicking logout clears session keys and reloads page with clean state.
- If not logged in: Renders `Login` and `Sign Up` buttons pointing to root or `../` depending on current folder.

---

### Section 7: Wishlist Engine

#### Data Storage
Saved in `localStorage` under key `"elossence_wishlist"` as an array of items:
`[{ id, name, image, category }]`.

#### Functions Breakdown:

1. **`getWishlist()` & `saveWishlist(items)`**:
   - Retrieves and parses items from `localStorage`.
   - Includes automatic image path repair (`resolveWishlistImagePath`) to ensure stored items never break when viewed from different directory depths.
2. **`updateWishlistCount()`**:
   - Counts items via `getWishlist().length`.
   - Updates every `.wishlist-count` element across the navigation bar.
3. **`toggleWishlist(button, id, name, image, category)`**:
   - Searches if item already exists in wishlist using ID or Name+Category.
   - **If already saved**: Removes item via `items.splice(index, 1)`, changes heart from `♥` to `♡`, removes `.active` class, and triggers removal toast.
   - **If not saved**: Resolves clean image path, pushes `{ id, name, image, category }`, changes heart from `♡` to `♥`, adds `.active` class, and triggers addition toast.
   - Calls `saveWishlist()`, `updateWishlistCount()`, `syncWishlistButtons()`, and `renderWishlist()`.
4. **`syncWishlistButtons()`**:
   - Reads all `.wishlist-btn` elements in the current DOM.
   - Parses the `onclick` attribute to find target item ID/Name.
   - Compares with stored wishlist. If saved, sets button to `♥` and adds `.active`; if not saved, resets to `♡`.
5. **`renderWishlist()`**:
   - If on `wishlist.html`, finds `#wishlist-items`.
   - If empty: Renders luxury empty state encouraging user to explore collections.
   - If items exist: Maps over array and dynamically generates cards with image, outfit name, category tag, and a "Remove ♡" button.
6. **`removeFromWishlist(id)`**:
   - Uses `items.filter(item => item.id !== id)` to remove selected item.
   - Saves, updates counters, re-renders wishlist, and updates hearts across the page.
7. **`resolveWishlistImagePath()` & `handleWishlistImgError()`**:
   - Intelligently determines whether an image needs a `women/`, `men/`, or root `images/` prefix so images never display as broken icons.
   - Attaches `onerror` handler to fallback to placeholder if a resource fails to load.

---

### Section 8: Recently Viewed Engine

#### Key Concept
Monitors outfits explored by the user and displays an interactive carousel/grid of recently browsed looks.

#### Functions Breakdown:

1. **`getRecentlyViewed()` with Seeding**:
   - Stored in `localStorage` under `elossence_recently_viewed`.
   - If storage is empty, it automatically seeds 4 curated outfits (Noir Structured Blazer, Men's Casual Ensemble, Organza Silk Wrap, Cashmere Overcoat) so the section is never empty on the first visit.
2. **`addRecentlyViewed(item)`**:
   - Deduplicates item from existing list.
   - Adds new look to the beginning of the list using `unshift()`.
   - Caps history to 8 items (`filtered.slice(0, 8)`).
   - Saves to `localStorage` and triggers `renderRecentlyViewed()`.
3. **`initRecentlyViewedAutoTrack()`**:
   - Runs automatically on any category page (e.g. `men/casual.html`, `women/formal.html`).
   - Reads the page's `<h1>` title and hero image `src`.
   - Automatically logs that style into Recently Viewed history!
4. **`initOutfitCardTracking()`**:
   - Adds click listeners to all outfit cards (`.card`).
   - Clicking any outfit card records that specific outfit into Recently Viewed history.
   - Safely ignores clicks on the wishlist heart via `if (e.target.closest('.wishlist-btn')) return;`.
5. **`trackTrendingClick(id, name, category, image, url)`**:
   - Helper invoked by trending cards on `index.html`.
   - Records the look into recently viewed and navigates to the detail page.
6. **`renderRecentlyViewed()`**:
   - Populates `#recently-viewed-container`.
   - Dynamically renders product cards with title, category, direct "View Look &rarr;" link, and a functioning wishlist heart button synchronized with current wishlist status.
7. **`clearRecentlyViewed()`**:
   - Empties the history array in `localStorage`, hides clear button, re-renders empty state, and shows toast notification.

---

## 5. File 4: `index.html` (Inline Script) — Splash Screen Pre-loader

### Location: Inside `<head>` (lines 10–16)
```html
<script>
  if (sessionStorage.getItem('elossence_intro_seen')) {
    document.write('<style>#ellosence-intro { display: none !important; }</style>');
  } else {
    sessionStorage.setItem('elossence_intro_seen', 'true');
  }
</script>
```

### Viva Explanation
- **Why in `<head>` before `<body>`?** This script runs synchronously before the browser paints the DOM.
- **Problem it solves**: If the user has already seen the 4.5-second brand intro animation in their current session, navigating back to Home should NOT replay the intro.
- **Mechanism**: If `sessionStorage` has `elossence_intro_seen`, it immediately injects a `<style>` block hiding `#ellosence-intro`. This completely eliminates FOUC (Flash of Unstyled Content) and prevents the user from having to wait through the intro again.

---

## 6. File 5: `men.html` (Inline Script) — Dynamic Catalog Modal Engine

### Location: Lines 1500–1852 of `men.html`

### 1. Catalog Data Store (`const catalogData`)
A JavaScript dictionary mapping category names to collections of outfit objects:
```javascript
const catalogData = {
  'Summer Ethnic': [
    { name: 'Ivory Cotton Silk Kurta Set', img: '...', badge: 'Selling Fast' },
    { name: 'Pastel Mint Linen Bandhgala', img: '...', badge: 'New' },
    { name: 'Sage Green Pleated Kurta', img: '...', badge: 'Trending' }
  ],
  'Winter Velvet': [ ... ],
  'Festive Wear': [ ... ],
  'Top Picks': [ ... ],
  'Advised Suits': [ ... ],
  'Trending Now': [ ... ],
  'Royal Sherwani': [ ... ]
};
```

### 2. `openPage(categoryTitle)`
- **DOM Elements**: `#pageOverlay`, `#overlayTitle`, `#productGrid`.
- Updates modal title: `titleEl.textContent = categoryTitle`.
- Clears previous contents: `gridEl.innerHTML = ''`.
- Retrieves corresponding outfits from `catalogData[categoryTitle]` (fallback to 'Top Picks').
- Loops over items with `.forEach()`:
  - Creates a card: `document.createElement('div')`.
  - Injects HTML with product image, badge, name, hover zoom effect (`onmouseover="this.style.transform='scale(1.05)'"`), and "Quick Add +" button.
  - Appends to `#productGrid`.
- Displays modal: `overlay.style.display = 'flex'`.
- Uses `setTimeout(() => overlay.classList.add('active'), 10)` to allow smooth CSS transition.
- **Scroll Lock**: `document.body.style.overflow = 'hidden'` prevents page behind the modal from scrolling while open!

### 3. `closePage()`
- Removes `.active` class to trigger smooth CSS fade-out.
- After 400ms (`setTimeout`), sets `overlay.style.display = 'none'`.
- **Restores Scroll**: `document.body.style.overflow = 'auto'`.

### 4. Dedicated Hamburger Toggle
- Listens on `DOMContentLoaded` and toggles `.active` on `.hamburger` and `.nav-links`.

---

## 7. Inline Event Handlers across All HTML Files

| Handler Code | File Location | Purpose & Viva Explanation |
| :--- | :--- | :--- |
| `onclick="window.location.href='login.html'"` | Headers across all pages | Programmatic client navigation without full anchor tag reloading. |
| `onclick="window.scrollTo({ top: 0, behavior: 'smooth' })"` | `men.html` logo | Smoothly scrolls viewport to top of page using Browser Object Model (BOM) API. |
| `onclick="event.stopPropagation(); toggleWishlist(this, ...)"` | `index.html` trending cards | **Crucial Viva Point**: `event.stopPropagation()` stops the click event from bubbling up to the parent card, preventing accidental page navigation when clicking the heart. |
| `onclick="toggleWishlist(this, 'c1', 'Plain tee...', 'men/images/c1.jpg', 'Men')"` | Style pages (`casual.html`, `formal.html`, etc.) | Adds/removes outfit from wishlist and syncs heart state. |
| `onclick="clearRecentlyViewed()"` | `index.html`, `wishlist.html` | Clears recent browsing history from `localStorage`. |
| `onclick="openPage('Summer Ethnic')"` | `men.html` showcase sections | Opens the dynamic catalog modal with that specific category. |
| `onclick="closePage()"` | `men.html` modal overlay | Closes the catalog modal and restores body scroll. |

---

## 8. Comprehensive Viva Questions & Rapid-Fire Answers Cheat Sheet

### Q1: What is the difference between `localStorage` and `sessionStorage` in this project?
> **Answer**:  
> Both are part of the HTML5 Web Storage API and store key-value pairs as strings up to ~5MB.  
> - **`localStorage`** persists permanently until explicitly cleared. In this project, it stores users (`elossence_users`), active login (`elossence_current_user`), wishlist items (`elossence_wishlist`), newsletter subscribers, and recently viewed outfits.  
> - **`sessionStorage`** lasts only as long as the current browser tab session. We use it for `elossence_intro_seen` so the 4.5-second intro animation plays only on the user's first visit to `index.html` during that session.

### Q2: Why is `e.preventDefault()` used in form submissions?
> **Answer**:  
> By default, an HTML form submission triggers an HTTP POST/GET request that refreshes or navigates away from the page. Calling `e.preventDefault()` stops this default browser behavior, allowing our JavaScript to inspect, validate inputs, interact with `localStorage`, display inline feedback, and smoothly navigate without reloading.

### Q3: Why is `event.stopPropagation()` used on the wishlist heart buttons?
> **Answer**:  
> On `index.html` and Recently Viewed cards, the entire card has a click listener that navigates to the outfit detail page. If the user clicks the heart icon located inside the card, the click event naturally **bubbles** up the DOM tree to the parent card. Calling `event.stopPropagation()` stops event bubbling, ensuring the wishlist heart toggles without triggering the parent card's page navigation.

### Q4: How is client-side form validation implemented?
> **Answer**:  
> Validation is implemented through custom JavaScript logic:
> 1. **Email Validation**: Using regular expression `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` to ensure `@` and valid domain extensions exist.
> 2. **Length Checks**: Ensuring full names have $\ge 2$ characters, passwords have $\ge 6$ characters, and inquiry messages have $\ge 10$ characters.
> 3. **Real-time Feedback**: `blur` listeners trigger errors immediately when leaving a field, and `input` listeners clear errors as the user corrects their typing.
> 4. **Visual Indicators**: Adding/removing `.error` classes, changing input borders to crimson, and displaying dedicated error text below each input.

### Q5: How do `JSON.stringify()` and `JSON.parse()` fit into this application?
> **Answer**:  
> `localStorage` only stores strings. When saving arrays or objects (like user lists or wishlist items), we use `JSON.stringify()` to serialize JavaScript objects into JSON strings. When retrieving them, we use `JSON.parse()` to deserialize the JSON string back into live JavaScript objects or arrays so we can use array methods like `.filter()`, `.map()`, or `.push()`.

### Q6: What Higher-Order Array methods are used and why?
> **Answer**:  
> - **`.some()`**: Checks if any element meets a condition (e.g. checking if an email is already registered or subscribed). Returns a boolean.
> - **`.find()`**: Finds and returns the first element that satisfies a condition (e.g. finding a user matching a login email).
> - **`.filter()`**: Returns a new array with items matching a predicate (e.g. removing an item from the wishlist or recently viewed list by ID).
> - **`.map()`**: Transforms array items into HTML template string cards to inject into the DOM via `innerHTML`.
> - **`.forEach()`**: Iterates through elements to attach event listeners or manipulate DOM elements.
> - **`.unshift()`**: Adds newly viewed outfits or inquiries to the very beginning of the array so latest items appear first.
> - **`.slice(0, 8)`**: Caps the recently viewed history to a maximum of 8 items.

### Q7: What is `DOMContentLoaded` and why is it preferred over `window.onload`?
> **Answer**:  
> `DOMContentLoaded` fires as soon as the HTML document is fully parsed and DOM tree is constructed, without waiting for heavy external assets like images and stylesheets to finish downloading. This makes our script execute faster and more responsively. `window.onload` waits for all images, frames, and assets to finish, which is much slower.

### Q8: How is the contact inquiry ticket reference generated?
> **Answer**:  
> Using JavaScript math functions:
> ```javascript
> const ticketId = 'ELO-' + Math.floor(100000 + Math.random() * 900000);
> ```
> `Math.random()` generates a floating-point number between $0$ and $1$. Multiplying by $900000$ and adding $100000$ guarantees a 6-digit number between $100,000$ and $999,999$. `Math.floor()` rounds down to an integer.

### Q9: How does the application handle relative paths between root files and subdirectories?
> **Answer**:  
> Because files exist in both the root directory (`/index.html`) and subdirectories (`/men/casual.html`, `/women/formal.html`), scripts detect the URL path using `window.location.pathname`. If it includes `/men/` or `/women/`, the script dynamically prepends `../` to URLs and image sources. Furthermore, helper functions like `resolveWishlistImagePath` and `resolvePath` ensure images display properly regardless of which page loads them.

### Q10: How does the catalog modal in `men.html` prevent background scrolling?
> **Answer**:  
> When `openPage()` is called, it sets `document.body.style.overflow = 'hidden'`, which locks the background viewport from scrolling while the user inspects the modal. When `closePage()` is executed, it restores scrolling with `document.body.style.overflow = 'auto'`.
