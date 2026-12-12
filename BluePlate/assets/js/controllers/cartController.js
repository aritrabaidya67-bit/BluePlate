function updateCartBadge() {
  const cart = getState().cart;
  let count = 0;
  for (let i = 0; i < cart.length; i++) {
    count += cart[i].quantity;
  }
  const $badge = $("#nav-cart-count");
  $badge.text(count).toggleClass("has-items", count > 0);
  $badge.attr("aria-label", pluralize(count, "item") + " in cart");
}

function updateProfileLabel() {
  const profile = getState().profile;
  const firstName = profile.name ? profile.name.split(" ")[0] : "Profile";
  $("#profile-nav-label").text(firstName);
}

function updateFavoriteCount() {
  const count = getState().favorites.length;
  $("#favorite-count").text(count).toggleClass("has-items", count > 0);
  $(".favorite-nav-button").toggleClass("has-favorites", count > 0);
}

function refreshFavoriteButtons() {
  $("[data-favorite]").each(function () {
    const id = String($(this).attr("data-favorite"));
    const active = isDishFavorite(id);
    $(this).toggleClass("is-favorite", active).attr("aria-pressed", String(active));

    if ($(this).hasClass("favorite-button") || $(this).hasClass("restaurant-menu-favorite")) {
      $(this).attr("aria-label", (active ? "Remove from" : "Add to") + " favourites");
      $(this).html(icon("heart", { size: 16, filled: active }));
    } else if ($(this).hasClass("quick-view-save")) {
      const label = active ? "Saved to favourites" : "Save to favourites";
      $(this).html(icon("heart", { size: 16, filled: active }) + " <span>" + label + "</span>");
    }
  });
}

function updateFoodCardQuantities() {
  $("[data-add]").each(function () {
    const id = String($(this).attr("data-add"));
    const dish = findDishById(id);
    const dishName = $(this).attr("data-dish-name") || (dish ? dish.name : "dish");
    const quantity = getCartQuantityForDish(id);

    $(this).toggleClass("has-cart-quantity", quantity > 0);
    $(this).attr("aria-label", "Add " + dishName + " to cart");
    $(this).find("[data-add-label]").text(quantity > 0 ? "Add (" + quantity + ")" : "Add");
  });
}

function refreshCart() {
  const tempContainer = document.createElement("div");
  tempContainer.innerHTML = CartDrawer();
  const newBody = tempContainer.querySelector("#cart-drawer-content");
  const newCount = tempContainer.querySelector("#drawer-item-count");

  if (newBody) $("#cart-drawer-content").html(newBody.innerHTML);
  if (newCount) $("#drawer-item-count").text(newCount.textContent);

  const $progressBar = $("#delivery-progress-bar");
  if ($progressBar.length) {
    const targetProgress = Number($progressBar.attr("data-progress") || 0);
    $progressBar.css("width", "0%").stop(true).animate({ width: targetProgress + "%" }, 280);
  }

  updateCartBadge();
}

function bindCartEvents() {
  $(document).on("click", "[data-open-cart]", openCartDrawer);
  $(document).on("click", "[data-close-cart]", closeCartDrawer);
  $(document).on("click", "#cartDrawerBackdrop", function (event) {
    if (event.target === this) closeCartDrawer();
  });

  $(document).on("click", "[data-add]", function () {
    const dish = findDishById(String($(this).attr("data-add")));
    if (!dish) return;
    const $btn = $(this);
    try {
      addToCart(dish, 1);
      syncUI();
      showToast(dish.name + " added to cart");
      $btn.addClass("added");
      setTimeout(function () { $btn.removeClass("added"); }, 650);
    } catch (error) {
      showToast(error.message, "error");
    }
  });

  $(document).on("click", "[data-quantity]", function () {
    try {
      changeQuantity(String($(this).attr("data-id")), Number($(this).attr("data-quantity")));
      syncUI();
    } catch (error) {
      showToast(error.message, "error");
    }
  });

  $(document).on("click", "[data-remove]", function () {
    const id = String($(this).attr("data-remove"));
    $('[data-cart-line="' + id + '"]').stop(true, true).slideUp(180, function () {
      try {
        removeFromCart(id);
        syncUI();
        showToast("Item removed from cart");
      } catch (error) {
        showToast(error.message, "error");
      }
    });
  });

  $(document).on("click", "[data-clear-cart]", function () {
    if (!window.confirm("Remove every item from your cart?")) return;
    clearCart();
    syncUI();
    showToast("Cart cleared");
  });

  $(document).on("click", "[data-favorite]", function () {
    const id = String($(this).attr("data-favorite"));
    toggleFavorite(id);
    syncUI();
    showToast(isDishFavorite(id) ? "Saved to favourites" : "Removed from favourites");
  });

  $(document).on("click", "#apply-coupon", function () {
    const code = String($("#coupon-code").val() || "").trim().toUpperCase();
    const validation = validateCoupon(code);
    if (!validation.valid) {
      showToast(validation.message, "error");
      return;
    }
    try {
      setCoupon(code);
      syncUI();
      showToast(validation.message);
    } catch (error) {
      showToast(error.message, "error");
    }
  });

  $(document).on("click", "[data-remove-coupon]", function () {
    setCoupon("");
    syncUI();
    showToast("Coupon removed");
  });

  $(document).on("click", "[data-copy-coupon]", function () {
    const code = String($(this).attr("data-coupon-code") || "WELCOME10");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(function () {});
    } else {
      const tempInput = document.createElement("input");
      tempInput.value = code;
      document.body.appendChild(tempInput);
      tempInput.select();
      try {
        document.execCommand("copy");
      } catch (error) {}
      tempInput.remove();
    }
    if ($("#coupon-code").length) $("#coupon-code").val(code);
    showToast(code + " copied — apply in your cart");
  });
}

