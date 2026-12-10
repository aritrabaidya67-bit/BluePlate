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
    <section class="section-block restaurant-section" id="restaurants">
      <div class="container">
        <div class="section-heading-row">
          <div>
            <span class="section-kicker">Local kitchens</span>
            <h2 class="section-title">Six neighbourhood kitchens</h2>
            <p class="section-subtitle">Open any kitchen to search its menu, compare prices, and copy its offer</p>
          </div>
          <a class="outline-cta desktop-only" href="#menu">Browse full menu ${icon("arrowRight", { size: 16 })}</a>
        </div>

        <div class="row g-4" id="restaurant-grid">
          ${restaurantCardsHtml}
        </div>

        <div id="no-restaurant-results" class="no-results d-none">
          <div class="no-results-icon">${icon("store", { size: 18 })}</div>
          <h3>No kitchens match that search</h3>
          <p>Try a different kitchen name or cuisine</p>
        </div>
      </div>
    </section>`;
}

