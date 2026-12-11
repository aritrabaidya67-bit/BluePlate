function FoodCard(food, favorite, cartQuantity) {
  const isFav = Boolean(favorite);
  const qty = cartQuantity || 0;
  const searchData = (food.name + " " + food.restaurant + " " + food.category + " " + food.description).toLowerCase();

  return `
    <article class="card h-100 bp-surface border bp-hairline rounded-4 overflow-hidden food-card" data-food-card data-id="${escapeHTML(food.id)}" data-category="${escapeHTML(food.category)}" data-vegetarian="${food.vegetarian}" data-price="${food.price}" data-search="${escapeHTML(searchData)}">
      <div class="food-image-wrap position-relative overflow-hidden bp-raised">
        <img class="img-fluid bp-cover" src="${escapeHTML(food.image)}" alt="${escapeHTML(food.name)}">
        <span class="badge bp-surface text-dark border bp-hairline position-absolute top-0 start-0 m-2 fw-medium">${escapeHTML(food.badge)}</span>
        <span class="food-diet ${food.vegetarian ? "veg" : "nonveg"}" aria-label="${food.vegetarian ? "Vegetarian" : "Non-vegetarian"}"></span>
        <button class="btn btn-sm bp-surface border bp-hairline favorite-button position-absolute top-0 end-0 m-2 p-0 d-grid ${isFav ? "is-favorite" : ""}" style="width: 32px; height: 32px; place-items: center;" type="button" data-favorite="${escapeHTML(food.id)}" aria-label="${isFav ? "Remove from" : "Add to"} favourites" aria-pressed="${isFav}">
          ${icon("heart", { size: 16, filled: isFav })}
        </button>
      </div>
      <div class="card-body d-flex flex-column p-3">
        <div class="d-flex justify-content-between align-items-center gap-2">
          <span class="small bp-muted">${escapeHTML(food.restaurant)}</span>
          <span class="d-inline-flex align-items-center gap-1 small fw-medium bp-rating text-nowrap tabular-nums">${icon("star", { size: 14, filled: true })} ${food.rating.toFixed(1)}</span>
        </div>
        <h3 class="fs-6 fw-medium my-2">${escapeHTML(food.name)}</h3>
        <p class="bp-clamp-2 small bp-secondary mb-3">${escapeHTML(food.description)}</p>
        <div class="mt-auto d-flex align-items-center justify-content-between gap-2 pt-2 border-top bp-hairline">
          <div class="fw-semibold tabular-nums">${formatCurrency(food.price)} ${food.oldPrice ? '<del class="small fw-normal bp-muted ms-1">' + formatCurrency(food.oldPrice) + "</del>" : ""}</div>
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-sm btn-outline-secondary quick-view-button" type="button" data-quick-view="${escapeHTML(food.id)}">Details</button>
            <button class="btn btn-sm btn-outline-primary add-button d-inline-flex align-items-center gap-1 fw-medium text-nowrap tabular-nums ${qty ? "has-cart-quantity" : ""}" type="button" data-add="${escapeHTML(food.id)}" data-dish-name="${escapeHTML(food.name)}" aria-label="Add ${escapeHTML(food.name)} to cart">
              ${icon("plus", { size: 14 })} <span data-add-label>${qty ? "Add (" + qty + ")" : "Add"}</span>
            </button>
          </div>
        </div>
      </div>
    </article>`;
}