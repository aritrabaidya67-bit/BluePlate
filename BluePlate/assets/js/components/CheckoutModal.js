function CheckoutModal() {
  return `
    <div class="bp-modal-backdrop" id="checkoutModal" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="checkoutModalLabel" style="display: none;">
      <div class="bp-modal-dialog bp-modal-lg">
        <div class="bp-modal-content checkout-modal">
          <div class="bp-modal-header">
            <div>
              <span class="drawer-kicker">Delivery details</span>
              <h2 class="bp-modal-title" id="checkoutModalLabel">Checkout</h2>
            </div>
            <button type="button" class="btn-close" data-close-modal="checkoutModal" aria-label="Close"></button>
          </div>
          <div class="bp-modal-body">
            <div class="auth-message" id="checkout-error" role="alert" style="display: none;"></div>
            <form id="checkout-form" novalidate>
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label" for="customer-name">Full name</label>
                  <input class="form-control" id="customer-name" name="name" maxlength="70" autocomplete="name" placeholder="Your name" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label" for="customer-phone">Phone number</label>
                  <input class="form-control" id="customer-phone" name="phone" type="tel" maxlength="16" autocomplete="tel" placeholder="Your phone number" required>
                </div>
                <div class="col-12">
                  <label class="form-label" for="customer-address">Delivery address</label>
                  <textarea class="form-control" id="customer-address" name="address" rows="3" maxlength="240" autocomplete="street-address" placeholder="House or flat, street, area, landmark" required></textarea>
                </div>
                <div class="col-md-7">
                  <label class="form-label" for="customer-city">City</label>
                  <input class="form-control" id="customer-city" name="city" maxlength="60" autocomplete="address-level2" placeholder="City" required>
                </div>
                <div class="col-md-5">
                  <label class="form-label" for="customer-pincode">PIN code</label>
                  <input class="form-control" id="customer-pincode" name="pincode" maxlength="6" autocomplete="postal-code" placeholder="6-digit PIN code" required>
                </div>
                <div class="col-12">
                  <label class="form-label" for="customer-note">Delivery instructions <span class="optional-label">Optional</span></label>
                  <input class="form-control" id="customer-note" name="note" maxlength="180" placeholder="Landmark, gate code, or delivery note">
                </div>
                <div class="col-12">
                  <div class="checkout-order-summary" id="checkout-summary"></div>
                </div>
                <div class="col-12">
                  <div class="payment-choice">
                    <div>
                      <span class="payment-symbol">₹</span>
                      <span><strong>Cash on delivery</strong><small>Pay when your order arrives</small></span>
                    </div>
                    <span class="payment-selected">${icon("check", { size: 15 })} Selected</span>
                  </div>
                </div>
                <div class="col-12">
                  <button class="checkout-button w-100" type="submit">Place order ${icon("arrowRight", { size: 16 })}</button>
                  <p class="checkout-terms">Verify your address and phone number before placing the order</p>
                </div>
              </div>
            </form>
            <div id="order-success" class="order-success" style="display: none;">
              <div class="success-check">${icon("check", { size: 22 })}</div>
              <span class="drawer-kicker">Order confirmed</span>
              <h3>Order placed</h3>
              <p id="success-order-message">Your order has been recorded</p>
              <button class="btn btn-primary px-4" type="button" data-close-modal="checkoutModal">Back to BluePlate</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}
