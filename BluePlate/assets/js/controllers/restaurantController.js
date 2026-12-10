function renderRestaurantMenu() {
  const restaurant = findRestaurantById(selectedRestaurantId);
  if (!restaurant) return;

  const query = String($("#restaurant-menu-search").val() || "").trim().toLowerCase();
  const type = String($("#restaurant-menu-type").val() || "all");
  const sort = String($("#restaurant-menu-sort").val() || "popular");

  const items = [];
  for (let i = 0; i < dishes.length; i++) {
    const item = dishes[i];
    if (item.restaurant !== restaurant.name) continue;
    if (query && (item.name + " " + item.description).toLowerCase().indexOf(query) === -1) continue;
    if (type === "veg" && !item.vegetarian) continue;
    if (type === "nonveg" && item.vegetarian) continue;
    items.push(item);
  }

  switch (sort) {
    case "price-low":
      items.sort(function (a, b) { return a.price - b.price; });
      break;
    case "price-high":
      items.sort(function (a, b) { return b.price - a.price; });
      break;
    case "name":
      items.sort(function (a, b) { return a.name.localeCompare(b.name); });
      break;
    default:
      items.sort(function (a, b) { return b.rating - a.rating; });
      break;
  }

  const gridHtml = items.map(function (item) {
    return RestaurantDishCard(item, isDishFavorite(item.id), getCartQuantityForDish(item.id));
  }).join("");

  $("#restaurant-menu-count").text(pluralize(items.length, "dish", "dishes"));
  $("#restaurant-menu-grid").html(gridHtml);
  $("#restaurant-menu-empty").toggleClass("d-none", items.length > 0);
}

function openRestaurant(id) {
  const restaurant = findRestaurantById(String(id));
  if (!restaurant) return;

  selectedRestaurantId = restaurant.id;
  const items = dishes.filter(function (item) {
    return item.restaurant === restaurant.name;
  });

  const popular = items.slice().sort(function (a, b) { return b.rating - a.rating; }).slice(0, 3);
  const popularHtml = popular.map(function (item) {
    return RestaurantDishCard(item, isDishFavorite(item.id), getCartQuantityForDish(item.id));
  }).join("");

  const fullMenuHtml = items.map(function (item) {
    return RestaurantDishCard(item, isDishFavorite(item.id), getCartQuantityForDish(item.id));
  }).join("");

  $("#restaurantModalTitle").text(restaurant.name);
  $("#restaurant-detail-content").html(`
    <section class="restaurant-detail-hero">
      <div class="restaurant-detail-image"><img class="img-fluid" src="${escapeHTML(restaurant.image)}" alt="Interior of ${escapeHTML(restaurant.name)}"></div>
      <div class="restaurant-detail-copy">
        <span class="restaurant-detail-tag">${escapeHTML(restaurant.tag)}</span>
        <h3>${escapeHTML(restaurant.name)}</h3>
        <p>${escapeHTML(restaurant.description)}</p>
        <div class="restaurant-detail-meta">
          <span>${icon("star", { size: 14, filled: true })} ${restaurant.rating.toFixed(1)} <small>${escapeHTML(restaurant.reviews)} reviews</small></span>
          <span>${icon("clock", { size: 14 })} ${escapeHTML(restaurant.time)}</span>
          <span>${icon("truck", { size: 14 })} ${escapeHTML(restaurant.fee)}</span>
        </div>
        <div class="restaurant-detail-speciality"><span>Speciality</span><strong>${escapeHTML(restaurant.speciality)}</strong></div>
      </div>
    </section>
    <section class="restaurant-offer-banner">
      <div><span>Kitchen offer</span><p>${escapeHTML(restaurant.offer)}</p></div>
      <button type="button" data-copy-coupon data-coupon-code="${escapeHTML(restaurant.offerCode)}">${icon("copy", { size: 15 })} Copy code</button>
    </section>
    <section class="restaurant-featured-section">
      <div class="restaurant-modal-section-heading"><div><span class="section-kicker">Popular picks</span><h3>Popular at ${escapeHTML(restaurant.name)}</h3></div><span class="restaurant-menu-count">${pluralize(items.length, "dish", "dishes")}</span></div>
      <div class="restaurant-featured-grid">${popularHtml}</div>
    </section>
    <section class="restaurant-menu-section">
      <div class="restaurant-modal-section-heading"><div><span class="section-kicker">Kitchen dishes</span><h3>Full menu</h3></div><span class="restaurant-menu-count" id="restaurant-menu-count">${pluralize(items.length, "dish", "dishes")}</span></div>
      <div class="restaurant-menu-tools">
        <input class="form-control" id="restaurant-menu-search" type="search" placeholder="Search this menu" aria-label="Search this kitchen menu">
        <select class="form-select" id="restaurant-menu-type" aria-label="Filter food type"><option value="all">All dishes</option><option value="veg">Vegetarian</option><option value="nonveg">Non-vegetarian</option></select>
        <select class="form-select" id="restaurant-menu-sort" aria-label="Sort kitchen menu"><option value="popular">Popular</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option><option value="name">Name: A to Z</option></select>
      </div>
      <div class="restaurant-menu-grid" id="restaurant-menu-grid">${fullMenuHtml}</div>
      <div class="restaurant-menu-empty d-none" id="restaurant-menu-empty"><h4>No dishes found</h4><p>Try another search or adjust the menu filters</p></div>
    </section>`);

  openModal("restaurantModal");
}

function bindRestaurantEvents() {
  $(document).on("click", "[data-open-restaurant]", function (event) {
    event.stopPropagation();
    openRestaurant($(this).attr("data-open-restaurant"));
  });

  $(document).on("keydown", "[data-restaurant-card]", function (event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    if ($(event.target).is("button, a")) return;
    event.preventDefault();
    openRestaurant($(this).attr("data-restaurant-id"));
  });

  $(document).on("click", "[data-search-open-restaurant]", function () {
    $("#search-suggestions").stop(true, true).slideUp(120);
    $("#hero-search").attr("aria-expanded", "false");
    openRestaurant($(this).attr("data-search-open-restaurant"));
  });

  $(document).on("input", "#restaurant-menu-search", renderRestaurantMenu);
  $(document).on("change", "#restaurant-menu-type, #restaurant-menu-sort", renderRestaurantMenu);
}

