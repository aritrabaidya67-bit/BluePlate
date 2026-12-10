function RestaurantDishCard(dish, favorite, cartQuantity) {
  const isFav = Boolean(favorite);
  const qty = cartQuantity || 0;
  const searchData = (dish.name + " " + dish.description).toLowerCase();

  return `
    <article class="restaurant-menu-item" data-restaurant-dish-card data-search="${escapeHTML(searchData)}" data-price="${dish.price}" data-rating="${dish.rating}">
      <div class="restaurant-menu-item-image">
        <img class="img-fluid" src="${escapeHTML(dish.image)}" alt="${escapeHTML(dish.name)}">
        <span class="food-diet ${dish.vegetarian ? "veg" : "nonveg"}" aria-label="${dish.vegetarian ? "Vegetarian" : "Non-vegetarian"}"></span>
        <button class="restaurant-menu-favorite ${isFav ? "is-favorite" : ""}" type="button" data-favorite="${escapeHTML(dish.id)}" aria-label="${isFav ? "Remove from" : "Add to"} favourites" aria-pressed="${isFav}">
          ${icon("heart", { size: 16, filled: isFav })}
        </button>
      </div>
      <div class="restaurant-menu-item-info">
        <div class="restaurant-menu-item-heading">
          <h4>${escapeHTML(dish.name)}</h4>
          <span class="restaurant-menu-rating">${icon("star", { size: 13, filled: true })} ${dish.rating.toFixed(1)}</span>
        </div>
        <p>${escapeHTML(dish.description)}</p>
        <div class="restaurant-menu-item-bottom">
          <strong>${formatCurrency(dish.price)}</strong>
          <button class="add-button ${qty ? "has-cart-quantity" : ""}" type="button" data-add="${escapeHTML(dish.id)}" data-dish-name="${escapeHTML(dish.name)}" aria-label="Add ${escapeHTML(dish.name)} to cart">
            ${icon("plus", { size: 14 })} <span data-add-label>${qty ? "Add (" + qty + ")" : "Add"}</span>
          </button>
        </div>
      </div>
    </article>`;
}
