# 🍽️ BluePlate — Good food, good mood.

**BluePlate** is a food ordering web application that I built as my university project. It simulates a real-world food delivery platform where users can browse local kitchens, explore dishes, filter menus, apply coupon codes, and place orders — all from a clean, responsive, single-page interface.

I built the entire application using **HTML5**, **CSS3**, **JavaScript**, **jQuery 3.7**, and **Bootstrap 5.3**. The goal was to demonstrate how a structured, component-style interactive web application can be created with core web technologies — without relying on frameworks like React, Angular, or Vue.

> 🔗 **Live Site:** [blueplate-blond.vercel.app](https://blueplate-blond.vercel.app/)

---

## 📌 Project Details

| | |
|---|---|
| **Project Title** | BluePlate — Food Ordering Web Application |
| **Student Name** | Aritra Kumar Baidya |
| **Student Code** | BWU/BCA/25/055 |
| **University** | Brainware University |
| **Department** | Bachelor of Computer Applications (BCA) |
| **Technologies** | HTML5, CSS3, JavaScript, jQuery 3.7, Bootstrap 5.3 |
| **Deployment** | [blueplate-blond.vercel.app](https://blueplate-blond.vercel.app/) |
| **GitHub Repo** | [github.com/aritrabaidya67-bit/BluePlate](https://github.com/aritrabaidya67-bit/BluePlate) |

---

## 💡 What This Project Does

BluePlate is a single-page web application that works like a neighbourhood food delivery app. Here is what a user can do:

### 1. Sign In & Create an Account
- When you first open the app, you are greeted with a **sign-in and registration screen**.
- You can create an account with your full name, email address, optional phone number, and password (`6+` characters), or sign in directly with a valid email and password.
- Form fields are checked cleanly before entering the app, displaying inline validation feedback when inputs are missing or formatted incorrectly.
- Your active account, cart, favourites, delivery details, and placed orders stay active throughout your session.

### 2. Browse Local Kitchens
- The app features **6 neighbourhood kitchens**, each with its own cuisine style, interior photograph, delivery time, delivery fee, and offer code:

| Kitchen | Cuisine | Rating | Delivery Time |
|---|---|:---:|:---:|
| The Pizza Atelier | Italian · Pizza · Pasta | ⭐ 4.8 | 25–35 min |
| Spice Route Kitchen | Indian · Biryani · Tandoor | ⭐ 4.7 | 30–40 min |
| Burger Society | Burgers · American | ⭐ 4.6 | 20–30 min |
| Wok & Roll | Chinese · Asian · Noodles | ⭐ 4.7 | 25–35 min |
| Green Fork | Healthy · Salads · Bowls | ⭐ 4.6 | 20–30 min |
| Sugar Theory | Desserts · Cakes · Shakes | ⭐ 4.9 | 20–30 min |

- Clicking any kitchen card opens a **kitchen detail modal** showing its interior image, rating, review count, delivery fee, speciality, an exclusive offer banner with a one-click **Copy code** button, popular picks, and a full searchable, filterable kitchen menu.

### 3. Explore the Food Menu
- There are **24 dishes** spread across the 6 kitchens, organised into 7 browsable categories:
  - 🍕 **Pizza** — 4 dishes
  - 🍔 **Burgers** — 3 dishes
  - 🍛 **Indian** — 6 dishes
  - 🍜 **Asian** — 4 dishes
  - 🥗 **Healthy** — 3 dishes
  - 🍰 **Desserts** — 4 dishes
  - ❤️ **Favourites** — your saved dishes

- Each dish card displays:
  - A food photograph (with automatic SVG fallback handling if an image fails)
  - The dish name, description, and kitchen name
  - A star rating and veg/non-veg dietary indicator
  - The price in `₹`, with a strikethrough original price when discounted
  - A highlight badge (e.g., *Fan favourite*, *Bestseller*, *Kitchen special*)
  - A heart button to save it as a favourite
  - A **Details** button to open the quick-view modal with spice level, prep time, and quantity selector
  - An **Add** button with live in-cart quantity tracking

### 4. Search & Filter
- A **search bar** in the hero section filters dishes and kitchens in real time as you type, alongside clickable **popular search chips** (*Pizza*, *Biryani*, *Burgers*, *Desserts*).
- A **quick-matches suggestions dropdown** lists matching dishes and kitchens so you can jump straight to a meal or open a kitchen menu.
- Additional menu controls let you refine results immediately:

| Control | What It Does |
|---|---|
| Category buttons | Filter by Pizza, Burgers, Indian, Asian, Healthy, Desserts, or Favourites |
| Vegetarian toggle | Show only vegetarian dishes |
| Max price select | Filter dishes under `₹200`, `₹300`, or `₹500` |
| Min rating select | Show dishes rated `4.5+`, `4.7+`, or `4.8+` |
| Sort select | Sort by Most loved, Price (low/high), Name (A–Z), Ready fastest, or Top rated |
| Clear filters | Reset search and all active filters back to the full menu |

### 5. Add to Cart & Manage Your Order
- Clicking **Add** adds a dish to your cart and updates all card badges and the navbar counter.
- The **cart drawer** slides open from the right and includes:
  - Item rows with photos, restaurant names, unit prices, and quantity controls (`+` / `−`, up to `20` per item)
  - Buttons to remove individual items or clear the entire cart
  - An animated **free delivery progress bar** (`₹39` delivery below `₹499`; free delivery at `₹499+`)
  - A **promo code input** with live discount validation
  - A complete order breakdown of subtotal, delivery fee, discount, **5% GST** taxes, and total payable

| Code | Discount | Max Saving | Min Order |
|---|---|:---:|:---:|
| `WELCOME10` | 10% off | `₹100` | `₹199` |
| `BLUEPLATE15` | 15% off | `₹150` | `₹499` |

### 6. Checkout & Place an Order
- Clicking **Continue to checkout** opens the checkout modal with an inline order summary.
- Delivery fields validate required inputs for full name, `8–16` character phone number, street address, city, `6`-digit PIN code, and an optional delivery instruction note.
- Saved profile details auto-fill the form automatically.
- **Cash on delivery** is selected for payment; submitting displays an animated confirmation view with your generated order ID (`BP...`) and clears the cart.

### 7. View Order History & Reorder
- Open **Orders** from the navigation bar, profile menu, or footer to view placed orders with date/time, status, items, city/PIN, and total.
- Click **View details** to expand itemised pricing, full delivery address, and notes.
- Click **Order these again** to add all dishes from a past order straight back into your cart.

### 8. Save Favourites & Manage Your Profile
- Toggle favourites from food cards, the quick-view modal, or restaurant menus and track your saved count from the navbar heart icon.
- Open **My profile** from the navbar account dropdown or footer to save your delivery details (`name`, `phone`, `address`, `city`, `pincode`) or sign out of your session.

---

## 🛠️ Technologies I Used

| Technology | How It Is Used |
|---|---|
| **HTML5** | Semantic landmarks (`<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), accessibility attributes, skip link, and form controls |
| **CSS3** | Modular stylesheets under `assets/css/` using CSS custom properties (`tokens.css`), Flexbox, CSS Grid, transitions, and responsive media queries |
| **Bootstrap 5.3.3** | Responsive 12-column grid (`.container`, `.row`, `.col-*`), form styling (`.form-label`, `.form-control`, `.form-select`), buttons, `.btn-toolbar`/`.btn-group`, `.img-fluid`/`.rounded-circle`, `.dropdown`, and collapsible navbar (`bootstrap.Collapse`) |
| **JavaScript** | Client-side application logic split into static data, helpers, session state, UI components, page composition, and domain controllers |
| **jQuery 3.7.1** | Delegated event listeners (`$(document).on(...)`), DOM updates, and smooth UI animations (`.fadeIn()`, `.fadeOut()`, `.slideDown()`, `.slideUp()`, `.slideToggle()`, `.animate()`) |
| **Google Fonts** | `Instrument Sans` for body/UI text and `Newsreader` for display headings |
| **Vercel** | Static site hosting with HTTPS and global CDN |

---

## 📂 How the Project is Organised

```text
webtecno/
├── README.md
└── BluePlate/
    ├── index.html                      ← Single HTML page loading styles and ordered scripts
    │
    └── assets/
        ├── css/
        │   ├── main.css                ← Imports all 28 modular component stylesheets
        │   └── components/             ← Focused component & responsive CSS files (28 files)
        │       ├── auth-forms.css
        │       ├── auth-layout.css
        │       ├── buttons-forms.css
        │       ├── cart-drawer.css
        │       ├── cart-summary.css
        │       ├── categories.css
        │       ├── checkout-modal.css
        │       ├── collections.css
        │       ├── filters.css
        │       ├── food-card-actions.css
        │       ├── food-cards.css
        │       ├── footer.css
        │       ├── hero-copy.css
        │       ├── hero-visual.css
        │       ├── navbar-actions.css
        │       ├── navbar-base.css
        │       ├── offers.css
        │       ├── orders.css
        │       ├── overlays.css
        │       ├── quick-view.css
        │       ├── responsive-mobile.css
        │       ├── responsive-tablet.css
        │       ├── restaurant-cards.css
        │       ├── restaurant-menu.css
        │       ├── restaurant-modal.css
        │       ├── search-suggestions.css
        │       ├── steps-cta.css
        │       └── tokens.css
        │
        ├── images/
        │   ├── favicon.svg             ← BluePlate logo icon
        │   ├── food-fallback.svg       ← Automatic fallback graphic for failed image loads
        │   ├── food/                   ← 20 dish and dining photography assets (JPG)
        │   └── restaurants/            ← Dedicated kitchen interior photography (JPG)
        │
        └── js/
            ├── app.js                  ← App bootstrap, startApp(), syncUI(), and scroll/image hooks
            │
            ├── data/
            │   ├── categories.js       ← Dish category definitions
            │   ├── dishes.js           ← 24 menu items with pricing, dietary & rating info
            │   └── restaurants.js      ← 6 neighbourhood kitchens and offer codes
            │
            ├── utils/
            │   ├── helpers.js          ← HTML escaping, currency/date formatting, regex validation
            │   └── icons.js            ← Inline SVG icon helpers and brand mark
            │
            ├── state/
            │   ├── authState.js        ← Session account state, login, registration, sign-out
            │   └── cartState.js        ← Cart items, favourites, coupons, totals, and order history
            │
            ├── pages/
            │   └── HomePage.js         ← Main page composition (Menu, Offers, Kitchens, Steps)
            │
            ├── components/             ← 18 reusable UI template functions returning HTML strings
            │   ├── AuthScreen.js
            │   ├── CartDrawer.js
            │   ├── CheckoutModal.js
            │   ├── CollectionsAndSteps.js
            │   ├── FoodCard.js
            │   ├── Footer.js
            │   ├── Hero.js
            │   ├── MenuSection.js
            │   ├── Navbar.js
            │   ├── OffersSection.js
            │   ├── OrdersModal.js
            │   ├── ProfileModal.js
            │   ├── QuickViewModal.js
            │   ├── RestaurantCard.js
            │   ├── RestaurantDishCard.js
            │   ├── RestaurantModal.js
            │   ├── RestaurantsSection.js
            │   └── SearchSuggestions.js
            │
            └── controllers/            ← 8 domain controllers binding events and UI renders
                ├── authController.js
                ├── cartController.js
                ├── checkoutController.js
                ├── menuController.js
                ├── ordersAndProfileController.js
                ├── quickViewController.js
                ├── restaurantController.js
                └── uiHelpers.js
```

---

## 🔧 How to Run This Project Locally

Because scripts are loaded cleanly in dependency order via standard `<script>` tags, you can open `BluePlate/index.html` directly in a browser **or** serve it with a local development server:

**Step 1** — Clone the repository:

```bash
git clone https://github.com/aritrabaidya67-bit/BluePlate.git
cd BluePlate/BluePlate
```

**Step 2** — Open the app directly or start any local HTTP server:

| Method | Command | Opens at |
|---|---|---|
| Direct open | Double-click `BluePlate/index.html` | Opens in default browser |
| Python 3 | `python -m http.server 8000` | `http://localhost:8000` |
| Node.js | `npx serve .` | `http://localhost:3000` |
| PHP | `php -S localhost:8000` | `http://localhost:8000` |
| VS Code | Install **Live Server** extension -> click **Go Live** | Opens automatically |

**Step 3** — Sign in with a valid email and `6+` character password (or register an account) to explore the full application.

---

## 🧠 How I Built It — Architecture Explained

I followed a **component-based architecture** inspired by modern UI libraries, implemented using plain JavaScript functions and jQuery:

### Core Design
- Static catalogs (`data/`), shared utilities (`utils/`), and session state (`state/`) are loaded before UI templates and controllers in `index.html`.
- Every UI block (`Navbar`, `Hero`, `FoodCard`, `CartDrawer`, modals) is a small pure JavaScript function in `components/` returning an HTML string.
- `controllers/` handles user interactions through jQuery event delegation (`$(document).on(...)`) so dynamic cards and modals stay interactive after re-renders.
- Central UI synchronization runs through `syncUI()` in `app.js`, updating counts, badges, favourite toggles, card quantities, and open overlays whenever state changes.

### Data Flow

```text
User clicks "Add" on a dish card
        ↓
Delegated listener in cartController.js catches the click
        ↓
Calls addToCart() in cartState.js to update in-memory state
        ↓
Calls syncUI() in app.js
        ↓
Refreshes navbar cart badge, dish card button counts, cart drawer, and open modals
```

---

## 📱 Responsive Design

BluePlate adapts across screen sizes using Bootstrap responsive grid columns and breakpoint stylesheets (`responsive-tablet.css`, `responsive-mobile.css`):

| Screen Width | Layout Behaviour |
|:---:|---|
| **Desktop** (`>= 992px`) | Expanded desktop navigation bar, 4-column food grid (`col-lg-3`), 3-column restaurant grid (`col-xl-4`), side-by-side hero & modal layouts |
| **Tablet** (`< 992px`) | Collapsible navbar toggle, stacked hero visual/offer layout, 2-column food (`col-sm-6`) and restaurant (`col-md-6`) grids |
| **Mobile** (`< 768px`) | Single-column grids and collection cards, full-width checkout/quick-view layouts, compact spacing and touch-friendly controls (`< 480px`) |

---

## ⚠️ Important Notes

- **Front-End Only (Session State):** There is no backend server or database; account details, cart items, favourites, delivery profile, and placed orders are held in JavaScript memory during the active session and reset on refresh or sign-out.
- **Simulated Ordering:** Checkout validates delivery details and generates a confirmation receipt for Cash on Delivery without processing real payments.
- **Promo Codes:** Try `WELCOME10` (10% off orders above `₹199`) or `BLUEPLATE15` (15% off orders above `₹499`) inside the Cart Drawer.

---

## 👨‍💻 Created By

**Aritra Kumar Baidya**  
Student Code: **BWU/BCA/25/055**

🎓 **Brainware University**  
Department of Computational Sciences (BCA(H))

GitHub: [github.com/aritrabaidya67-bit](https://github.com/aritrabaidya67-bit)

---

*BluePlate — Made with care as a university project. © 2026*
