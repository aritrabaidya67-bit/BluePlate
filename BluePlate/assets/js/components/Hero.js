function Hero() {
  const featuredDish = dishes[0];

  return `
    <section class="py-5 bp-page-bg border-bottom bp-hairline" id="home">
      <div class="container py-lg-2">
        <div class="row align-items-center gy-4">
          <div class="col-lg-6 pe-lg-4">
            <span class="small fw-medium bp-accent d-inline-block mb-3 reveal-up">Neighbourhood food ordering</span>
            <h1 class="bp-hero-title fw-medium mb-3 reveal-up delay-1" style="max-width: 560px;">Fresh plates from kitchens near you</h1>
            <p class="fs-5 bp-secondary mb-4 reveal-up delay-2" style="max-width: 34rem;">Browse six local kitchens, filter by price or diet, and order with cash on delivery</p>
            <div class="position-relative hero-search-wrap reveal-up delay-3" style="max-width: 520px; z-index: 8;">
              <form class="d-flex flex-wrap flex-sm-nowrap align-items-center gap-2 bp-surface border bp-hairline rounded-3 shadow-sm p-1 ps-3" id="hero-search-form" role="search">
                <span class="bp-muted d-inline-flex align-items-center">${icon("search", { size: 18 })}</span>
                <input class="form-control border-0 shadow-none bg-transparent px-1" id="hero-search" type="search" placeholder="Search dishes or kitchens" aria-label="Search food or kitchens" autocomplete="off" aria-controls="search-suggestions" aria-expanded="false">
                <button class="btn btn-primary d-inline-flex align-items-center justify-content-center gap-2 fw-medium text-nowrap px-3" type="submit" aria-label="Search">Find food ${icon("arrowRight", { size: 16 })}</button>
              </form>
              <div class="search-suggestions card bp-surface border bp-hairline shadow rounded-3 p-2" id="search-suggestions" role="listbox" style="display: none;"></div>
            </div>
            <div class="d-flex align-items-center flex-wrap gap-2 mt-3 small bp-muted reveal-up delay-3">
              <span>Popular</span>
              <button class="btn btn-sm bp-surface border bp-hairline bp-secondary" type="button" data-search-term="pizza">Pizza</button>
              <button class="btn btn-sm bp-surface border bp-hairline bp-secondary" type="button" data-search-term="biryani">Biryani</button>
              <button class="btn btn-sm bp-surface border bp-hairline bp-secondary" type="button" data-search-term="burger">Burgers</button>
              <button class="btn btn-sm bp-surface border bp-hairline bp-secondary" type="button" data-search-term="dessert">Desserts</button>
            </div>
            <div class="d-flex flex-wrap align-items-center gap-3 mt-4 pt-3 border-top bp-hairline small bp-secondary tabular-nums reveal-up delay-3">
              <span class="d-inline-flex align-items-center gap-2">${icon("store", { size: 16 })} 6 kitchens</span>
              <span class="d-inline-flex align-items-center gap-2">${icon("utensils", { size: 16 })} 24 dishes</span>
              <span class="d-inline-flex align-items-center gap-2">${icon("shieldCheck", { size: 16 })} Cash on delivery</span>
            </div>
          </div>
          <div class="col-lg-6 ps-lg-4">
            <div class="card bp-surface border bp-hairline rounded-4 p-2 shadow reveal-up delay-2">
              <div class="hero-image-frame overflow-hidden rounded-3 bp-raised">
                <img class="img-fluid bp-cover" src="assets/images/food/restaurant-interior.jpg" alt="Warmly lit neighbourhood kitchen dining room">
              </div>
              <div class="p-3 pb-2">
                <div class="d-flex justify-content-between align-items-baseline gap-2 mb-2">
                  <span class="small fw-medium bp-muted">Kitchen pick</span>
                  <span class="small bp-secondary tabular-nums">${escapeHTML(featuredDish.restaurant)} · ${escapeHTML(featuredDish.prep)}</span>
                </div>
                <div class="d-flex flex-wrap flex-sm-nowrap justify-content-between align-items-center gap-3 pt-2 border-top bp-border-dashed">
                  <div class="d-flex align-items-center gap-3">
                    <img class="rounded-circle img-fluid hero-ticket-img flex-shrink-0" src="${escapeHTML(featuredDish.image)}" alt="${escapeHTML(featuredDish.name)}">
                    <div>
                      <strong class="d-block small fw-medium">${escapeHTML(featuredDish.name)}</strong>
                      <small class="d-block small bp-muted tabular-nums">${formatCurrency(featuredDish.price)} · ${featuredDish.vegetarian ? "Vegetarian" : "Non-vegetarian"}</small>
                    </div>
                  </div>
                  <div class="d-flex align-items-center gap-2">
                    <button class="btn btn-sm btn-outline-secondary quick-view-button" type="button" data-quick-view="${escapeHTML(featuredDish.id)}">Details</button>
                    <button class="btn btn-sm btn-outline-primary add-button d-inline-flex align-items-center gap-1 fw-medium text-nowrap" type="button" data-add="${escapeHTML(featuredDish.id)}" data-dish-name="${escapeHTML(featuredDish.name)}" aria-label="Add ${escapeHTML(featuredDish.name)} to cart">${icon("plus", { size: 14 })} <span data-add-label>Add</span></button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}