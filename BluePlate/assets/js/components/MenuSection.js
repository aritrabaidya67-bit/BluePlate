function MenuSection() {
  const state = getState();

  const categoryButtons = categories.map(function (category) {
    const activeClass = category.id === "all" ? "active" : "";
    return `
      <button class="btn btn-sm bp-surface border bp-hairline rounded-2 category-pill d-inline-flex align-items-center gap-2 px-3 py-2 fw-medium ${activeClass}" type="button" data-category-filter="${category.id}">
        ${icon(category.icon, { size: 16 })}
        <span>${escapeHTML(category.label)}</span>
      </button>`;
  }).join("");

  const foodCardsHtml = dishes.map(function (dish) {
    const fav = state.favorites.indexOf(dish.id) !== -1;
    return `<div class="col-sm-6 col-lg-3">${FoodCard(dish, fav, 0)}</div>`;
  }).join("");

  return `
    <section class="container pt-5 pb-4" id="categories">
      <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
        <div>
          <span class="small fw-medium bp-muted d-block mb-1">Categories</span>
          <h2 class="bp-display h2 fw-medium mb-0">Browse by craving</h2>
        </div>
        <a class="small fw-medium bp-accent d-inline-flex align-items-center gap-1 text-nowrap" href="#menu">All ${dishes.length} dishes ${icon("arrowUpRight", { size: 16 })}</a>
      </div>

      <div class="btn-toolbar" role="toolbar" aria-label="Dish categories">
        <div class="btn-group flex-wrap gap-2" role="group" aria-label="Category filter buttons">
          ${categoryButtons}
        </div>
      </div>
    </section>

    <section class="py-5" id="menu">
      <div class="container">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <span class="small fw-medium bp-muted d-block mb-1">Menu</span>
            <h2 class="bp-display h2 fw-medium mb-0">All dishes</h2>
            <p class="small bp-secondary mt-2 mb-0">Filter by kitchen style, dietary preference, price, or rating</p>
          </div>

          <div class="d-flex align-items-center justify-content-between gap-3">
            <span class="d-inline-flex align-items-center gap-2 small bp-secondary text-nowrap"><i class="fresh-dot d-inline-block"></i> Prepared to order</span>
            <select id="menu-sort" class="form-select form-select-sm bp-surface w-auto" aria-label="Sort menu">
              <option value="popular">Most loved</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="name">Name: A to Z</option>
              <option value="fastest">Ready fastest</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
        </div>

        <div class="card bp-surface border bp-hairline rounded-3 p-3 mb-4">
          <div class="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3">
            <div class="small bp-secondary tabular-nums">
              <strong class="text-dark fw-semibold" id="results-count">${dishes.length}</strong>
              <span id="results-noun">${dishes.length === 1 ? "dish" : "dishes"}</span>
              <span class="bp-muted" id="filter-state-label">· full menu</span>
            </div>

            <div class="d-flex align-items-center flex-wrap gap-2 gap-md-3">
              <div class="form-check form-switch veg-switch mb-0 me-1">
                <input class="form-check-input" id="veg-filter" type="checkbox" role="switch">
                <label class="form-check-label small fw-medium" for="veg-filter">Vegetarian only</label>
              </div>

              <select id="price-filter" class="form-select form-select-sm bp-surface w-auto" aria-label="Filter by maximum price">
                <option value="all">Any price</option>
                <option value="200">Under ₹200</option>
                <option value="300">Under ₹300</option>
                <option value="500">Under ₹500</option>
              </select>

              <select id="rating-filter" class="form-select form-select-sm bp-surface w-auto" aria-label="Filter by minimum rating">
                <option value="0">Any rating</option>
                <option value="4.5">4.5+ rating</option>
                <option value="4.7">4.7+ rating</option>
                <option value="4.8">4.8+ rating</option>
              </select>

              <button class="btn btn-link btn-sm text-decoration-none fw-medium px-2 ms-auto ms-sm-0" type="button" data-reset-filters>Clear filters</button>
            </div>
          </div>
        </div>

        <div class="row g-4" id="food-grid">
          ${foodCardsHtml}
        </div>

        <div id="no-food-results" class="card bp-surface border bp-hairline rounded-4 text-center p-5 d-none">
          <div class="d-inline-grid bp-raised rounded-2 mx-auto mb-3 bp-secondary" style="width: 40px; height: 40px; place-items: center;">${icon("search", { size: 18 })}</div>
          <h3 class="h5 fw-medium mb-2">No matching dishes</h3>
          <p class="small bp-secondary mb-3">Try another search term or clear your active filters</p>
          <div><button class="btn btn-outline-primary btn-sm px-3" type="button" data-reset-filters>Clear filters</button></div>
        </div>

        <div class="text-center pt-4 mt-2">
          <button class="btn bp-surface border bp-hairline fw-medium d-inline-flex align-items-center gap-2 px-3 py-2" type="button" data-reset-filters>
            Show all dishes ${icon("arrowRight", { size: 16 })}
          </button>
        </div>
      </div>
    </section>`;
}