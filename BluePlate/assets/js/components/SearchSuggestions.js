function SearchSuggestions(query) {
  const normalized = String(query || "").trim().toLowerCase();
  if (normalized.length < 2) return "";

  const dishMatches = [];
  for (let i = 0; i < dishes.length; i++) {
    const item = dishes[i];
    const searchable = (item.name + " " + item.restaurant + " " + item.category).toLowerCase();
    if (searchable.indexOf(normalized) !== -1) {
      dishMatches.push(item);
      if (dishMatches.length === 4) break;
    }
  }

  const restaurantMatches = [];
  for (let i = 0; i < restaurants.length; i++) {
    const item = restaurants[i];
    const searchable = (item.name + " " + item.cuisine).toLowerCase();
    if (searchable.indexOf(normalized) !== -1) {
      restaurantMatches.push(item);
      if (restaurantMatches.length === 2) break;
    }
  }

  if (dishMatches.length === 0 && restaurantMatches.length === 0) {
    return '<div class="p-2 small bp-secondary">No close matches. Press Enter to check the full menu</div>';
  }

  const dishHtml = dishMatches.map(function (item) {
    return `
      <button class="btn btn-light bg-transparent border-0 w-100 d-flex align-items-center gap-3 p-2 rounded-2 text-start" type="button" data-search-select="${escapeHTML(item.name)}">
        <span class="d-grid bp-page-bg border bp-hairline rounded-2 bp-secondary flex-shrink-0" style="width: 32px; height: 32px; place-items: center;">${icon("utensils", { size: 16 })}</span>
        <span class="flex-grow-1 text-truncate"><strong class="d-block small fw-medium text-truncate">${escapeHTML(item.name)}</strong><small class="d-block small bp-muted text-truncate tabular-nums">${escapeHTML(item.restaurant)} · ${formatCurrency(item.price)}</small></span>
        <span class="badge bp-page-bg bp-muted border bp-hairline fw-medium">Dish</span>
      </button>`;
  }).join("");

  const restaurantHtml = restaurantMatches.map(function (item) {
    return `
      <button class="btn btn-light bg-transparent border-0 w-100 d-flex align-items-center gap-3 p-2 rounded-2 text-start" type="button" data-search-open-restaurant="${escapeHTML(item.id)}">
        <span class="d-grid bp-page-bg border bp-hairline rounded-2 bp-secondary flex-shrink-0" style="width: 32px; height: 32px; place-items: center;">${icon("store", { size: 16 })}</span>
        <span class="flex-grow-1 text-truncate"><strong class="d-block small fw-medium text-truncate">${escapeHTML(item.name)}</strong><small class="d-block small bp-muted text-truncate">${escapeHTML(item.cuisine)}</small></span>
        <span class="badge bp-page-bg bp-muted border bp-hairline fw-medium">Kitchen</span>
      </button>`;
  }).join("");

  return '<div class="px-2 pt-1 pb-2 small bp-muted fw-medium">Quick matches</div>' + dishHtml + restaurantHtml;
}