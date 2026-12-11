function openQuickView(id) {
  const dish = findDishById(String(id));
  if (!dish) return;

  quickViewQuantity = 1;
  const favorite = isDishFavorite(dish.id);

  $("#quick-view-content").html(`
    <div class="row g-0">
      <div class="col-md-6 quick-view-image overflow-hidden bp-raised">
        <img class="img-fluid bp-cover" src="${escapeHTML(dish.image)}" alt="${escapeHTML(dish.name)}">
      </div>
      <div class="col-md-6 position-relative p-4 pt-5 d-flex flex-column align-items-start">
        <button type="button" class="btn-close position-absolute top-0 end-0 m-3" data-close-modal="quickViewModal" aria-label="Close"></button>
        <span class="small fw-medium bp-muted mb-1">${escapeHTML(dish.restaurant)}</span>
        <h2 class="bp-display h2 fw-medium mb-2" id="quickViewTitle">${escapeHTML(dish.name)}</h2>
        <div class="d-inline-flex align-items-center gap-1 small fw-medium bp-rating mb-3 tabular-nums">${icon("star", { size: 14, filled: true })} ${dish.rating.toFixed(1)} <span class="bp-muted">·</span> ${escapeHTML(dish.prep || "Prepared to order")}</div>
        <p class="small bp-secondary mb-3">${escapeHTML(dish.description)}</p>
        <div class="d-flex flex-wrap gap-2 mb-auto">
          <span class="badge bp-page-bg text-secondary border bp-hairline fw-medium">${dish.vegetarian ? "Vegetarian" : "Non-vegetarian"}</span>
          <span class="badge bp-page-bg text-secondary border bp-hairline fw-medium">${escapeHTML(dish.spicy || "Mild")} spice</span>
          <span class="badge bp-page-bg text-secondary border bp-hairline fw-medium">${escapeHTML(dish.prep || "Fresh")}</span>
        </div>
        <div class="w-100 d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4 mb-3">
          <strong class="fs-4 fw-semibold tabular-nums">${formatCurrency(dish.price)}</strong>
          <div class="d-flex align-items-center gap-2">
            <div class="btn-group btn-group-sm align-items-center gap-2" role="group" aria-label="Select quantity">
              <button class="btn btn-outline-secondary bp-surface border bp-hairline rounded-1 p-0 d-grid" style="width: 28px; height: 28px; place-items: center;" type="button" data-quick-quantity="-1" aria-label="Decrease quantity">${icon("minus", { size: 14 })}</button>
              <span class="px-1 small fw-medium tabular-nums" id="quick-view-quantity">1</span>
              <button class="btn btn-outline-secondary bp-surface border bp-hairline rounded-1 p-0 d-grid" style="width: 28px; height: 28px; place-items: center;" type="button" data-quick-quantity="1" aria-label="Increase quantity">${icon("plus", { size: 14 })}</button>
            </div>
            <button type="button" class="btn btn-sm btn-outline-primary add-button d-inline-flex align-items-center gap-1 fw-medium text-nowrap" data-quick-view-add="${escapeHTML(dish.id)}">${icon("plus", { size: 14 })} <span>Add</span></button>
          </div>
        </div>
        <button class="btn btn-link btn-sm p-0 text-decoration-none text-secondary fw-medium d-inline-flex align-items-center gap-2 quick-view-save ${favorite ? "is-favorite" : ""}" type="button" data-favorite="${escapeHTML(dish.id)}" aria-pressed="${favorite}">
          ${icon("heart", { size: 16, filled: favorite })} <span>${favorite ? "Saved to favourites" : "Save to favourites"}</span>
        </button>
      </div>
    </div>`);

  openModal("quickViewModal");
}

function bindQuickViewAndModalEvents() {
  $(document).on("click", "[data-close-modal]", function () {
    closeModal(String($(this).attr("data-close-modal")));
  });

  $(document).on("click", ".bp-modal-backdrop", function (event) {
    if (event.target === this) closeModal(this.id);
  });

  $(document).on("keydown", function (event) {
    if (event.key === "Escape") closeAllOverlays();
  });

  $(document).on("click", "[data-quick-view]", function () {
    openQuickView($(this).attr("data-quick-view"));
  });

  $(document).on("click", "[data-quick-quantity]", function () {
    quickViewQuantity = Math.max(1, Math.min(20, quickViewQuantity + Number($(this).attr("data-quick-quantity"))));
    $("#quick-view-quantity").text(quickViewQuantity);
  });

  $(document).on("click", "[data-quick-view-add]", function () {
    const dish = findDishById(String($(this).attr("data-quick-view-add")));
    if (!dish) return;
    try {
      addToCart(dish, quickViewQuantity);
      syncUI();
      closeModal("quickViewModal");
      showToast(dish.name + " added to cart");
    } catch (error) {
      showToast(error.message, "error");
    }
  });
}