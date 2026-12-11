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
    return '<div class="col-sm-6 col-lg-4">' + RestaurantDishCard(item, isDishFavorite(item.id), getCartQuantityForDish(item.id)) + "</div>";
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
    return '<div class="col-sm-6 col-lg-4">' + RestaurantDishCard(item, isDishFavorite(item.id), getCartQuantityForDish(item.id)) + "</div>";
  }).join("");

  const fullMenuHtml = items.map(function (item) {
    return '<div class="col-sm-6 col-lg-4">' + RestaurantDishCard(item, isDishFavorite(item.id), getCartQuantityForDish(item.id)) + "</div>";
  }).join("");

  $("#restaurantModalTitle").text(restaurant.name);
  $("#restaurant-detail-content").html(`
    <section class="row align-items-center g-4">
      <div class="col-md-5">
        <div class="restaurant-detail-image overflow-hidden rounded-3 border bp-hairline bp-raised"><img class="img-fluid bp-cover" src="${escapeHTML(restaurant.image)}" alt="Interior of ${escapeHTML(restaurant.name)}"></div>
      </div>
      <div class="col-md-7">
        <span class="small fw-medium bp-accent d-inline-block">${escapeHTML(restaurant.tag)}</span>
        <h3 class="bp-display h2 fw-medium my-2">${escapeHTML(restaurant.name)}</h3>
        <p class="small bp-secondary mb-3">${escapeHTML(restaurant.description)}</p>
        <div class="d-flex flex-wrap gap-2 mb-3">
          <span class="badge bp-page-bg text-dark border bp-hairline fw-medium d-inline-flex align-items-center gap-1 py-2 px-3 tabular-nums">${icon("star", { size: 14, filled: true })} ${restaurant.rating.toFixed(1)} <small class="bp-muted fw-normal">${escapeHTML(restaurant.reviews)} reviews</small></span>
          <span class="badge bp-page-bg text-dark border bp-hairline fw-medium d-inline-flex align-items-center gap-1 py-2 px-3 tabular-nums">${icon("clock", { size: 14 })} ${escapeHTML(restaurant.time)}</span>
          <span class="badge bp-page-bg text-dark border bp-hairline fw-medium d-inline-flex align-items-center gap-1 py-2 px-3 tabular-nums">${icon("truck", { size: 14 })} ${escapeHTML(restaurant.fee)}</span>
        </div>
        <div><span class="small fw-medium bp-accent d-block">Speciality</span><strong class="small fw-medium">${escapeHTML(restaurant.speciality)}</strong></div>
      </div>
    </section>
    <section class="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 my-4 p-3 border bp-border-dashed rounded-3 bp-page-bg">
      <div><span class="small fw-medium bp-accent d-block">Kitchen offer</span><p class="small fw-medium mt-1 mb-0">${escapeHTML(restaurant.offer)}</p></div>
      <button class="btn btn-primary btn-sm d-inline-flex align-items-center gap-2 text-nowrap fw-medium px-3" type="button" data-copy-coupon data-coupon-code="${escapeHTML(restaurant.offerCode)}">${icon("copy", { size: 15 })} Copy code</button>
    </section>
    <section class="mb-4">
      <div class="d-flex justify-content-between align-items-end gap-3 mb-3"><div><span class="small fw-medium bp-muted d-block">Popular picks</span><h3 class="h5 fw-medium mb-0">Popular at ${escapeHTML(restaurant.name)}</h3></div><span class="small bp-muted fw-medium tabular-nums">${pluralize(items.length, "dish", "dishes")}</span></div>
      <div class="row g-3">${popularHtml}</div>
    </section>
    <section class="pt-4 border-top bp-hairline">
      <div class="d-flex justify-content-between align-items-end gap-3 mb-3"><div><span class="small fw-medium bp-muted d-block">Kitchen dishes</span><h3 class="h5 fw-medium mb-0">Full menu</h3></div><span class="small bp-muted fw-medium tabular-nums" id="restaurant-menu-count">${pluralize(items.length, "dish", "dishes")}</span></div>
      <div class="row g-2 mb-3">
        <div class="col-md-6"><input class="form-control bp-surface" id="restaurant-menu-search" type="search" placeholder="Search this menu" aria-label="Search this kitchen menu"></div>
        <div class="col-6 col-md-3"><select class="form-select bp-surface" id="restaurant-menu-type" aria-label="Filter food type"><option value="all">All dishes</option><option value="veg">Vegetarian</option><option value="nonveg">Non-vegetarian</option></select></div>
        <div class="col-6 col-md-3"><select class="form-select bp-surface" id="restaurant-menu-sort" aria-label="Sort kitchen menu"><option value="popular">Popular</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option><option value="name">Name: A to Z</option></select></div>
      </div>
      <div class="row g-3" id="restaurant-menu-grid">${fullMenuHtml}</div>
      <div class="p-4 border bp-border-dashed rounded-3 text-center d-none" id="restaurant-menu-empty"><h4 class="h6 fw-medium mb-1">No dishes found</h4><p class="small bp-secondary mb-0">Try another search or adjust the menu filters</p></div>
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