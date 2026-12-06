import { brandMark, icon } from "../utils/icons.js";

export function Navbar() {
  return `
    <nav class="navbar navbar-expand-lg site-navbar sticky-top">
      <div class="container nav-container">
        <a class="navbar-brand brand-mark" href="#home" aria-label="BluePlate home">${brandMark()}</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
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
            <button class="icon-button favorite-nav-button" type="button" data-category-filter="saved" aria-label="Show your favourites">${icon("heart", { size: 16 })}<b id="favorite-count">0</b></button>
            <button class="profile-nav-button" type="button" data-open-profile aria-label="Your profile">${icon("user", { size: 16 })}<span class="profile-nav-label" id="profile-nav-label">Profile</span></button>
            <button class="cart-nav-button" type="button" data-bs-toggle="offcanvas" data-bs-target="#cartDrawer" aria-controls="cartDrawer">${icon("shoppingBag", { size: 16 })}<span>Cart</span><b id="nav-cart-count">0</b></button>
          </div>
        </div>
      </div>
    </nav>`;
}
