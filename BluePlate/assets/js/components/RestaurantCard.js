function RestaurantCard(restaurant, itemCount) {
  const dishCount = itemCount || 0;
  const searchData = (restaurant.name + " " + restaurant.cuisine).toLowerCase();

  return `
    <article class="restaurant-card" data-restaurant-card data-open-restaurant="${escapeHTML(restaurant.id)}" role="button" data-restaurant-id="${escapeHTML(restaurant.id)}" data-search="${escapeHTML(searchData)}" tabindex="0" aria-label="Open ${escapeHTML(restaurant.name)} menu">
      <div class="restaurant-image">
        <img class="img-fluid" src="${escapeHTML(restaurant.image)}" alt="Interior of ${escapeHTML(restaurant.name)}">
        <span class="restaurant-tag">${escapeHTML(restaurant.tag)}</span>
        <span class="restaurant-time">${icon("clock", { size: 14 })} ${escapeHTML(restaurant.time)}</span>
      </div>
      <div class="restaurant-info">
        <div>
          <h3>${escapeHTML(restaurant.name)}</h3>
          <p>${escapeHTML(restaurant.cuisine)}</p>
        </div>
        <span class="restaurant-rating">${icon("star", { size: 13, filled: true })} ${restaurant.rating.toFixed(1)} <small>(${escapeHTML(restaurant.reviews)})</small></span>
      </div>
      <div class="restaurant-foot">
        <span>${pluralize(dishCount, "dish", "dishes")} · ${escapeHTML(restaurant.fee)}</span>
        <span class="restaurant-open-label">View menu ${icon("arrowUpRight", { size: 15 })}</span>
      </div>
    </article>`;
}
