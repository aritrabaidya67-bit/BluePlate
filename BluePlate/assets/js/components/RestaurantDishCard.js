function RestaurantDishCard(dish, favorite, cartQuantity) {
  const isFav = Boolean(favorite);
  const qty = cartQuantity || 0;
  const searchData = (dish.name + " " + dish.description).toLowerCase();

  return `
    <article class="card h-100 bp-surface border bp-hairline rounded-3 overflow-hidden restaurant-menu-item" data-restaurant-dish-card data-search="${escapeHTML(searchData)}" data-price="${dish.price}" data-rating="${dish.rating}">
      <div class="restaurant-menu-item-image position-relative overflow-hidden bp-raised">
        <img class="img-fluid bp-cover" src="${escapeHTML(dish.image)}" alt="${escapeHTML(dish.name)}">
        <span class="food-diet ${dish.vegetarian ? "veg" : "nonveg"}" aria-label="${dish.vegetarian ? "Vegetarian" : "Non-vegetarian"}"></span>
        <button class="btn btn-sm bp-surface border bp-hairline restaurant-menu-favorite position-absolute top-0 end-0 m-2 p-0 d-grid ${isFav ? "is-favorite" : ""}" style="width: 32px; height: 32px; place-items: center;" type="button" data-favorite="${escapeHTML(dish.id)}" aria-label="${isFav ? "Remove from" : "Add to"} favourites" aria-pressed="${isFav}">
          ${icon("heart", { size: 16, filled: isFav })}
        </button>
      </div>
      <div class="card-body d-flex flex-column p-3">
        <div class="d-flex justify-content-between align-items-start gap-2">
          <h4 class="fs-6 fw-medium mb-0">${escapeHTML(dish.name)}</h4>
          <span class="d-inline-flex align-items-center gap-1 small fw-medium bp-rating text-nowrap tabular-nums">${icon("star", { size: 13, filled: true })} ${dish.rating.toFixed(1)}</span>
        </div>
        <p class="bp-clamp-2 small bp-secondary my-2">${escapeHTML(dish.description)}</p>
        <div class="mt-auto d-flex justify-content-between align-items-center gap-2 pt-2 border-top bp-hairline">
          <strong class="fw-semibold tabular-nums">${formatCurrency(dish.price)}</strong>
          <button class="btn btn-sm btn-outline-primary add-button d-inline-flex align-items-center gap-1 fw-medium text-nowrap tabular-nums ${qty ? "has-cart-quantity" : ""}" type="button" data-add="${escapeHTML(dish.id)}" data-dish-name="${escapeHTML(dish.name)}" aria-label="Add ${escapeHTML(dish.name)} to cart">
            ${icon("plus", { size: 14 })} <span data-add-label>${qty ? "Add (" + qty + ")" : "Add"}</span>
          </button>
        </div>
      </div>
    </article>`;
}