function renderOrders() {
  const orders = getState().orders;

  if (orders.length === 0) {
    $("#orders-list").html(`
      <div class="orders-empty">
        <div class="no-results-icon">${icon("shoppingBag", { size: 18 })}</div>
        <h3>No past orders</h3>
        <p>Completed orders will appear here for quick reordering</p>
        <button class="btn btn-primary px-4" type="button" data-close-modal="ordersModal">Browse dishes</button>
      </div>`);
    return;
  }

  const html = orders.map(function (order) {
    const summaryItems = order.items.map(function (item) {
      return "<span>" + item.quantity + " × " + escapeHTML(item.name) + "</span>";
    }).join("");

    const detailLines = order.items.map(function (item) {
      return "<div><span>" + item.quantity + " × " + escapeHTML(item.name) + "</span><b>" + formatCurrency(item.price * item.quantity) + "</b></div>";
    }).join("");

    return `
      <article class="order-history-card">
        <div class="order-history-top">
          <div>
            <small>Order ${escapeHTML(order.id)}</small>
            <h3>${escapeHTML(formatOrderDate(order.createdAt))}</h3>
          </div>
          <span class="order-status">${escapeHTML(order.status || "Placed")}</span>
        </div>
        <div class="order-history-items">${summaryItems}</div>
        <div class="order-history-bottom"><span>${escapeHTML(order.customer.city)} · ${escapeHTML(order.customer.pincode)}</span><strong>${formatCurrency(order.total)}</strong></div>
        <div class="order-details-extra" id="order-details-${escapeHTML(order.id)}" style="display: none;">
          <div class="order-detail-lines">${detailLines}</div>
          <p>Delivering to: ${escapeHTML(order.customer.address)}, ${escapeHTML(order.customer.city)} ${escapeHTML(order.customer.pincode)}</p>
          ${order.customer.note ? "<p>Note: " + escapeHTML(order.customer.note) + "</p>" : ""}
          <p>Payment: Cash on delivery</p>
        </div>
        <div class="order-card-actions">
          <button class="order-reorder-button" type="button" data-order-details="${escapeHTML(order.id)}" aria-expanded="false"><span>View details</span> ${icon("chevronDown", { size: 15 })}</button>
          <button class="order-reorder-button" type="button" data-reorder="${escapeHTML(order.id)}"><span>Order these again</span> ${icon("arrowUpRight", { size: 15 })}</button>
        </div>
      </article>`;
  }).join("");

  $("#orders-list").html(html);
}

function openProfile() {
  const profile = getState().profile;
  const account = getCurrentAccount();
  $("#profile-error").hide();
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
      $("#profile-error").text("Please enter a valid 8–16 digit phone number.").stop(true, true).slideDown(150);
      return;
    }
    if (!validatePincode(profileData.pincode)) {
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

