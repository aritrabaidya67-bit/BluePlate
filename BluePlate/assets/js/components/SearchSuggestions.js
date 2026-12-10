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
    return '<div class="search-suggestions-empty">No close matches. Press Enter to check the full menu</div>';
  }

  const dishHtml = dishMatches.map(function (item) {
    return `
      <button class="search-suggestion" type="button" data-search-select="${escapeHTML(item.name)}">
        <span class="search-suggestion-icon">${icon("utensils", { size: 16 })}</span>
        <span><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.restaurant)} · ${formatCurrency(item.price)}</small></span>
        <span class="search-suggestion-type">Dish</span>
      </button>`;
  }).join("");

  const restaurantHtml = restaurantMatches.map(function (item) {
    return `
      <button class="search-suggestion" type="button" data-search-open-restaurant="${escapeHTML(item.id)}">
        <span class="search-suggestion-icon">${icon("store", { size: 16 })}</span>
        <span><strong>${escapeHTML(item.name)}</strong><small>${escapeHTML(item.cuisine)}</small></span>
        <span class="search-suggestion-type">Kitchen</span>
      </button>`;
  }).join("");

  return '<div class="search-suggestions-heading">Quick matches</div>' + dishHtml + restaurantHtml;
}
