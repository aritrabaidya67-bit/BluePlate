function MenuSection() {
  const state = getState();

  const categoryButtons = categories.map(function (category) {
    const activeClass = category.id === "all" ? "active" : "";
    return `
      <button class="category-pill ${activeClass}" type="button" data-category-filter="${category.id}">
        ${icon(category.icon, { size: 16 })}
        <span>${escapeHTML(category.label)}</span>
      </button>`;
  }).join("");

  const foodCardsHtml = dishes.map(function (dish) {
    const fav = state.favorites.indexOf(dish.id) !== -1;
    return `<div class="col-sm-6 col-lg-3">${FoodCard(dish, fav, 0)}</div>`;
  }).join("");

  return `
    <section class="container category-section" id="categories">
      <div class="category-heading">
        <div>
          <span class="section-kicker">Categories</span>
          <h2 class="section-title">Browse by craving</h2>
        </div>
        <a class="text-link" href="#menu">All ${dishes.length} dishes ${icon("arrowUpRight", { size: 16 })}</a>
      </div>

      <div class="btn-toolbar" role="toolbar" aria-label="Dish categories">
        <div class="btn-group category-list" role="group" aria-label="Category filter buttons">
          ${categoryButtons}
        </div>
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
          ${foodCardsHtml}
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
    </section>`;
}

