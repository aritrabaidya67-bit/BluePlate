import { icon } from "../utils/icons.js";

export function CheckoutModal() {
  return `
    <div class="modal fade" id="checkoutModal" tabindex="-1" aria-labelledby="checkoutModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content checkout-modal">
          <div class="modal-header">
            <div>
              <span class="drawer-kicker">Delivery details</span>
              <h2 class="modal-title" id="checkoutModalLabel">Checkout</h2>
            </div>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <form id="checkout-form">
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label" for="customer-name">Full name</label>
                  <input class="form-control" id="customer-name" name="name" autocomplete="name" required maxlength="70" placeholder="Your name">
                </div>
                <div class="col-md-6">
                  <label class="form-label" for="customer-phone">Phone number</label>
                  <input class="form-control" id="customer-phone" name="phone" type="tel" autocomplete="tel" pattern="[0-9 +\\(\\)\\-]{8,16}" required placeholder="Your phone number">
                </div>
                <div class="col-12">
                  <label class="form-label" for="customer-address">Delivery address</label>
                  <textarea class="form-control" id="customer-address" name="address" rows="3" required maxlength="240" placeholder="House or flat, street, area, landmark"></textarea>
                </div>
                <div class="col-md-7">
                  <label class="form-label" for="customer-city">City</label>
                  <input class="form-control" id="customer-city" name="city" required maxlength="60" autocomplete="address-level2" placeholder="City">
                </div>
                <div class="col-md-5">
                  <label class="form-label" for="customer-pincode">PIN code</label>
                  <input class="form-control" id="customer-pincode" name="pincode" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="postal-code" required placeholder="6-digit PIN code">
                </div>
                <div class="col-12">
                  <label class="form-label" for="customer-note">Delivery instructions <span class="optional-label">Optional</span></label>
                  <input class="form-control" id="customer-note" name="note" maxlength="180" placeholder="Landmark, gate code, or delivery note">
                </div>
                <div class="col-12"><div class="checkout-order-summary" id="checkout-summary"></div></div>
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
            <div id="order-success" class="order-success d-none">
              <div class="success-check">${icon("check", { size: 22 })}</div>
              <span class="drawer-kicker">Order confirmed</span>
              <h3>Order placed</h3>
              <p id="success-order-message">Your order has been recorded</p>
              <button class="btn btn-primary px-4" type="button" data-bs-dismiss="modal">Back to BluePlate</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
}
