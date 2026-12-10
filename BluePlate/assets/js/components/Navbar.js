function Navbar() {
  return `
    <nav class="navbar navbar-expand-lg site-navbar sticky-top">
      <div class="container nav-container">
        <a class="navbar-brand brand-mark" href="#home" aria-label="BluePlate home">${brandMark()}</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav mx-auto align-items-lg-center gap-lg-1">
            <li class="nav-item"><a class="nav-link active" href="#home">Home</a></li>
            <li class="nav-item"><a class="nav-link" href="#restaurants">Kitchens</a></li>
            <li class="nav-item"><a class="nav-link" href="#menu">Menu</a></li>
            <li class="nav-item"><a class="nav-link" href="#offers">Offers</a></li>
            <li class="nav-item"><button class="nav-link nav-orders-link" type="button" data-open-orders>Orders</button></li>
          </ul>
          <div class="nav-actions d-flex align-items-center">
            <button class="icon-button search-toggle" type="button" aria-label="Focus search" data-scroll-search>${icon("search", { size: 16 })}</button>
            <button class="icon-button favorite-nav-button" type="button" data-category-filter="saved" aria-label="Show your favourites">
              ${icon("heart", { size: 16 })}
              <b id="favorite-count">0</b>
            </button>
            <div class="dropdown">
              <button class="profile-nav-button dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Account menu">
                ${icon("user", { size: 16 })}
                <span class="profile-nav-label" id="profile-nav-label">Profile</span>
              </button>
              <ul class="dropdown-menu dropdown-menu-end">
                <li><button class="dropdown-item" type="button" data-open-profile>My profile</button></li>
                <li><button class="dropdown-item" type="button" data-open-orders>Past orders</button></li>
                <li><button class="dropdown-item" type="button" data-category-filter="saved">Favourites</button></li>
                <li><hr class="dropdown-divider"></li>
                <li><button class="dropdown-item text-danger" type="button" data-logout>Sign out</button></li>
              </ul>
            </div>
            <button class="cart-nav-button" type="button" data-open-cart>
              ${icon("shoppingBag", { size: 16 })}
              <span>Cart</span>
              <b id="nav-cart-count">0</b>
            </button>
          </div>
        </div>
      </div>
    </nav>`;
}
