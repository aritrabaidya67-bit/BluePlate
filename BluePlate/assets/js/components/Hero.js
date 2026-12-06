import { dishes } from "../data/menu.js";
import { escapeHTML, formatCurrency } from "../utils/helpers.js";
import { icon } from "../utils/icons.js";

export function Hero() {
  const featuredDish = dishes[0];

  return `
    <section class="hero-section" id="home">
      <div class="container">
        <div class="row align-items-center gy-4">
          <div class="col-lg-6 hero-copy-wrap">
            <span class="hero-eyebrow reveal-up">Neighbourhood food ordering</span>
            <h1 class="hero-title reveal-up delay-1">Fresh plates from kitchens near you</h1>
            <p class="hero-description reveal-up delay-2">Browse six local kitchens, filter by price or diet, and order with cash on delivery</p>
            <div class="hero-search-wrap reveal-up delay-3">
              <form class="hero-search" id="hero-search-form" role="search">
                <span class="search-pin">${icon("search", { size: 18 })}</span>
                <input id="hero-search" type="search" placeholder="Search dishes or kitchens" aria-label="Search food or kitchens" autocomplete="off" aria-controls="search-suggestions" aria-expanded="false">
                <button type="submit" aria-label="Search">Find food ${icon("arrowRight", { size: 16 })}</button>
              </form>
              <div class="search-suggestions d-none" id="search-suggestions" role="listbox"></div>
            </div>
            <div class="search-hint reveal-up delay-3">
              <span>Popular</span>
              <button type="button" data-search-term="pizza">Pizza</button>
              <button type="button" data-search-term="biryani">Biryani</button>
              <button type="button" data-search-term="burger">Burgers</button>
              <button type="button" data-search-term="dessert">Desserts</button>
            </div>
            <div class="hero-facts reveal-up delay-3">
              <span class="hero-fact-item">${icon("store", { size: 16 })} 6 kitchens</span>
              <span class="hero-fact-item">${icon("utensils", { size: 16 })} 24 dishes</span>
              <span class="hero-fact-item">${icon("shieldCheck", { size: 16 })} Cash on delivery</span>
            </div>
          </div>
          <div class="col-lg-6 hero-visual-wrap">
            <div class="hero-visual-card reveal-up delay-2">
              <div class="hero-image-frame">
                <img src="assets/images/food/restaurant-interior.jpg" alt="Warm dining room at Spice Route Kitchen" fetchpriority="high">
              </div>
              <div class="hero-ticket">
                <div class="hero-ticket-head">
                  <span class="hero-ticket-kicker">Kitchen pick</span>
                  <span class="hero-ticket-kitchen">${escapeHTML(featuredDish.restaurant)} · ${escapeHTML(featuredDish.prep)}</span>
                </div>
                <div class="hero-ticket-body">
                  <div class="hero-ticket-dish">
                    <img src="${escapeHTML(featuredDish.image)}" alt="${escapeHTML(featuredDish.name)}">
                    <div>
                      <strong>${escapeHTML(featuredDish.name)}</strong>
                      <small>${formatCurrency(featuredDish.price)} · ${featuredDish.vegetarian ? "Vegetarian" : "Non-vegetarian"}</small>
                    </div>
                  </div>
                  <div class="hero-ticket-actions">
                    <button class="quick-view-button" type="button" data-quick-view="${escapeHTML(featuredDish.id)}">Details</button>
                    <button class="add-button" type="button" data-add="${escapeHTML(featuredDish.id)}" data-dish-name="${escapeHTML(featuredDish.name)}" aria-label="Add ${escapeHTML(featuredDish.name)} to cart">${icon("plus", { size: 14 })} <span data-add-label>Add</span></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}
