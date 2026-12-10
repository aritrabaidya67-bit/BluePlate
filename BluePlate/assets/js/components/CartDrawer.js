function CartDrawer() {
  const state = getState();
  const totals = getCartTotals();
  const couponValidation = state.coupon ? validateCoupon(state.coupon) : null;

  let count = 0;
  for (let i = 0; i < state.cart.length; i++) {
    count += state.cart[i].quantity;
  }

  const remaining = Math.max(0, 499 - totals.subtotal);
  const progress = Math.min(100, Math.round((totals.subtotal / 499) * 100));

  let itemsHtml = "";
  if (state.cart.length > 0) {
    itemsHtml = state.cart.map(function (item) {
      return `
        <div class="cart-line" data-cart-line="${escapeHTML(item.id)}">
          <img class="img-fluid" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}">
          <div class="cart-line-detail">
            <strong>${escapeHTML(item.name)}</strong>
            <small>${escapeHTML(item.restaurant)}</small>
            <b>${formatCurrency(item.price)}</b>
            <div class="btn-group quantity-control" role="group" aria-label="Change quantity">
              <button type="button" data-quantity="-1" data-id="${escapeHTML(item.id)}" aria-label="Decrease quantity">${icon("minus", { size: 14 })}</button>
              <span>${item.quantity}</span>
              <button type="button" data-quantity="1" data-id="${escapeHTML(item.id)}" aria-label="Increase quantity">${icon("plus", { size: 14 })}</button>
            </div>
          </div>
          <button class="remove-item" type="button" data-remove="${escapeHTML(item.id)}" aria-label="Remove item">${icon("x", { size: 16 })}</button>
        </div>`;
    }).join("");
  } else {
    itemsHtml = `
      <div class="cart-empty">
        <div class="empty-bag">${icon("shoppingBag", { size: 22 })}</div>
        <h3>Your cart is empty</h3>
        <p>Add a dish from the menu to start your order</p>
        <button class="btn btn-primary px-4" type="button" data-close-cart>Browse dishes</button>
      </div>`;
  }

  let bodyHtml = "";
  if (state.cart.length > 0) {
    const progressText = remaining > 0 ? "Add " + formatCurrency(remaining) + " for free delivery" : "Free delivery unlocked";
    const couponBlock = state.coupon
      ? `<div class="coupon-feedback ${couponValidation && couponValidation.valid ? "is-valid" : "is-invalid"}">${couponValidation && couponValidation.valid ? escapeHTML(state.coupon) + " · " + escapeHTML(couponValidation.message) : escapeHTML((couponValidation && couponValidation.message) || "Coupon unavailable")}</div>
         <button class="remove-coupon" type="button" data-remove-coupon>Remove applied code</button>`
      : `<div class="coupon-hint">Try WELCOME10 (min ₹199) or BLUEPLATE15 (min ₹499)</div>`;

    bodyHtml = `
      <div class="cart-items">
        <div class="cart-tools">
          <span>${pluralize(count, "item")} selected</span>
          <button type="button" data-clear-cart>Clear cart</button>
        </div>
        <div class="delivery-progress">
          <div>
            <span>${progressText}</span>
            <strong>${progress}%</strong>
          </div>
          <div class="progress-track">
            <i id="delivery-progress-bar" class="${remaining === 0 ? "is-complete" : ""}" data-progress="${progress}" style="width: ${progress}%;"></i>
          </div>
        </div>
        ${itemsHtml}
      </div>
      <div class="cart-summary">
        <div class="coupon-row">
          <input class="form-control" id="coupon-code" type="text" value="${escapeHTML(state.coupon)}" placeholder="Promo code" aria-label="Promo code">
          <button type="button" id="apply-coupon">Apply</button>
        </div>
        ${couponBlock}
        <div class="summary-row"><span>Subtotal</span><b>${formatCurrency(totals.subtotal)}</b></div>
        <div class="summary-row"><span>Delivery</span><b>${totals.delivery ? formatCurrency(totals.delivery) : "Free"}</b></div>
        ${totals.discount ? '<div class="summary-row discount-row"><span>Discount</span><b>−' + formatCurrency(totals.discount) + '</b></div>' : ""}
        <div class="summary-row"><span>Taxes (5% GST)</span><b>${formatCurrency(totals.tax)}</b></div>
        <div class="summary-total"><span>Total</span><b>${formatCurrency(totals.total)}</b></div>
        <button type="button" class="checkout-button" data-open-checkout>Continue to checkout ${icon("arrowRight", { size: 16 })}</button>
        <small class="cart-assurance">Review your dishes and apply a promo code before checkout</small>
      </div>`;
  } else {
    bodyHtml = `<div class="cart-items">${itemsHtml}</div>`;
  }

  return `
    <div class="bp-drawer-backdrop" id="cartDrawerBackdrop" style="display: none;">
      <aside class="bp-drawer cart-drawer" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="cartDrawerLabel">
        <div class="bp-drawer-header">
          <div>
            <span class="drawer-kicker">Order summary</span>
            <h2 class="bp-drawer-title" id="cartDrawerLabel">Your cart <span id="drawer-item-count">(${count})</span></h2>
          </div>
          <button type="button" class="btn-close" data-close-cart aria-label="Close"></button>
        </div>
        <div class="bp-drawer-body" id="cart-drawer-content">${bodyHtml}</div>
      </aside>
    </div>`;
}
