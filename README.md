# Price Checker (Frontend)

A collaborative frontend project for comparing product prices across shops. Built with plain HTML, CSS, and JavaScript (no build step).

## How to Run
1. Open `index.html` in a modern web browser.
2. Browse categories/products, compare prices, and use login/register (demo localStorage auth).

## Project Structure
- `index.html` - Homepage
- `login.html`, `register.html` - Authentication pages
- `css/` - Shared styles (`main.css`, `auth.css`)
- `js/` - Shared scripts (`app.js`, `data.js`)
- `pages/` - App pages (products, categories, compare, history, shops, profile, dashboard, favorites, notifications, admin)
- `categories/` - Category images
- `product_catalog/images/` - Product images

## Team Task Division (5 Phases)

| Phase | Goal | Merge order (dependency) |
|---|---|---|
| 1. Basic UI Structure | Foundation pages work | Tehdi first (shared shell) → Tilahun, Ebba, Firaol |
| 2. Main User Interfaces | Core user-facing pages | Ebba/Firaol after Phase 1 data exists → Tehdi/Tilahun in parallel |
| 3. Price Comparison Interfaces | Main comparison functionality | Tehdi compare page first → Tilahun history, Ebba best-deal, Firaol filters (parallel after) |
| 4. Additional Features | Enhancements | All parallel (separate pages) |
| 5. Final Frontend Integration | Connect everything, fix paths/bugs | Tehdi nav/home integration first → Tilahun auth/user → Ebba product/price → Firaol admin/shops/remaining; final merge by Tehdi |

### Phase 1 — Basic UI Structure (Foundation)
| Student | Assigned Feature | Branch / Commit | Files to Push |
|---|---|---|---|
| Tehdi | Homepage (Hero section, navbar, footer) | `feat/tehdi-homepage`<br>`feat: add homepage shell and shared layout` | `index.html`, `css/main.css`, `js/app.js`, `js/data.js` (base structure) |
| Tilahun | Login and Registration pages | `feat/tilahun-auth-pages`<br>`feat: add login and registration pages` | `login.html`, `register.html`, `css/auth.css` |
| Ebba | Product Categories page | `feat/ebba-categories`<br>`feat: add categories page and assets` | `pages/categories.html`, `categories/`, `js/data.js` (categories data) |
| Firaol | Product Listing page | `feat/firaol-product-listing`<br>`feat: add product listing page and assets` | `pages/products.html`, `product_catalog/images/`, `js/data.js` (products + shops data) |

**Phase 1 done when:** home opens, nav links work, login/register pages render, categories and products pages show data.

### Phase 2 — Main User Interfaces (Core Pages)
| Student | Assigned Feature | Branch / Commit | Files to Push |
|---|---|---|---|
| Tehdi | Featured Products section | `feat/tehdi-featured-products`<br>`feat: add featured products section on homepage` | `index.html` (featured section), `js/data.js` (featured flags), `css/main.css` (card styles if needed) |
| Tilahun | User Profile page | `feat/tilahun-profile`<br>`feat: add user profile page` | `pages/profile.html`, `js/app.js` (auth helpers), `css/main.css` (profile styles) |
| Ebba | Product Details page | `feat/ebba-product-details`<br>`feat: add product details page` | `pages/product-details.html`, `js/app.js` (query/product helpers), `css/main.css` (details styles) |
| Firaol | Shop Listing and Shop Details pages | `feat/firaol-shops`<br>`feat: add shop listing and shop details pages` | `pages/shops.html`, `pages/shop-details.html`, `js/data.js` (shop fields), `css/main.css` (shop styles) |

**Phase 2 done when:** homepage shows featured items, product details open by ID, shop list opens shop details, profile page loads.

### Phase 3 — Price Comparison Interfaces (Main Functionality)
| Student | Assigned Feature | Branch / Commit | Files to Push |
|---|---|---|---|
| Tehdi | Price Comparison page | `feat/tehdi-compare-page`<br>`feat: add price comparison page` | `pages/compare.html`, `js/data.js` (offers/lowest price), `css/main.css` (compare styles) |
| Tilahun | Price History and Price Trends page | `feat/tilahun-price-history`<br>`feat: add price history and trends page` | `pages/history.html`, `js/data.js` (history data), `css/main.css` (history styles) |
| Ebba | Cheapest Price / Best Deal display | `feat/ebba-best-deal`<br>`feat: add best deal and cheapest price display` | `pages/compare.html`, `pages/product-details.html`, `js/app.js`/`js/data.js` (lowest-price logic) |
| Firaol | Search and Advanced Filtering interface | `feat/firaol-search-filter`<br>`feat: add search and advanced product filters` | `pages/products.html`, `index.html` (home search), `css/main.css` (filter styles) |

**Phase 3 done when:** users can search/filter products, compare shop prices, see best deal, and view price history.

### Phase 4 — Additional Features (Enhancement)
| Student | Assigned Feature | Branch / Commit | Files to Push |
|---|---|---|---|
| Tehdi | Favorites / Wishlist page | `feat/tehdi-favorites`<br>`feat: add favorites wishlist page` | `pages/favorites.html`, `js/app.js` (favorites localStorage + count) |
| Tilahun | User Dashboard | `feat/tilahun-dashboard`<br>`feat: add user dashboard` | `pages/dashboard.html`, `js/app.js` (session/redirect), login/register redirect to dashboard |
| Ebba | Notifications interface | `feat/ebba-notifications`<br>`feat: add notifications page` | `pages/notifications.html`, `js/app.js` (notifications seed/read/unread count) |
| Firaol | Admin Dashboard UI | `feat/firaol-admin-dashboard`<br>`feat: add admin dashboard ui` | `pages/admin.html` |

**Phase 4 done when:** favorites persist, dashboard shows user info, notifications can be marked read, admin page shows summary.

### Phase 5 — Final Frontend Integration (Finalization)
| Student | Assigned Responsibility | Branch / Commit | Files to Check/Push |
|---|---|---|---|
| Tehdi | Homepage and navigation integration | `fix/tehdi-final-navigation`<br>`fix: integrate homepage navigation and shared layout` | `index.html`, `js/app.js`, `css/main.css` |
| Tilahun | Authentication and user pages integration | `fix/tilahun-auth-integration`<br>`fix: integrate auth profile dashboard flows` | `login.html`, `register.html`, `pages/profile.html`, `pages/dashboard.html`, `js/app.js` |
| Ebba | Product and price comparison integration | `fix/ebba-product-price-integration`<br>`fix: integrate product details compare and pricing` | `pages/categories.html`, `pages/product-details.html`, `pages/compare.html`, `pages/history.html`, `pages/notifications.html`, `js/data.js` |
| Firaol | Admin, shop, and remaining pages integration | `fix/firaol-admin-shops-integration`<br>`fix: integrate shops admin filters and assets` | `pages/products.html`, `pages/shops.html`, `pages/shop-details.html`, `pages/admin.html`, image/assets references |

**Final checklist:** test all nav links, search/filter, category/product/shop/compare/history flows, login/register/dashboard/profile, favorites/notifications, and image paths.
