import { brandMark, icon } from "../utils/icons.js";

export function Footer() {
  return `
    <footer class="site-footer" id="help">
      <div class="container">
        <div class="footer-main row gy-4">
          <div class="col-lg-4">
            <a class="navbar-brand brand-mark footer-brand" href="#home" aria-label="BluePlate home">${brandMark()}</a>
            <p class="footer-intro">Neighbourhood food ordering across six local kitchens with saved accounts and cash on delivery.</p>
          </div>
          <div class="col-6 col-lg-2 footer-links">
            <h4>Explore</h4>
            <a href="#restaurants">Kitchens</a>
            <a href="#menu">Menu</a>
            <a href="#offers">Offers</a>
            <a href="#steps">How it works</a>
          </div>
          <div class="col-6 col-lg-2 footer-links">
            <h4>Account</h4>
            <button type="button" data-open-orders>Orders</button>
            <button type="button" data-open-profile>Profile</button>
            <a href="#categories">Categories</a>
            <a href="#home">Back to top</a>
          </div>
          <div class="col-lg-4 footer-newsletter">
            <h4>Need dinner ideas</h4>
            <p>Jump straight to the full menu to filter dishes by category, price, or rating.</p>
            <a class="footer-explore" href="#menu">Browse all dishes ${icon("arrowRight", { size: 16 })}</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 BluePlate</span>
          <span class="footer-credit">Created by <strong>Aritra Kumar Baidya</strong> · Student Code: <strong>BWU/BCA/25/055</strong></span>
        </div>
      </div>
    </footer>
    <button class="back-to-top" type="button" data-back-to-top aria-label="Back to top">${icon("arrowUp", { size: 18 })}</button>`;
}
