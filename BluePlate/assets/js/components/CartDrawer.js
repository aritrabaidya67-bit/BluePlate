import { escapeHTML, formatCurrency, pluralize } from "../utils/helpers.js";
import { getState, getCartTotals, validateCoupon } from "../state/store.js";
import { icon } from "../utils/icons.js";

export function CartDrawer() {
  const state = getState();
  const totals = getCartTotals();
  const couponValidation = state.coupon ? validateCoupon(state.coupon) : null;
  const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const remaining = Math.max(0, 499 - totals.subtotal);
  const progress = Math.min(100, (totals.subtotal / 499) * 100);
  const scale = (progress / 100).toFixed(4);

  const items = state.cart.length ? state.cart.map(item => `
    <div class="cart-line">
      <img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}">
      <div class="cart-line-detail">
        <strong>${escapeHTML(item.name)}</strong>
        <small>${escapeHTML(item.restaurant)}</small>
        <b>${formatCurrency(item.price)}</b>
        <div class="quantity-control">
          <button type="button" data-quantity="-1" data-id="${escapeHTML(item.id)}" aria-label="Decrease quantity">${icon("minus", { size: 14 })}</button>
          <span>${item.quantity}</span>
          <button type="button" data-quantity="1" data-id="${escapeHTML(item.id)}" aria-label="Increase quantity">${icon("plus", { size: 14 })}</button>
        </div>
      </div>
      <button class="remove-item" type="button" data-remove="${escapeHTML(item.id)}" aria-label="Remove item">${icon("x", { size: 16 })}</button>
    </div>`).join("") : `
    <div class="cart-empty">
      <div class="empty-bag">${icon("shoppingBag", { size: 22 })}</div>
      <h3>Your cart is empty</h3>
      <p>Add a dish from the menu to start your order</p>
      <button class="btn btn-primary px-4" type="button" data-bs-dismiss="offcanvas">Browse dishes</button>
    </div>`;

  return `
    <div class="offcanvas offcanvas-end cart-drawer" tabindex="-1" id="cartDrawer" aria-labelledby="cartDrawerLabel">
      <div class="offcanvas-header">
        <div>
          <span class="drawer-kicker">Order summary</span>
          <h2 class="offcanvas-title" id="cartDrawerLabel">Your cart <span id="drawer-item-count">(${count})</span></h2>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div class="offcanvas-body" id="cart-drawer-content">
        <div class="cart-items">
          ${state.cart.length ? `
            <div class="cart-tools">
              <span>${pluralize(count, "item")} selected</span>
              <button type="button" data-clear-cart>Clear cart</button>
            </div>
            <div class="delivery-progress">
              <div>
                <span>${remaining ? `Add ${formatCurrency(remaining)} for free delivery` : "Free delivery unlocked"}</span>
                <strong>${Math.round(progress)}%</strong>
              </div>
              <div class="progress-track"><i class="${remaining === 0 ? "is-complete" : ""}" style="transform: scaleX(${scale})"></i></div>
            </div>` : ""}
          ${items}
        </div>
        ${state.cart.length ? `
          <div class="cart-summary">
            <div class="coupon-row">
              <input id="coupon-code" type="text" value="${escapeHTML(state.coupon)}" placeholder="Promo code" aria-label="Promo code">
              <button type="button" id="apply-coupon">Apply</button>
            </div>
            ${state.coupon ? `
              <div class="coupon-feedback ${couponValidation?.valid ? "is-valid" : "is-invalid"}">${couponValidation?.valid ? `${state.coupon} · ${couponValidation.message}` : couponValidation?.message || "Coupon unavailable"}</div>
              <button class="remove-coupon" type="button" data-remove-coupon>Remove applied code</button>
            ` : `<div class="coupon-hint">Try WELCOME10 (min ₹199) or BLUEPLATE15 (min ₹499)</div>`}
            <div class="summary-row"><span>Subtotal</span><b>${formatCurrency(totals.subtotal)}</b></div>
            <div class="summary-row"><span>Delivery</span><b>${totals.delivery ? formatCurrency(totals.delivery) : "Free"}</b></div>
            ${totals.discount ? `<div class="summary-row discount-row"><span>Discount</span><b>−${formatCurrency(totals.discount)}</b></div>` : ""}
            <div class="summary-row"><span>Taxes (5% GST)</span><b>${formatCurrency(totals.tax)}</b></div>
            <div class="summary-total"><span>Total</span><b>${formatCurrency(totals.total)}</b></div>
            <button type="button" class="checkout-button" data-open-checkout>Continue to checkout ${icon("arrowRight", { size: 16 })}</button>
            <small class="cart-assurance">Cart saved on this browser for your account</small>
          </div>` : ""}
      </div>
    </div>`;
}
