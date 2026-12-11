function OffersSection() {
  return `
    <section class="pb-5" id="offers">
      <div class="container pb-3">
        <div class="bp-dark-surface border bp-hairline-dark rounded-4 p-4 p-lg-5">
          <div class="row align-items-center g-4">
            <div class="col-lg-7">
              <span class="small fw-medium bp-accent-dark d-inline-block mb-2">Kitchen offers</span>
              <h2 class="bp-display h1 fw-medium text-white mb-2">Save on your next order</h2>
              <p class="bp-on-dark-secondary mb-4" style="max-width: 440px;">Copy a promo code below and apply it in the cart before checkout</p>

              <div class="d-grid gap-3" style="max-width: 460px;">
                <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 p-3 rounded-3 bp-dark-card border bp-hairline-dark bp-border-dashed">
                  <div>
                    <span class="d-inline-block small fw-semibold text-white tabular-nums">WELCOME10</span>
                    <small class="d-block small bp-on-dark-muted tabular-nums">10% off orders above ₹199 · max saving ₹100</small>
                  </div>
                  <button class="btn btn-sm btn-dark border bp-hairline-dark d-inline-flex align-items-center gap-2 text-nowrap" type="button" data-copy-coupon data-coupon-code="WELCOME10">${icon("copy", { size: 16 })} Copy code</button>
                </div>

                <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 p-3 rounded-3 bp-dark-card border bp-hairline-dark bp-border-dashed">
                  <div>
                    <span class="d-inline-block small fw-semibold text-white tabular-nums">BLUEPLATE15</span>
                    <small class="d-block small bp-on-dark-muted tabular-nums">15% off orders above ₹499 · max saving ₹150</small>
                  </div>
                  <button class="btn btn-sm btn-dark border bp-hairline-dark d-inline-flex align-items-center gap-2 text-nowrap" type="button" data-copy-coupon data-coupon-code="BLUEPLATE15">${icon("copy", { size: 16 })} Copy code</button>
                </div>
              </div>

              <div class="mt-3 small bp-on-dark-muted tabular-nums">Orders at or above ₹499 also receive free delivery</div>
            </div>

            <div class="col-lg-5">
              <div class="offer-art overflow-hidden rounded-3 border bp-hairline-dark bp-dark-card">
                <img class="img-fluid bp-cover" src="assets/images/food/pizza.jpg" alt="Freshly baked pizza topped with vegetables and herbs">
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`;
}