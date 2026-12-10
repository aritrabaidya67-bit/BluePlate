function openQuickView(id) {
  const dish = findDishById(String(id));
  if (!dish) return;

  quickViewQuantity = 1;
  const favorite = isDishFavorite(dish.id);

  $("#quick-view-content").html(`
    <div class="quick-view-layout">
      <div class="quick-view-image"><img class="img-fluid" src="${escapeHTML(dish.image)}" alt="${escapeHTML(dish.name)}"></div>
      <div class="quick-view-copy">
        <button type="button" class="btn-close quick-view-close" data-close-modal="quickViewModal" aria-label="Close"></button>
        <span class="section-kicker">${escapeHTML(dish.restaurant)}</span>
        <h2 id="quickViewTitle">${escapeHTML(dish.name)}</h2>
        <div class="quick-view-rating">${icon("star", { size: 14, filled: true })} ${dish.rating.toFixed(1)} <span>·</span> ${escapeHTML(dish.prep || "Prepared to order")}</div>
        <p>${escapeHTML(dish.description)}</p>
        <div class="quick-view-facts">
          <span>${dish.vegetarian ? "Vegetarian" : "Non-vegetarian"}</span>
          <span>${escapeHTML(dish.spicy || "Mild")} spice</span>
          <span>${escapeHTML(dish.prep || "Fresh")}</span>
        </div>
        <div class="quick-view-bottom">
          <strong>${formatCurrency(dish.price)}</strong>
          <div class="quick-view-order-controls">
            <div class="btn-group quantity-control" role="group" aria-label="Select quantity">
              <button type="button" data-quick-quantity="-1" aria-label="Decrease quantity">${icon("minus", { size: 14 })}</button>
              <span id="quick-view-quantity">1</span>
              <button type="button" data-quick-quantity="1" aria-label="Increase quantity">${icon("plus", { size: 14 })}</button>
            </div>
            <button type="button" class="add-button" data-quick-view-add="${escapeHTML(dish.id)}">${icon("plus", { size: 14 })} <span>Add</span></button>
          </div>
        </div>
        <button class="quick-view-save ${favorite ? "is-favorite" : ""}" type="button" data-favorite="${escapeHTML(dish.id)}" aria-pressed="${favorite}">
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

