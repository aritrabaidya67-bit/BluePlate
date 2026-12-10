function OffersSection() {
  return `
    <section class="offer-section" id="offers">
      <div class="container">
        <div class="offer-panel">
          <div class="offer-text">
            <span class="offer-eyebrow">Kitchen offers</span>
            <h2>Save on your next order</h2>
            <p>Copy a promo code below and apply it in the cart before checkout</p>

            <div class="offer-voucher-list">
              <div class="offer-code-row">
                <div class="offer-code-meta">
                  <span class="offer-code">WELCOME10</span>
                  <small>10% off orders above ₹199 · max saving ₹100</small>
                </div>
                <button type="button" data-copy-coupon data-coupon-code="WELCOME10">${icon("copy", { size: 16 })} Copy code</button>
              </div>

              <div class="offer-code-row">
                <div class="offer-code-meta">
                  <span class="offer-code">BLUEPLATE15</span>
                  <small>15% off orders above ₹499 · max saving ₹150</small>
                </div>
                <button type="button" data-copy-coupon data-coupon-code="BLUEPLATE15">${icon("copy", { size: 16 })} Copy code</button>
              </div>
            </div>

            <div class="offer-footnote">Orders at or above ₹499 also receive free delivery</div>
          </div>

          <div class="offer-art">
            <img class="img-fluid" src="assets/images/food/pizza.jpg" alt="Freshly baked pizza topped with vegetables and herbs">
          </div>
        </div>
      </div>
    </section>`;
}

