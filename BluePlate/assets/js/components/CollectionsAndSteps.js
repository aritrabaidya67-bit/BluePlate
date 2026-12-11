function CollectionsAndSteps() {
  return `
    <section class="py-5">
      <div class="container">
        <div class="mb-4">
          <span class="small fw-medium bp-muted d-block mb-1">Collections</span>
          <h2 class="bp-display h2 fw-medium mb-0">Pick a mood for the table</h2>
        </div>

        <div class="row g-3">
          <div class="col-md-6">
            <article class="taste-card taste-card-large card border bp-hairline rounded-4 overflow-hidden text-white bp-dark-surface">
              <img class="img-fluid" src="assets/images/food/sesame-tofu-bowl.jpg" alt="Crispy sesame tofu and fresh green grain bowl">
              <div class="position-absolute bottom-0 start-0 end-0 p-4">
                <span class="d-block small fw-medium bp-on-dark-secondary">Healthy bowls</span>
                <h3 class="bp-display h3 fw-medium text-white my-1">Fresh greens and grain bowls</h3>
                <a class="d-inline-flex align-items-center gap-2 small fw-medium text-white" href="#menu" data-category-shortcut="healthy">Browse healthy ${icon("arrowUpRight", { size: 16 })}</a>
              </div>
            </article>
          </div>

          <div class="col-md-6 d-grid gap-3">
            <article class="taste-card card border bp-hairline rounded-4 overflow-hidden text-white bp-dark-surface">
              <img class="img-fluid" src="assets/images/food/burger.jpg" alt="Double cheeseburger with fries">
              <div class="position-absolute bottom-0 start-0 end-0 p-4">
                <span class="d-block small fw-medium bp-on-dark-secondary">Burgers</span>
                <h3 class="bp-display h3 fw-medium text-white my-1">Smash patties and toasted buns</h3>
                <a class="d-inline-flex align-items-center gap-2 small fw-medium text-white" href="#menu" data-category-shortcut="burger">Browse burgers ${icon("arrowUpRight", { size: 16 })}</a>
              </div>
            </article>

            <article class="taste-card card border bp-hairline rounded-4 overflow-hidden text-white bp-dark-surface">
              <img class="img-fluid" src="assets/images/food/chocolate-cake.jpg" alt="Layered chocolate fudge cake">
              <div class="position-absolute bottom-0 start-0 end-0 p-4">
                <span class="d-block small fw-medium bp-on-dark-secondary">Desserts</span>
                <h3 class="bp-display h3 fw-medium text-white my-1">Cakes, cheesecakes, and shakes</h3>
                <a class="d-inline-flex align-items-center gap-2 small fw-medium text-white" href="#menu" data-category-shortcut="dessert">Browse desserts ${icon("arrowUpRight", { size: 16 })}</a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5 bp-page-bg" id="steps">
      <div class="container">
        <div class="mb-4">
          <span class="small fw-medium bp-muted d-block mb-1">How ordering works</span>
          <h2 class="bp-display h2 fw-medium mb-0">Three steps to your order</h2>
        </div>

        <div class="row g-4">
          <div class="col-md-4">
            <article class="card h-100 bp-surface border bp-hairline rounded-4 p-4 d-flex flex-column gap-3">
              <div class="d-flex align-items-center justify-content-between">
                <div class="d-grid bp-raised rounded-2" style="width: 40px; height: 40px; place-items: center;">${icon("search", { size: 18 })}</div>
                <span class="small fw-medium bp-muted tabular-nums">01</span>
              </div>
              <h3 class="fs-6 fw-medium mb-0">Choose dishes</h3>
              <p class="small bp-secondary mb-0">Search across kitchens or filter by vegetarian, price, and rating.</p>
            </article>
          </div>

          <div class="col-md-4">
            <article class="card h-100 bp-surface border bp-hairline rounded-4 p-4 d-flex flex-column gap-3">
              <div class="d-flex align-items-center justify-content-between">
                <div class="d-grid bp-raised rounded-2" style="width: 40px; height: 40px; place-items: center;">${icon("plus", { size: 18 })}</div>
                <span class="small fw-medium bp-muted tabular-nums">02</span>
              </div>
              <h3 class="fs-6 fw-medium mb-0">Build your cart</h3>
              <p class="small bp-secondary mb-0">Adjust quantities, save favourites, and apply a promo code.</p>
            </article>
          </div>

          <div class="col-md-4">
            <article class="card h-100 bp-surface border bp-hairline rounded-4 p-4 d-flex flex-column gap-3">
              <div class="d-flex align-items-center justify-content-between">
                <div class="d-grid bp-raised rounded-2" style="width: 40px; height: 40px; place-items: center;">${icon("check", { size: 18 })}</div>
                <span class="small fw-medium bp-muted tabular-nums">03</span>
              </div>
              <h3 class="fs-6 fw-medium mb-0">Pay on delivery</h3>
              <p class="small bp-secondary mb-0">Enter your delivery details once and pay in cash when your order arrives.</p>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="pb-5">
      <div class="container pb-3">
        <div class="card bp-raised border bp-hairline rounded-4 p-4 p-lg-5 d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-4">
          <div>
            <span class="small fw-medium bp-muted d-block mb-1">Ready to order</span>
            <h2 class="bp-display h1 fw-medium mb-2" style="max-width: 520px;">Your cart is ready for checkout</h2>
            <p class="bp-secondary mb-0" style="max-width: 460px;">Keep dishes in your cart, mark favourites, and reorder meals in one tap during your session.</p>
          </div>
          <a class="btn btn-primary d-inline-flex align-items-center gap-2 fw-medium px-4 py-2 text-nowrap align-self-start align-self-lg-center" href="#menu">Browse the menu ${icon("arrowRight", { size: 16 })}</a>
        </div>
      </div>
    </section>`;
}