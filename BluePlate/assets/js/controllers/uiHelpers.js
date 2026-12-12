function findDishById(id) {
  for (let i = 0; i < dishes.length; i++) {
    if (dishes[i].id === id) {
      return dishes[i];
    }
  }
  return null;
}

function findRestaurantById(id) {
  for (let i = 0; i < restaurants.length; i++) {
    if (restaurants[i].id === id) {
      return restaurants[i];
    }
  }
  return null;
}

function getCartQuantityForDish(id) {
  const cart = getState().cart;
  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      return cart[i].quantity;
    }
  }
  return 0;
}

function validateRequiredFields(fieldIds) {
  let firstError = "";
  for (let i = 0; i < fieldIds.length; i++) {
    const field = document.getElementById(fieldIds[i]);
    if (!field) continue;
    if (field.hasAttribute("required") && field.value.trim() === "") {
      field.setAttribute("data-error", "This field is required.");
      field.classList.add("is-invalid");
      if (!firstError) firstError = "Please fill in all required fields.";
    } else {
      field.removeAttribute("data-error");
      field.classList.remove("is-invalid");
    }
  }
  return firstError;
}

function clearFieldValidation(container) {
  const root = container || document;
  const invalidFields = root.querySelectorAll(".is-invalid");
  for (let i = 0; i < invalidFields.length; i++) {
    invalidFields[i].classList.remove("is-invalid");
    invalidFields[i].removeAttribute("data-error");
  }
}

function resetCheckoutModalState() {
  const $form = $("#checkout-form");
  if ($form.length) {
    $form[0].reset();
    clearFieldValidation($form[0]);
    $form.show();
  }
  $("#checkout-error").hide().text("");
  $("#order-success").hide();
}

function closeAllOverlays() {
  $(".bp-modal-backdrop").stop(true, true).fadeOut(160, function () {
    if (this.id === "checkoutModal") {
      resetCheckoutModalState();
    }
  });
  $("#cartDrawerBackdrop").stop(true, true).fadeOut(160);
  $("body").css("overflow", "");
}

function openModal(modalId) {
  $(".bp-modal-backdrop").not("#" + modalId).stop(true, true).fadeOut(150);
  $("#cartDrawerBackdrop").stop(true, true).fadeOut(150);
  $("body").css("overflow", "hidden");
  $("#" + modalId).stop(true, true).fadeIn(200);
}

function closeModal(modalId) {
  $("#" + modalId).stop(true, true).fadeOut(180, function () {
    $("body").css("overflow", "");
    if (modalId === "checkoutModal") {
      resetCheckoutModalState();
    }
  });
}

function openCartDrawer() {
  $(".bp-modal-backdrop").stop(true, true).fadeOut(150);
  refreshCart();
  $("body").css("overflow", "hidden");
  $("#cartDrawerBackdrop").stop(true, true).fadeIn(200);
}

function closeCartDrawer() {
  $("#cartDrawerBackdrop").stop(true, true).fadeOut(180, function () {
    $("body").css("overflow", "");
  });
}

function showToast(message, type) {
  const toastType = type || "success";
  const id = createId("toast");
  const mark = toastType === "error" ? icon("alert", { size: 14 }) : icon("check", { size: 14 });
  const $toast = $(
    '<div class="blueplate-toast ' + toastType + '" id="' + id + '" role="status" style="display: none;">' +
      '<span class="toast-mark">' + mark + '</span>' +
      '<span>' + escapeHTML(message) + '</span>' +
      '<button type="button" aria-label="Close">' + icon("x", { size: 14 }) + '</button>' +
    '</div>'
  );

  $("#toast-area").append($toast);
  $toast.fadeIn(200).delay(2600).fadeOut(300, function () {
    $(this).remove();
  });

  $toast.find("button").on("click", function () {
    $toast.stop(true, true).fadeOut(150, function () {
      $(this).remove();
    });
  });
}

function scrollToSection(selector) {
  const $target = $(selector);
  if ($target.length) {
    $("html, body").stop().animate({ scrollTop: Math.max(0, $target.offset().top - 72) }, 400);
  }
}

function closeMobileNavIfOpen() {
  const navEl = document.getElementById("mainNav");
  if (navEl && navEl.classList.contains("show")) {
    bootstrap.Collapse.getOrCreateInstance(navEl).hide();
  }
}

