function RestaurantsSection() {
  const restaurantCardsHtml = restaurants.map(function (restaurant) {
    let itemCount = 0;
    for (let i = 0; i < dishes.length; i++) {
      if (dishes[i].restaurant === restaurant.name) {
        itemCount += 1;
      }
    }
    return `<div class="col-md-6 col-xl-4">${RestaurantCard(restaurant, itemCount)}</div>`;
  }).join("");

  return `
    <section class="py-5 bp-surface border-top border-bottom bp-hairline" id="restaurants">
      <div class="container py-lg-3">
        <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <span class="small fw-medium bp-muted d-block mb-1">Local kitchens</span>
            <h2 class="bp-display h2 fw-medium mb-0">Six neighbourhood kitchens</h2>
            <p class="small bp-secondary mt-2 mb-0">Open any kitchen to search its menu, compare prices, and copy its offer</p>
          </div>
          <a class="btn bp-page-bg border bp-hairline fw-medium d-none d-md-inline-flex align-items-center gap-2 text-nowrap" href="#menu">Browse full menu ${icon("arrowRight", { size: 16 })}</a>
        </div>

        <div class="row g-4" id="restaurant-grid">
          ${restaurantCardsHtml}
        </div>

        <div id="no-restaurant-results" class="card bp-page-bg border bp-hairline rounded-4 text-center p-5 d-none">
          <div class="d-inline-grid bp-raised rounded-2 mx-auto mb-3 bp-secondary" style="width: 40px; height: 40px; place-items: center;">${icon("store", { size: 18 })}</div>
          <h3 class="h5 fw-medium mb-2">No kitchens match that search</h3>
          <p class="small bp-secondary mb-0">Try a different kitchen name or cuisine</p>
        </div>
      </div>
    </section>`;
}