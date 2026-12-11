function OrdersModal() {
  return `
    <div class="bp-modal-backdrop" id="ordersModal" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="ordersModalLabel" style="display: none;">
      <div class="bp-modal-dialog bp-modal-lg">
        <div class="card bp-surface border bp-hairline rounded-4 shadow overflow-hidden">
          <div class="d-flex align-items-start justify-content-between gap-3 p-4 pb-3 border-bottom bp-hairline">
            <div>
              <span class="d-block small fw-medium bp-muted mb-1">Order history</span>
              <h2 class="bp-display h2 fw-medium mb-0" id="ordersModalLabel">Past orders</h2>
            </div>
            <button type="button" class="btn-close" data-close-modal="ordersModal" aria-label="Close"></button>
          </div>
          <div class="p-4" id="orders-list"></div>
        </div>
      </div>
    </div>`;
}