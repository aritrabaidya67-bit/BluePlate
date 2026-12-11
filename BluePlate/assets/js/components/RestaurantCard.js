function RestaurantCard(restaurant, itemCount) {
  const dishCount = itemCount || 0;
  const searchData = (restaurant.name + " " + restaurant.cuisine).toLowerCase();

  return `
    <article class="card h-100 bp-surface border bp-hairline rounded-4 overflow-hidden restaurant-card" data-restaurant-card data-open-restaurant="${escapeHTML(restaurant.id)}" role="button" data-restaurant-id="${escapeHTML(restaurant.id)}" data-search="${escapeHTML(searchData)}" tabindex="0" aria-label="Open ${escapeHTML(restaurant.name)} menu">
      <div class="restaurant-image position-relative overflow-hidden bp-raised">
        <img class="img-fluid bp-cover" src="${escapeHTML(restaurant.image)}" alt="Interior of ${escapeHTML(restaurant.name)}">
        <span class="badge bp-surface text-dark border bp-hairline position-absolute top-0 start-0 m-2 fw-medium">${escapeHTML(restaurant.tag)}</span>
        <span class="badge text-bg-dark position-absolute bottom-0 end-0 m-2 d-inline-flex align-items-center gap-1 fw-normal tabular-nums">${icon("clock", { size: 14 })} ${escapeHTML(restaurant.time)}</span>
      </div>
      <div class="card-body d-flex align-items-start justify-content-between gap-2 p-3 pb-2">
        <div>
          <h3 class="fs-6 fw-medium mb-1">${escapeHTML(restaurant.name)}</h3>
          <p class="small bp-muted mb-0">${escapeHTML(restaurant.cuisine)}</p>
        </div>
        <span class="badge bg-success-subtle text-success d-inline-flex align-items-center gap-1 text-nowrap tabular-nums">${icon("star", { size: 13, filled: true })} ${restaurant.rating.toFixed(1)} <small class="bp-muted fw-normal">(${escapeHTML(restaurant.reviews)})</small></span>
      </div>
      <div class="card-footer bg-transparent border-top bp-hairline d-flex align-items-center justify-content-between gap-2 px-3 py-2 small bp-muted tabular-nums">
        <span>${pluralize(dishCount, "dish", "dishes")} · ${escapeHTML(restaurant.fee)}</span>
        <span class="d-inline-flex align-items-center gap-1 bp-accent fw-medium text-nowrap">View menu ${icon("arrowUpRight", { size: 15 })}</span>
      </div>
    </article>`;
}