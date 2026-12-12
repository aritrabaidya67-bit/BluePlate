function renderOrders() {
  const orders = getState().orders;

  if (orders.length === 0) {
    $("#orders-list").html(`
      <div class="text-center py-4 px-3">
        <div class="d-inline-grid bp-raised rounded-2 mx-auto mb-3 bp-secondary" style="width: 40px; height: 40px; place-items: center;">${icon("shoppingBag", { size: 18 })}</div>
        <h3 class="h5 fw-medium mb-2">No past orders</h3>
        <p class="small bp-secondary mb-3">Completed orders will appear here for quick reordering</p>
        <button class="btn btn-primary px-4" type="button" data-close-modal="ordersModal">Browse dishes</button>
      </div>`);
    return;
  }

  const html = orders.map(function (order) {
    const summaryItems = order.items.map(function (item) {
      return '<span class="badge bp-raised text-secondary fw-normal tabular-nums">' + item.quantity + " × " + escapeHTML(item.name) + "</span>";
    }).join("");

    const detailLines = order.items.map(function (item) {
      return '<div class="d-flex justify-content-between gap-2 py-1 small bp-secondary tabular-nums"><span>' + item.quantity + " × " + escapeHTML(item.name) + '</span><b class="text-dark fw-medium">' + formatCurrency(item.price * item.quantity) + "</b></div>";
    }).join("");

    return `
      <article class="bp-order-card py-3 border-bottom bp-hairline">
        <div class="d-flex justify-content-between align-items-center gap-3">
          <div>
            <small class="small bp-muted fw-medium tabular-nums">Order ${escapeHTML(order.id)}</small>
            <h3 class="fs-6 fw-medium mt-1 mb-0 tabular-nums">${escapeHTML(formatOrderDate(order.createdAt))}</h3>
          </div>
          <span class="badge bg-success-subtle text-success fw-medium">${escapeHTML(order.status || "Placed")}</span>
        </div>
        <div class="d-flex flex-wrap gap-2 my-2">${summaryItems}</div>
        <div class="d-flex justify-content-between align-items-center gap-3 small bp-muted tabular-nums"><span>${escapeHTML(order.customer.city)} · ${escapeHTML(order.customer.pincode)}</span><strong class="fs-6 text-dark">${formatCurrency(order.total)}</strong></div>
        <div class="mt-2 p-3 border bp-border-dashed rounded-2 bp-page-bg small bp-secondary text-break" id="order-details-${escapeHTML(order.id)}" style="display: none;">
          <div>${detailLines}</div>
          <p class="mt-2 mb-1">Delivering to: ${escapeHTML(order.customer.address)}, ${escapeHTML(order.customer.city)} ${escapeHTML(order.customer.pincode)}</p>
          ${order.customer.note ? '<p class="mb-1">Note: ' + escapeHTML(order.customer.note) + "</p>" : ""}
          <p class="mb-0">Payment: Cash on delivery</p>
        </div>
        <div class="d-flex flex-wrap gap-3 mt-2">
          <button class="btn btn-link btn-sm p-0 text-decoration-none fw-medium d-inline-flex align-items-center gap-1" type="button" data-order-details="${escapeHTML(order.id)}" aria-expanded="false"><span>View details</span> ${icon("chevronDown", { size: 15 })}</button>
          <button class="btn btn-link btn-sm p-0 text-decoration-none fw-medium d-inline-flex align-items-center gap-1" type="button" data-reorder="${escapeHTML(order.id)}"><span>Order these again</span> ${icon("arrowUpRight", { size: 15 })}</button>
        </div>
      </article>`;
  }).join("");

  $("#orders-list").html(html);
}

function openProfile() {
  const profile = getState().profile;
  const account = getCurrentAccount();
  $("#profile-error").hide();
  clearFieldValidation(document.getElementById("profile-form"));
  $("#profile-name").val(profile.name || "");
  $("#profile-phone").val(profile.phone || "");
  $("#profile-address").val(profile.address || "");
  $("#profile-city").val(profile.city || "");
  $("#profile-pincode").val(profile.pincode || "");
  $("#profile-account-email").text(account ? account.email : "");
  openModal("profileModal");
}

function bindOrdersAndProfileEvents() {
  $(document).on("click", "[data-open-orders]", function () {
    renderOrders();
    closeMobileNavIfOpen();
    openModal("ordersModal");
  });

  $(document).on("click", "[data-order-details]", function () {
    const id = String($(this).attr("data-order-details"));
    const isExpanded = $(this).attr("aria-expanded") === "true";
    $("#order-details-" + id).stop(true, true).slideToggle(200);
    $(this).attr("aria-expanded", String(!isExpanded));
    $(this).html(isExpanded ? "<span>View details</span> " + icon("chevronDown", { size: 15 }) : "<span>Hide details</span> " + icon("chevronUp", { size: 15 }));
  });

  $(document).on("click", "[data-reorder]", function () {
    try {
      reorderItems(String($(this).attr("data-reorder")));
      syncUI();
      closeModal("ordersModal");
      openCartDrawer();
      showToast("Order items added to cart");
    } catch (error) {
      showToast(error.message, "error");
    }
  });

  $(document).on("click", "[data-open-profile]", function () {
    closeMobileNavIfOpen();
    openProfile();
  });

  $(document).on("submit", "#profile-form", function (event) {
    event.preventDefault();
    const missingError = validateRequiredFields(["profile-name", "profile-phone", "profile-address", "profile-city", "profile-pincode"]);
    if (missingError) {
      $("#profile-error").text(missingError).stop(true, true).slideDown(150);
      return;
    }

    const profileData = {
      name: String($("#profile-name").val() || "").trim(),
      phone: String($("#profile-phone").val() || "").trim(),
      address: String($("#profile-address").val() || "").trim(),
      city: String($("#profile-city").val() || "").trim(),
      pincode: String($("#profile-pincode").val() || "").trim()
    };

    if (!validatePhone(profileData.phone)) {
      $("#profile-phone").addClass("is-invalid");
      $("#profile-error").text("Please enter a valid 8–16 digit phone number.").stop(true, true).slideDown(150);
      return;
    }
    if (!validatePincode(profileData.pincode)) {
      $("#profile-pincode").addClass("is-invalid");
      $("#profile-error").text("Please enter a valid 6-digit PIN code.").stop(true, true).slideDown(150);
      return;
    }

    $("#profile-error").hide();
    setProfile(profileData);
    syncUI();
    closeModal("profileModal");
    showToast("Profile updated");
  });
}