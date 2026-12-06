import { escapeHTML, formatCurrency } from "../utils/helpers.js";
import { icon } from "../utils/icons.js";

export function FoodCard(food, favorite = false, cartQuantity = 0) {
  return `
    <article class="food-card" data-food-card data-id="${escapeHTML(food.id)}" data-category="${escapeHTML(food.category)}" data-vegetarian="${food.vegetarian}" data-price="${food.price}" data-search="${escapeHTML(`${food.name} ${food.restaurant} ${food.category} ${food.description}`.toLowerCase())}">
      <div class="food-image-wrap">
        <img src="${escapeHTML(food.image)}" alt="${escapeHTML(food.name)}" loading="lazy">
        <span class="food-badge">${escapeHTML(food.badge)}</span>
        <span class="food-diet ${food.vegetarian ? "veg" : "nonveg"}" aria-label="${food.vegetarian ? "Vegetarian" : "Non-vegetarian"}"></span>
        <button class="favorite-button ${favorite ? "is-favorite" : ""}" type="button" data-favorite="${escapeHTML(food.id)}" aria-label="${favorite ? "Remove from" : "Add to"} favourites" aria-pressed="${favorite}">
          ${icon("heart", { size: 16, filled: favorite })}
        </button>
      </div>
      <div class="food-card-content">
        <div class="food-card-top">
          <span class="food-restaurant">${escapeHTML(food.restaurant)}</span>
          <span class="food-rating">${icon("star", { size: 14, filled: true })} ${food.rating.toFixed(1)}</span>
        </div>
        <h3>${escapeHTML(food.name)}</h3>
        <p>${escapeHTML(food.description)}</p>
        <div class="food-card-bottom">
          <div class="food-price">${formatCurrency(food.price)} ${food.oldPrice ? `<del>${formatCurrency(food.oldPrice)}</del>` : ""}</div>
          <div class="food-actions">
            <button class="quick-view-button" type="button" data-quick-view="${escapeHTML(food.id)}">Details</button>
            <button class="add-button ${cartQuantity ? "has-cart-quantity" : ""}" type="button" data-add="${escapeHTML(food.id)}" data-dish-name="${escapeHTML(food.name)}" aria-label="Add ${escapeHTML(food.name)} to cart">
              ${icon("plus", { size: 14 })} <span data-add-label>${cartQuantity ? `Add (${cartQuantity})` : "Add"}</span>
            </button>
          </div>
        </div>
      </div>
    </article>`;
}
