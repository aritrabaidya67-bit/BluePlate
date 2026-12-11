function Footer() {
  return `
    <footer class="bp-dark-surface border-top bp-hairline-dark pt-5 pb-4" id="help">
      <div class="container">
        <div class="row gy-4 pb-5">
          <div class="col-lg-4">
            <a class="navbar-brand d-inline-flex align-items-center gap-2 text-white fw-semibold mb-3" href="#home" aria-label="BluePlate home">${brandMark()}</a>
            <p class="small bp-on-dark-secondary mb-0" style="max-width: 280px;">Neighbourhood food ordering across six local kitchens with quick filtering and cash on delivery.</p>
          </div>
          <div class="col-6 col-lg-2 d-flex flex-column align-items-start gap-2">
            <h4 class="fs-6 fw-medium text-white mb-2">Explore</h4>
            <a class="small bp-on-dark-secondary bp-dark-link" href="#restaurants">Kitchens</a>
            <a class="small bp-on-dark-secondary bp-dark-link" href="#menu">Menu</a>
            <a class="small bp-on-dark-secondary bp-dark-link" href="#offers">Offers</a>
            <a class="small bp-on-dark-secondary bp-dark-link" href="#steps">How it works</a>
          </div>
          <div class="col-6 col-lg-2 d-flex flex-column align-items-start gap-2">
            <h4 class="fs-6 fw-medium text-white mb-2">Account</h4>
            <button class="btn btn-link btn-sm p-0 small bp-on-dark-secondary bp-dark-link text-decoration-none" type="button" data-open-orders>Orders</button>
            <button class="btn btn-link btn-sm p-0 small bp-on-dark-secondary bp-dark-link text-decoration-none" type="button" data-open-profile>Profile</button>
            <a class="small bp-on-dark-secondary bp-dark-link" href="#categories">Categories</a>
            <a class="small bp-on-dark-secondary bp-dark-link" href="#home">Back to top</a>
          </div>
          <div class="col-lg-4">
            <h4 class="fs-6 fw-medium text-white mb-2">Need dinner ideas</h4>
            <p class="small bp-on-dark-secondary mb-3">Jump straight to the full menu to filter dishes by category, price, or rating.</p>
            <a class="d-inline-flex align-items-center gap-2 small fw-medium text-white bp-dark-link" href="#menu">Browse all dishes ${icon("arrowRight", { size: 16 })}</a>
          </div>
        </div>
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 pt-4 border-top bp-hairline-dark small bp-on-dark-muted">
          <span>© 2026 BluePlate</span>
          <span class="bp-on-dark-secondary">Created by <strong class="text-white fw-medium">Aritra Kumar Baidya</strong> · Student Code: <strong class="text-white fw-medium">BWU/BCA/25/055</strong></span>
        </div>
      </div>
    </footer>
    <button class="btn bp-btn-subtle shadow back-to-top p-0" id="back-to-top-btn" type="button" data-back-to-top aria-label="Back to top" style="display: none;">${icon("arrowUp", { size: 18 })}</button>`;
}