function Navbar() {
  return `
    <nav class="navbar navbar-expand-lg site-navbar sticky-top py-2">
      <div class="container">
        <a class="navbar-brand d-inline-flex align-items-center gap-2 text-dark fw-semibold py-0" href="#home" aria-label="BluePlate home">${brandMark()}</a>
        <button class="navbar-toggler border bp-hairline" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="mainNav">
          <ul class="navbar-nav mx-auto align-items-lg-center gap-lg-1 pt-2 pt-lg-0">
            <li class="nav-item"><a class="nav-link px-lg-3 rounded-2 small fw-medium active" href="#home">Home</a></li>
            <li class="nav-item"><a class="nav-link px-lg-3 rounded-2 small fw-medium" href="#restaurants">Kitchens</a></li>
            <li class="nav-item"><a class="nav-link px-lg-3 rounded-2 small fw-medium" href="#menu">Menu</a></li>
            <li class="nav-item"><a class="nav-link px-lg-3 rounded-2 small fw-medium" href="#offers">Offers</a></li>
            <li class="nav-item"><button class="btn btn-link nav-link px-lg-3 rounded-2 small fw-medium text-decoration-none border-0 text-start" type="button" data-open-orders>Orders</button></li>
          </ul>
          <div class="nav-actions d-flex align-items-center gap-2 ms-lg-3 my-2 my-lg-0">
            <button class="btn btn-outline-secondary btn-sm bp-surface bp-hairline d-inline-flex align-items-center justify-content-center" style="width: 36px; height: 36px;" type="button" aria-label="Focus search" data-scroll-search>${icon("search", { size: 16 })}</button>
            <button class="btn btn-outline-secondary btn-sm bp-surface bp-hairline favorite-nav-button position-relative d-inline-flex align-items-center justify-content-center" style="width: 36px; height: 36px;" type="button" data-category-filter="saved" aria-label="Show your favourites">
              ${icon("heart", { size: 16 })}
              <b id="favorite-count" class="position-absolute top-0 start-100 translate-middle badge rounded-pill text-bg-dark">0</b>
            </button>
            <div class="dropdown">
              <button class="btn btn-outline-secondary btn-sm bp-surface bp-hairline profile-nav-button dropdown-toggle d-inline-flex align-items-center gap-2 text-dark fw-medium px-2" style="height: 36px;" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Account menu">
                ${icon("user", { size: 16 })}
                <span class="profile-nav-label text-truncate" id="profile-nav-label">Profile</span>
              </button>
              <ul class="dropdown-menu dropdown-menu-end bp-surface border bp-hairline shadow rounded-3 p-1 mt-2">
                <li><button class="dropdown-item rounded-2 py-2 px-3 small fw-medium" type="button" data-open-profile>My profile</button></li>
                <li><button class="dropdown-item rounded-2 py-2 px-3 small fw-medium" type="button" data-open-orders>Past orders</button></li>
                <li><button class="dropdown-item rounded-2 py-2 px-3 small fw-medium" type="button" data-category-filter="saved">Favourites</button></li>
                <li><hr class="dropdown-divider"></li>
                <li><button class="dropdown-item rounded-2 py-2 px-3 small fw-medium text-danger" type="button" data-logout>Sign out</button></li>
              </ul>
            </div>
            <button class="btn btn-primary btn-sm cart-nav-button d-inline-flex align-items-center gap-2 fw-medium px-3" style="height: 36px;" type="button" data-open-cart>
              ${icon("shoppingBag", { size: 16 })}
              <span>Cart</span>
              <b id="nav-cart-count" class="badge bg-white bg-opacity-25 text-white">0</b>
            </button>
          </div>
        </div>
      </div>
    </nav>`;
}