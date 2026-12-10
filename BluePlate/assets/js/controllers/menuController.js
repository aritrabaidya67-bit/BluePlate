function renderFoodGrid() {
  const result = [];
  for (let i = 0; i < dishes.length; i++) {
    const dish = dishes[i];
    if (filters.category === "saved" && !isDishFavorite(dish.id)) continue;
    if (filters.category !== "all" && filters.category !== "saved" && dish.category !== filters.category) continue;
    if (filters.query) {
      const text = (dish.name + " " + dish.restaurant + " " + dish.category + " " + dish.description).toLowerCase();
      if (text.indexOf(filters.query) === -1) continue;
    }
    if (filters.vegetarian && !dish.vegetarian) continue;
    if (filters.maxPrice !== "all" && dish.price >= Number(filters.maxPrice)) continue;
    if (filters.minRating && dish.rating < filters.minRating) continue;
    result.push(dish);
  }

  switch (filters.sort) {
    case "price-low":
      result.sort(function (a, b) { return a.price - b.price; });
      break;
    case "price-high":
      result.sort(function (a, b) { return b.price - a.price; });
      break;
    case "name":
      result.sort(function (a, b) { return a.name.localeCompare(b.name); });
      break;
    case "fastest":
      result.sort(function (a, b) { return parseInt(a.prep, 10) - parseInt(b.prep, 10); });
      break;
    default:
      result.sort(function (a, b) { return b.rating - a.rating; });
      break;
  }

  const cardsHtml = result.map(function (dish) {
    return '<div class="col-sm-6 col-lg-3">' + FoodCard(dish, isDishFavorite(dish.id), getCartQuantityForDish(dish.id)) + '</div>';
  }).join("");

  $("#food-grid").html(cardsHtml);
  $("#results-count").text(result.length);
  $("#results-noun").text(result.length === 1 ? "dish" : "dishes");

  const hasFilters = Boolean(filters.query || filters.category !== "all" || filters.vegetarian || filters.maxPrice !== "all" || filters.minRating);
  $("#filter-state-label").text(hasFilters ? "· filters applied" : "· full menu");
  $("#no-food-results").toggleClass("d-none", result.length > 0);

  $("[data-category-filter]").removeClass("active");
  $('[data-category-filter="' + filters.category + '"]').addClass("active");
  updateFavoriteCount();
}

function renderRestaurantGrid() {
  const normalized = filters.query;
  let visible = 0;

  $("[data-restaurant-card]").each(function () {
    const searchText = String($(this).attr("data-search") || "");
    const show = !normalized || searchText.indexOf(normalized) !== -1;
    $(this).toggleClass("d-none", !show);
    if (show) visible += 1;
  });

  $("#no-restaurant-results").toggleClass("d-none", visible > 0);
}

function applyFilters() {
  renderFoodGrid();
  renderRestaurantGrid();
}

function resetFilters() {
  filters.category = "all";
  filters.query = "";
  filters.vegetarian = false;
  filters.maxPrice = "all";
  filters.minRating = 0;
  filters.sort = "popular";

  $("#hero-search").val("").attr("aria-expanded", "false");
  $("#search-suggestions").stop(true, true).slideUp(120);
  $("#veg-filter").prop("checked", false);
  $("#price-filter").val("all");
  $("#rating-filter").val("0");
  $("#menu-sort").val("popular");
  applyFilters();
}

function bindMenuEvents() {
  $(document).on("click", "[data-category-filter]", function () {
    filters.category = String($(this).attr("data-category-filter"));
    applyFilters();
    closeMobileNavIfOpen();
    if (filters.category === "saved") scrollToSection("#menu");
  });

  $(document).on("click", "[data-category-shortcut]", function (event) {
    event.preventDefault();
    filters.category = String($(this).attr("data-category-shortcut"));
    filters.query = "";
    filters.vegetarian = false;
    filters.maxPrice = "all";
    filters.minRating = 0;
    $("#hero-search").val("").attr("aria-expanded", "false");
    $("#search-suggestions").stop(true, true).slideUp(120);
    $("#veg-filter").prop("checked", false);
    $("#price-filter").val("all");
    $("#rating-filter").val("0");
    applyFilters();
    scrollToSection("#menu");
  });

  $(document).on("click", "[data-reset-filters]", resetFilters);

  $(document).on("change", "#menu-sort", function () {
    filters.sort = $(this).val();
    renderFoodGrid();
  });

  $(document).on("change", "#veg-filter", function () {
    filters.vegetarian = this.checked;
    renderFoodGrid();
  });

  $(document).on("change", "#price-filter", function () {
    filters.maxPrice = $(this).val();
    renderFoodGrid();
  });

  $(document).on("change", "#rating-filter", function () {
    filters.minRating = Number($(this).val()) || 0;
    renderFoodGrid();
  });

  $(document).on("input", "#hero-search", function () {
    const query = String($(this).val()).trim();
    filters.query = query.toLowerCase();
    filters.category = "all";
    applyFilters();

    const suggestions = SearchSuggestions(query);
    if (suggestions) {
      $("#search-suggestions").html(suggestions).stop(true, true).slideDown(150);
      $(this).attr("aria-expanded", "true");
    } else {
      $("#search-suggestions").stop(true, true).slideUp(120);
      $(this).attr("aria-expanded", "false");
    }
  });

  $(document).on("focus", "#hero-search", function () {
    const suggestions = SearchSuggestions(this.value);
    if (suggestions) {
      $("#search-suggestions").html(suggestions).stop(true, true).slideDown(150);
      $(this).attr("aria-expanded", "true");
    }
  });

  $(document).on("keydown", "#hero-search", function (event) {
    if (event.key === "Escape") {
      $("#search-suggestions").stop(true, true).slideUp(120);
      $(this).attr("aria-expanded", "false");
    }
  });

  $(document).on("click", "[data-search-select]", function () {
    $("#hero-search").val(String($(this).attr("data-search-select"))).trigger("input");
    $("#search-suggestions").stop(true, true).slideUp(120);
    $("#hero-search").attr("aria-expanded", "false");
    scrollToSection("#menu");
  });

  $(document).on("click", function (event) {
    if (!$(event.target).closest(".hero-search-wrap").length) {
      $("#search-suggestions").stop(true, true).slideUp(120);
      $("#hero-search").attr("aria-expanded", "false");
    }
  });

  $(document).on("submit", "#hero-search-form", function (event) {
    event.preventDefault();
    $("#search-suggestions").stop(true, true).slideUp(120);
    $("#hero-search").attr("aria-expanded", "false");
    scrollToSection("#menu");
  });

  $(document).on("click", "[data-search-term]", function () {
    $("#hero-search").val($(this).attr("data-search-term")).trigger("input");
    $("#search-suggestions").stop(true, true).slideUp(120);
    $("#hero-search").attr("aria-expanded", "false");
    scrollToSection("#menu");
  });
}

