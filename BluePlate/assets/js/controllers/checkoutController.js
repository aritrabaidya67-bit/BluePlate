function fillCheckoutProfile() {
  const profile = getState().profile;
  const fieldMap = {
    name: "customer-name",
    phone: "customer-phone",
    address: "customer-address",
    city: "customer-city",
    pincode: "customer-pincode"
  };

  for (const key in fieldMap) {
    const field = document.getElementById(fieldMap[key]);
    if (field && !field.value) field.value = profile[key] || "";
  }
}

function renderCheckoutSummary() {
  const state = getState();
  const totals = getCartTotals();
  let count = 0;
  for (let i = 0; i < state.cart.length; i++) {
    count += state.cart[i].quantity;
  }

  const itemsHtml = state.cart.map(function (item) {
    return "<div><span>" + item.quantity + " × " + escapeHTML(item.name) + "</span><b>" + formatCurrency(item.price * item.quantity) + "</b></div>";
  }).join("");

  $("#checkout-summary").html(`
    <div class="checkout-summary-heading"><strong>Order summary</strong><span>${pluralize(count, "item")}</span></div>
    ${itemsHtml}
    <div><span>Subtotal</span><b>${formatCurrency(totals.subtotal)}</b></div>
    <div><span>Delivery</span><b>${totals.delivery ? formatCurrency(totals.delivery) : "Free"}</b></div>
    ${totals.discount ? '<div class="discount-row"><span>Discount</span><b>−' + formatCurrency(totals.discount) + '</b></div>' : ""}
    <div><span>Taxes (5% GST)</span><b>${formatCurrency(totals.tax)}</b></div>
    <div class="checkout-summary-total"><strong>Total payable</strong><strong>${formatCurrency(totals.total)}</strong></div>`);
}

function openCheckout() {
  if (getState().cart.length === 0) {
    showToast("Your cart is empty. Add a dish first.", "error");
    return;
  }
  $("#toast-area").empty();
  $("#checkout-error").hide();
  $("#checkout-form").show();
  $("#order-success").hide();
  fillCheckoutProfile();
  renderCheckoutSummary();
  openModal("checkoutModal");
}

function bindCheckoutEvents() {
  $(document).on("click", "[data-open-checkout]", openCheckout);

  $(document).on("submit", "#checkout-form", function (event) {
    event.preventDefault();
    const missingError = validateRequiredFields(["customer-name", "customer-phone", "customer-address", "customer-city", "customer-pincode"]);
    if (missingError) {
      $("#checkout-error").text(missingError).stop(true, true).slideDown(150);
      return;
    }

    const customer = {
      name: String($("#customer-name").val() || "").trim(),
      phone: String($("#customer-phone").val() || "").trim(),
      address: String($("#customer-address").val() || "").trim(),
      city: String($("#customer-city").val() || "").trim(),
      pincode: String($("#customer-pincode").val() || "").trim(),
      note: String($("#customer-note").val() || "").trim()
    };

    if (!validatePhone(customer.phone)) {
      $("#checkout-error").text("Please enter a valid 8–16 digit phone number.").stop(true, true).slideDown(150);
      return;
    }
    if (!validatePincode(customer.pincode)) {
      $("#checkout-error").text("Please enter a valid 6-digit PIN code.").stop(true, true).slideDown(150);
      return;
    }

    $("#checkout-error").hide();
    try {
      const order = saveOrder(customer);
      $("#checkout-form").stop(true, true).slideUp(180, function () {
        $("#success-order-message").text("Order " + order.id + " · " + formatCurrency(order.total) + " · " + pluralize(order.items.length, "dish", "dishes"));
        $("#order-success").stop(true, true).fadeIn(220);
      });
      syncUI();
    } catch (error) {
      showToast(error.message, "error");
    }
  });
}

