import { categories, dishes, restaurants } from "../data/menu.js";
import { FoodCard } from "../components/FoodCard.js";
import { RestaurantCard } from "../components/RestaurantCard.js";
import { getState } from "../state/store.js";
import { icon } from "../utils/icons.js";

export function HomePage() {
  const favorites = getState().favorites;

  return `
    <main>
      <section class="container category-section" id="categories">
        <div class="category-heading">
          <div>
            <span class="section-kicker">Categories</span>
            <h2 class="section-title">Browse by craving</h2>
          </div>
          <a class="text-link" href="#menu">All ${dishes.length} dishes ${icon("arrowUpRight", { size: 16 })}</a>
        </div>

        <div class="category-list">
          ${categories.map(category => `
            <button
              class="category-pill ${category.id === "all" ? "active" : ""}"
              type="button"
              data-category-filter="${category.id}"
            >
              ${icon(category.icon, { size: 16 })}
              <span>${category.label}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="section-block menu-section" id="menu">
        <div class="container">
          <div class="section-heading-row">
            <div>
              <span class="section-kicker">Menu</span>
              <h2 class="section-title">All dishes</h2>
              <p class="section-subtitle">Filter by kitchen style, dietary preference, price, or rating</p>
            </div>

            <div class="menu-controls">
              <span class="fresh-indicator"><i></i> Prepared to order</span>
              <select id="menu-sort" class="form-select form-select-sm" aria-label="Sort menu">
                <option value="popular">Most loved</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
                <option value="name">Name: A to Z</option>
                <option value="fastest">Ready fastest</option>
                <option value="rating">Top rated</option>
              </select>
            </div>
          </div>

          <div class="filter-toolbar">
            <div class="filter-result-count">
              <strong id="results-count">${dishes.length}</strong>
              <span id="results-noun">${dishes.length === 1 ? "dish" : "dishes"}</span>
              <span id="filter-state-label">· full menu</span>
            </div>

            <div class="filter-options">
              <label class="veg-toggle">
                <input id="veg-filter" type="checkbox">
                <span class="toggle-track"></span>
                <span>Vegetarian only</span>
              </label>

              <select id="price-filter" class="form-select form-select-sm" aria-label="Filter by maximum price">
                <option value="all">Any price</option>
                <option value="200">Under ₹200</option>
                <option value="300">Under ₹300</option>
                <option value="500">Under ₹500</option>
              </select>

              <select id="rating-filter" class="form-select form-select-sm" aria-label="Filter by minimum rating">
                <option value="0">Any rating</option>
                <option value="4.5">4.5+ rating</option>
                <option value="4.7">4.7+ rating</option>
                <option value="4.8">4.8+ rating</option>
              </select>

              <button class="filter-clear" type="button" data-reset-filters>Clear filters</button>
            </div>
          </div>

          <div class="row g-4" id="food-grid">
            ${dishes.map(dish => `
              <div class="col-sm-6 col-lg-3">
                ${FoodCard(dish, favorites.includes(dish.id))}
              </div>
            `).join("")}
          </div>

          <div id="no-food-results" class="no-results d-none">
            <div class="no-results-icon">${icon("search", { size: 18 })}</div>
            <h3>No matching dishes</h3>
            <p>Try another search term or clear your active filters</p>
            <button class="btn btn-outline-primary" type="button" data-reset-filters>Clear filters</button>
          </div>

          <div class="section-bottom-action">
            <button class="outline-cta" type="button" data-reset-filters>
              Show all dishes ${icon("arrowRight", { size: 16 })}
            </button>
          </div>
        </div>
      </section>

      <section class="offer-section" id="offers">
        <div class="container">
          <div class="offer-panel">
            <div class="offer-text">
              <span class="offer-eyebrow">Kitchen offers</span>
              <h2>Save on your next order</h2>
              <p>Copy a promo code below and apply it in the cart before checkout</p>

              <div class="offer-voucher-list">
                <div class="offer-code-row">
                  <div class="offer-code-meta">
                    <span class="offer-code">WELCOME10</span>
                    <small>10% off orders above ₹199 · max saving ₹100</small>
                  </div>
                  <button type="button" data-copy-coupon data-coupon-code="WELCOME10">${icon("copy", { size: 16 })} Copy code</button>
                </div>

                <div class="offer-code-row">
                  <div class="offer-code-meta">
                    <span class="offer-code">BLUEPLATE15</span>
                    <small>15% off orders above ₹499 · max saving ₹150</small>
                  </div>
                  <button type="button" data-copy-coupon data-coupon-code="BLUEPLATE15">${icon("copy", { size: 16 })} Copy code</button>
                </div>
              </div>

              <div class="offer-footnote">Orders at or above ₹499 also receive free delivery</div>
            </div>

            <div class="offer-art">
              <img src="assets/images/food/pizza.jpg" alt="Freshly baked pizza topped with vegetables and herbs" loading="lazy">
            </div>
          </div>
        </div>
      </section>

      <section class="section-block restaurant-section" id="restaurants">
        <div class="container">
          <div class="section-heading-row">
            <div>
              <span class="section-kicker">Local kitchens</span>
              <h2 class="section-title">Six neighbourhood kitchens</h2>
              <p class="section-subtitle">Open any kitchen to search its menu, compare prices, and copy its offer</p>
            </div>
            <a class="outline-cta desktop-only" href="#menu">Browse full menu ${icon("arrowRight", { size: 16 })}</a>
          </div>

          <div class="row g-4" id="restaurant-grid">
            ${restaurants.map(restaurant => {
    const itemCount = dishes.filter(dish => dish.restaurant === restaurant.name).length;
    return `
                <div class="col-md-6 col-xl-4">
                  ${RestaurantCard(restaurant, itemCount)}
                </div>
              `;
  }).join("")}
          </div>

          <div id="no-restaurant-results" class="no-results d-none">
            <div class="no-results-icon">${icon("store", { size: 18 })}</div>
            <h3>No kitchens match that search</h3>
            <p>Try a different kitchen name or cuisine</p>
          </div>
        </div>
      </section>

      <section class="taste-section">
        <div class="container">
          <div class="taste-heading">
            <span class="section-kicker">Collections</span>
            <h2 class="section-title">Pick a mood for the table</h2>
          </div>

          <div class="taste-grid">
            <article class="taste-card taste-card-large">
              <img src="assets/images/food/restaurant-interior.jpg" alt="Warmly lit dining room" loading="lazy">
              <div>
                <span>Healthy bowls</span>
                <h3>Fresh greens and grain bowls</h3>
                <a href="#menu" data-category-shortcut="healthy">Browse healthy ${icon("arrowUpRight", { size: 16 })}</a>
              </div>
            </article>

            <article class="taste-card">
              <img src="assets/images/food/burger.jpg" alt="Double cheeseburger with fries" loading="lazy">
              <div>
                <span>Burgers</span>
                <h3>Smash patties and toasted buns</h3>
                <a href="#menu" data-category-shortcut="burger">Browse burgers ${icon("arrowUpRight", { size: 16 })}</a>
              </div>
            </article>

            <article class="taste-card">
              <img src="assets/images/food/chocolate-cake.jpg" alt="Layered chocolate fudge cake" loading="lazy">
              <div>
                <span>Desserts</span>
                <h3>Cakes, cheesecakes, and shakes</h3>
                <a href="#menu" data-category-shortcut="dessert">Browse desserts ${icon("arrowUpRight", { size: 16 })}</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section class="steps-section" id="steps">
        <div class="container">
          <div class="steps-header">
            <span class="section-kicker">How ordering works</span>
            <h2 class="section-title">Three steps to your order</h2>
          </div>

          <div class="row g-4">
            <div class="col-md-4">
              <article class="step-card">
                <div class="step-card-top">
                  <div class="step-icon">${icon("search", { size: 18 })}</div>
                  <span class="step-number">01</span>
                </div>
                <h3>Choose dishes</h3>
                <p>Search across kitchens or filter by vegetarian, price, and rating.</p>
              </article>
            </div>

            <div class="col-md-4">
              <article class="step-card">
                <div class="step-card-top">
                  <div class="step-icon">${icon("plus", { size: 18 })}</div>
                  <span class="step-number">02</span>
                </div>
                <h3>Build your cart</h3>
                <p>Adjust quantities, save favourites, and apply a promo code.</p>
              </article>
            </div>

            <div class="col-md-4">
              <article class="step-card">
                <div class="step-card-top">
                  <div class="step-icon">${icon("check", { size: 18 })}</div>
                  <span class="step-number">03</span>
                </div>
                <h3>Pay on delivery</h3>
                <p>Save your address once and settle in cash when your order arrives.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section class="closing-cta">
        <div class="container">
          <div class="closing-card">
            <div class="closing-copy">
              <span class="section-kicker">Ready to order</span>
              <h2>Your cart saves between visits</h2>
              <p>Keep dishes in your cart, save favourites per account, and reorder past meals in one tap.</p>
            </div>
            <a class="closing-button" href="#menu">Browse the menu ${icon("arrowRight", { size: 16 })}</a>
          </div>
        </div>
      </section>
    </main>`;
}
