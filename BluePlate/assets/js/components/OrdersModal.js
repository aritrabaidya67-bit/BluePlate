function OrdersModal() {
  return `
    <div class="bp-modal-backdrop" id="ordersModal" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="ordersModalLabel" style="display: none;">
      <div class="bp-modal-dialog bp-modal-lg">
        <div class="bp-modal-content checkout-modal">
          <div class="bp-modal-header">
            <div>
              <span class="drawer-kicker">Order history</span>
              <h2 class="bp-modal-title" id="ordersModalLabel">Past orders</h2>
            </div>
            <button type="button" class="btn-close" data-close-modal="ordersModal" aria-label="Close"></button>
          </div>
          <div class="bp-modal-body" id="orders-list"></div>
        </div>
      </div>
    </div>`;
}
