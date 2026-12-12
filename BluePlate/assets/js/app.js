const filters = {
  category: "all",
  query: "",
  vegetarian: false,
  maxPrice: "all",
  minRating: 0,
  sort: "popular"
};

let quickViewQuantity = 1;
let selectedRestaurantId = "";

function syncUI() {
  refreshCart();
  updateProfileLabel();
  updateFavoriteCount();
  refreshFavoriteButtons();
  updateFoodCardQuantities();

  if (filters.category === "saved") renderFoodGrid();
  if ($("#restaurantModal").is(":visible")) renderRestaurantMenu();
  if ($("#ordersModal").is(":visible")) renderOrders();
  if ($("#checkoutModal").is(":visible")) renderCheckoutSummary();
}

function startApp() {
  $("body").removeClass("auth-active");
  const fullHtml = Navbar() + Hero() + HomePage() + Footer() +
    CartDrawer() + CheckoutModal() + OrdersModal() +
    QuickViewModal() + ProfileModal() + RestaurantModal();

  $("#app").html(fullHtml);
  syncUI();
}

$(document).ready(function () {
  bindAuthEvents();
  bindMenuEvents();
  bindCartEvents();
  bindRestaurantEvents();
  bindQuickViewAndModalEvents();
  bindCheckoutEvents();
  bindOrdersAndProfileEvents();

  $(document).on("click", "[data-scroll-search]", function () {
    $("html, body").stop().animate({ scrollTop: 0 }, 400, function () {
      $("#hero-search").focus();
    });
  });

  $(document).on("click", "[data-back-to-top]", function () {
    $("html, body").stop().animate({ scrollTop: 0 }, 400);
  });

  $(document).on("click", 'a[href^="#"]', function () {
    closeMobileNavIfOpen();
  });

  $(window).on("scroll", function () {
    const scrollTop = $(window).scrollTop();
    $(".site-navbar").toggleClass("is-scrolled", scrollTop > 24);

    if (scrollTop > 480) {
      $("#back-to-top-btn").stop(true, true).fadeIn(200);
    } else {
      $("#back-to-top-btn").stop(true, true).fadeOut(200);
    }

    const sectionIds = ["home", "menu", "offers", "restaurants"];
    let activeId = "home";
    let bestTop = -Infinity;
    for (let i = 0; i < sectionIds.length; i++) {
      const $section = $("#" + sectionIds[i]);
      if ($section.length) {
        const sectionTop = $section.offset().top;
        if (scrollTop + 160 >= sectionTop && sectionTop >= bestTop) {
          bestTop = sectionTop;
          activeId = sectionIds[i];
        }
      }
    }
    $(".navbar-nav .nav-link").removeClass("active");
    $('.navbar-nav a[href="#' + activeId + '"]').addClass("active");
  });

  $(document).on("input", ".form-control.is-invalid", function () {
    this.classList.remove("is-invalid");
    this.removeAttribute("data-error");
  });

  window.addEventListener("error", function (event) {
    if (event.target instanceof HTMLImageElement && !event.target.classList.contains("image-fallback")) {
      event.target.src = "assets/images/food-fallback.svg";
      event.target.classList.add("image-fallback");
    }
  }, true);

  renderAuthPage("login");
});
