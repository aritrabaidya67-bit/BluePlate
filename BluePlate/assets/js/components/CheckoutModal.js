function CheckoutModal() {
  return `
    <div class="bp-modal-backdrop" id="checkoutModal" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="checkoutModalLabel" style="display: none;">
      <div class="bp-modal-dialog bp-modal-lg">
        <div class="card bp-surface border bp-hairline rounded-4 shadow overflow-hidden">
          <div class="d-flex align-items-start justify-content-between gap-3 p-4 pb-3 border-bottom bp-hairline">
            <div>
              <span class="d-block small fw-medium bp-muted mb-1">Delivery details</span>
              <h2 class="bp-display h2 fw-medium mb-0" id="checkoutModalLabel">Checkout</h2>
            </div>
            <button type="button" class="btn-close" data-close-modal="checkoutModal" aria-label="Close"></button>
          </div>
          <div class="p-4">
            <div class="alert alert-danger py-2 px-3 small mb-3" id="checkout-error" role="alert" style="display: none;"></div>
            <form id="checkout-form" novalidate>
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label small fw-medium mb-1" for="customer-name">Full name</label>
                  <input class="form-control bp-surface" id="customer-name" name="name" maxlength="70" autocomplete="name" placeholder="Your name" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label small fw-medium mb-1" for="customer-phone">Phone number</label>
                  <input class="form-control bp-surface" id="customer-phone" name="phone" type="tel" maxlength="16" autocomplete="tel" placeholder="Your phone number" required>
                </div>
                <div class="col-12">
                  <label class="form-label small fw-medium mb-1" for="customer-address">Delivery address</label>
                  <textarea class="form-control bp-surface" id="customer-address" name="address" rows="3" maxlength="240" autocomplete="street-address" placeholder="House or flat, street, area, landmark" required></textarea>
                </div>
                <div class="col-md-7">
                  <label class="form-label small fw-medium mb-1" for="customer-city">City</label>
                  <input class="form-control bp-surface" id="customer-city" name="city" maxlength="60" autocomplete="address-level2" placeholder="City" required>
                </div>
                <div class="col-md-5">
                  <label class="form-label small fw-medium mb-1" for="customer-pincode">PIN code</label>
                  <input class="form-control bp-surface" id="customer-pincode" name="pincode" maxlength="6" autocomplete="postal-code" placeholder="6-digit PIN code" required>
                </div>
                <div class="col-12">
                  <label class="form-label small fw-medium mb-1" for="customer-note">Delivery instructions <span class="bp-muted fw-normal ms-1">Optional</span></label>
                  <input class="form-control bp-surface" id="customer-note" name="note" maxlength="180" placeholder="Landmark, gate code, or delivery note">
                </div>
                <div class="col-12">
                  <div class="p-3 border bp-hairline rounded-3 bp-page-bg" id="checkout-summary"></div>
                </div>
                <div class="col-12">
                  <div class="d-flex align-items-center justify-content-between border bp-hairline rounded-3 p-3 bp-page-bg">
                    <div class="d-flex align-items-center gap-3">
                      <span class="d-grid bp-raised rounded-2 fw-semibold" style="width: 36px; height: 36px; place-items: center;">₹</span>
                      <div><strong class="d-block small fw-medium">Cash on delivery</strong><small class="d-block small bp-muted">Pay when your order arrives</small></div>
                    </div>
                    <span class="d-inline-flex align-items-center gap-1 small fw-medium text-success">${icon("check", { size: 15 })} Selected</span>
                  </div>
                </div>
                <div class="col-12">
                  <button class="btn btn-primary w-100 d-flex align-items-center justify-content-between fw-medium py-2 px-3" type="submit">Place order ${icon("arrowRight", { size: 16 })}</button>
                  <p class="text-center small bp-muted mt-2 mb-0">Verify your address and phone number before placing the order</p>
                </div>
              </div>
            </form>
            <div id="order-success" class="text-center py-4 px-3" style="display: none;">
              <div class="d-grid bg-success-subtle text-success rounded-3 mx-auto mb-3" style="width: 48px; height: 48px; place-items: center;">${icon("check", { size: 22 })}</div>
              <span class="d-block small fw-medium bp-muted mb-1">Order confirmed</span>
              <h3 class="bp-display h2 fw-medium my-2">Order placed</h3>
              <p id="success-order-message" class="small bp-secondary mx-auto mb-3 tabular-nums" style="max-width: 400px;">Your order has been recorded</p>
              <button class="btn btn-primary px-4" type="button" data-close-modal="checkoutModal">Back to BluePlate</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}