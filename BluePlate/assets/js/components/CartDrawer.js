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
        <div class="d-flex gap-3 position-relative py-3 border-bottom bp-hairline" data-cart-line="${escapeHTML(item.id)}">
          <img class="img-fluid rounded-2 bp-raised cart-line-img flex-shrink-0" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}">
          <div class="flex-grow-1 pe-4" style="min-width: 0;">
            <strong class="d-block fw-medium mb-1">${escapeHTML(item.name)}</strong>
            <small class="d-block small bp-muted">${escapeHTML(item.restaurant)}</small>
            <b class="d-block small fw-semibold mt-1 tabular-nums">${formatCurrency(item.price)}</b>
            <div class="btn-group btn-group-sm align-items-center gap-2 mt-2" role="group" aria-label="Change quantity">
              <button class="btn btn-outline-secondary bp-surface border bp-hairline rounded-1 p-0 d-grid" style="width: 28px; height: 28px; place-items: center;" type="button" data-quantity="-1" data-id="${escapeHTML(item.id)}" aria-label="Decrease quantity">${icon("minus", { size: 14 })}</button>
              <span class="px-1 small fw-medium tabular-nums">${item.quantity}</span>
              <button class="btn btn-outline-secondary bp-surface border bp-hairline rounded-1 p-0 d-grid" style="width: 28px; height: 28px; place-items: center;" type="button" data-quantity="1" data-id="${escapeHTML(item.id)}" aria-label="Increase quantity">${icon("plus", { size: 14 })}</button>
            </div>
          </div>
          <button class="btn btn-sm btn-link text-danger position-absolute top-0 end-0 mt-2 p-1" type="button" data-remove="${escapeHTML(item.id)}" aria-label="Remove item">${icon("x", { size: 16 })}</button>
        </div>`;
    }).join("");
  } else {
    itemsHtml = `
      <div class="text-center py-5 px-3">
        <div class="d-grid bp-raised rounded-3 bp-secondary mx-auto mb-3" style="width: 48px; height: 48px; place-items: center;">${icon("shoppingBag", { size: 22 })}</div>
        <h3 class="h5 fw-medium mb-2">Your cart is empty</h3>
        <p class="small bp-secondary mx-auto mb-3" style="max-width: 240px;">Add a dish from the menu to start your order</p>
        <button class="btn btn-primary px-4" type="button" data-close-cart>Browse dishes</button>
      </div>`;
  }

  let bodyHtml = "";
  if (state.cart.length > 0) {
    const progressText = remaining > 0 ? "Add " + formatCurrency(remaining) + " for free delivery" : "Free delivery unlocked";
    const couponBlock = state.coupon
      ? `<div class="small fw-medium mb-1 ${couponValidation && couponValidation.valid ? "text-success" : "text-danger"}">${couponValidation && couponValidation.valid ? escapeHTML(state.coupon) + " · " + escapeHTML(couponValidation.message) : escapeHTML((couponValidation && couponValidation.message) || "Coupon unavailable")}</div>
         <button class="btn btn-link btn-sm text-danger p-0 mb-2 text-decoration-none fw-medium" type="button" data-remove-coupon>Remove applied code</button>`
      : `<div class="small bp-muted mb-2">Try WELCOME10 (min ₹199) or BLUEPLATE15 (min ₹499)</div>`;

    bodyHtml = `
      <div class="flex-grow-1">
        <div class="d-flex justify-content-between align-items-center pt-3 pb-2 small bp-muted tabular-nums">
          <span>${pluralize(count, "item")} selected</span>
          <button class="btn btn-link btn-sm text-danger p-0 text-decoration-none fw-medium" type="button" data-clear-cart>Clear cart</button>
        </div>
        <div class="pb-3 border-bottom bp-hairline">
          <div class="d-flex justify-content-between align-items-center gap-2 mb-2 small bp-secondary tabular-nums">
            <span>${progressText}</span>
            <strong class="text-dark fw-medium">${progress}%</strong>
          </div>
          <div class="progress bp-raised" style="height: 6px;">
            <div id="delivery-progress-bar" class="progress-bar ${remaining === 0 ? "bg-success" : ""}" role="progressbar" data-progress="${progress}" style="width: ${progress}%;"></div>
          </div>
        </div>
        ${itemsHtml}
      </div>
      <div class="border-top bp-border-dashed pt-3 mt-2">
        <div class="d-flex gap-2 mb-2">
          <input class="form-control form-control-sm bp-page-bg text-uppercase" id="coupon-code" type="text" value="${escapeHTML(state.coupon)}" placeholder="Promo code" aria-label="Promo code">
          <button class="btn btn-sm btn-outline-secondary bp-raised text-dark fw-medium px-3" type="button" id="apply-coupon">Apply</button>
        </div>
        ${couponBlock}
        <div class="d-flex justify-content-between align-items-center my-2 small bp-secondary tabular-nums"><span>Subtotal</span><b class="text-dark fw-medium">${formatCurrency(totals.subtotal)}</b></div>
        <div class="d-flex justify-content-between align-items-center my-2 small bp-secondary tabular-nums"><span>Delivery</span><b class="text-dark fw-medium">${totals.delivery ? formatCurrency(totals.delivery) : "Free"}</b></div>
        ${totals.discount ? '<div class="d-flex justify-content-between align-items-center my-2 small text-success tabular-nums"><span>Discount</span><b class="fw-medium">−' + formatCurrency(totals.discount) + "</b></div>" : ""}
        <div class="d-flex justify-content-between align-items-center my-2 small bp-secondary tabular-nums"><span>Taxes (5% GST)</span><b class="text-dark fw-medium">${formatCurrency(totals.tax)}</b></div>
        <div class="d-flex justify-content-between align-items-center border-top bp-border-dashed pt-2 mt-2 mb-3 fw-semibold tabular-nums"><span>Total</span><b class="fs-5">${formatCurrency(totals.total)}</b></div>
        <button type="button" class="btn btn-primary w-100 d-flex align-items-center justify-content-between fw-medium py-2 px-3" data-open-checkout>Continue to checkout ${icon("arrowRight", { size: 16 })}</button>
        <small class="d-block text-center bp-muted mt-2">Review your dishes and apply a promo code before checkout</small>
      </div>`;
  } else {
    bodyHtml = `<div class="flex-grow-1">${itemsHtml}</div>`;
  }

  return `
    <div class="bp-drawer-backdrop" id="cartDrawerBackdrop" style="display: none;">
      <aside class="bp-drawer d-flex flex-column bp-surface border-start bp-hairline shadow" id="cartDrawer" role="dialog" aria-modal="true" aria-labelledby="cartDrawerLabel">
        <div class="d-flex align-items-start justify-content-between gap-3 p-4 pb-3 border-bottom bp-hairline">
          <div>
            <span class="d-block small fw-medium bp-muted mb-1">Order summary</span>
            <h2 class="bp-display h2 fw-medium mb-0" id="cartDrawerLabel">Your cart <span class="fs-6 bp-muted fw-normal tabular-nums" id="drawer-item-count">(${count})</span></h2>
          </div>
          <button type="button" class="btn-close" data-close-cart aria-label="Close"></button>
        </div>
        <div class="flex-grow-1 overflow-auto d-flex flex-column px-4 pb-4" id="cart-drawer-content">${bodyHtml}</div>
      </aside>
    </div>`;
}