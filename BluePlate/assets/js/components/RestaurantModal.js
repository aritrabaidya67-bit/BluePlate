function RestaurantModal() {
  return `
    <div class="bp-modal-backdrop" id="restaurantModal" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="restaurantModalTitle" style="display: none;">
      <div class="bp-modal-dialog bp-modal-xl">
        <div class="card bp-surface border bp-hairline rounded-4 shadow overflow-hidden">
          <div class="d-flex align-items-start justify-content-between gap-3 p-4 pb-3 bp-surface border-bottom bp-hairline sticky-top">
            <div>
              <span class="d-block small fw-medium bp-muted mb-1">Kitchen menu</span>
              <h2 class="bp-display h2 fw-medium mb-0" id="restaurantModalTitle">Kitchen menu</h2>
            </div>
            <button type="button" class="btn-close" data-close-modal="restaurantModal" aria-label="Close"></button>
          </div>
          <div class="p-4 bp-modal-body-scroll" id="restaurant-detail-content"></div>
        </div>
      </div>
    </div>`;
}