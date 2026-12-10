function RestaurantModal() {
  return `
    <div class="bp-modal-backdrop" id="restaurantModal" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="restaurantModalTitle" style="display: none;">
      <div class="bp-modal-dialog bp-modal-xl">
        <div class="bp-modal-content restaurant-detail-modal">
          <div class="bp-modal-header restaurant-modal-header">
            <div>
              <span class="drawer-kicker">Kitchen menu</span>
              <h2 class="bp-modal-title" id="restaurantModalTitle">Kitchen menu</h2>
            </div>
            <button type="button" class="btn-close" data-close-modal="restaurantModal" aria-label="Close"></button>
          </div>
          <div class="bp-modal-body" id="restaurant-detail-content"></div>
        </div>
      </div>
    </div>`;
}
