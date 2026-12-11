function AuthScreen(mode) {
  const registerMode = mode === "register";

  const formHtml = registerMode ? `
    <form id="register-form" class="d-grid gap-3" novalidate>
      <div>
        <label class="form-label small fw-medium mb-1" for="register-name">Full name</label>
        <input class="form-control bp-page-bg py-2" id="register-name" name="name" type="text" maxlength="70" autocomplete="name" placeholder="Enter your name" required>
      </div>
      <div>
        <label class="form-label small fw-medium mb-1" for="register-email">Email address</label>
        <input class="form-control bp-page-bg py-2" id="register-email" name="email" type="email" maxlength="120" autocomplete="email" placeholder="name@example.com" required>
      </div>
      <div>
        <label class="form-label d-flex justify-content-between small fw-medium mb-1" for="register-phone">Phone number <span class="bp-muted fw-normal">Optional</span></label>
        <input class="form-control bp-page-bg py-2" id="register-phone" name="phone" type="tel" maxlength="20" autocomplete="tel" placeholder="Your phone number">
      </div>
      <div>
        <label class="form-label small fw-medium mb-1" for="register-password">Create password</label>
        <input class="form-control bp-page-bg py-2" id="register-password" name="password" type="password" minlength="6" autocomplete="new-password" placeholder="At least 6 characters" required>
      </div>
      <div>
        <label class="form-label small fw-medium mb-1" for="register-confirm-password">Confirm password</label>
        <input class="form-control bp-page-bg py-2" id="register-confirm-password" name="confirmPassword" type="password" minlength="6" autocomplete="new-password" placeholder="Enter your password again" required>
      </div>
      <button class="btn btn-primary w-100 d-flex align-items-center justify-content-between fw-medium py-2 px-3 mt-1" type="submit">Create account ${icon("arrowRight", { size: 16 })}</button>
    </form>
    <p class="text-center small bp-secondary mt-3 mb-0">Already have an account? <button class="btn btn-link btn-sm p-0 fw-medium text-decoration-none" type="button" data-auth-mode="login">Sign in</button></p>
  ` : `
    <form id="login-form" class="d-grid gap-3" novalidate>
      <div>
        <label class="form-label small fw-medium mb-1" for="login-email">Email address</label>
        <input class="form-control bp-page-bg py-2" id="login-email" name="email" type="email" maxlength="120" autocomplete="email" placeholder="name@example.com" required>
      </div>
      <div>
        <label class="form-label small fw-medium mb-1" for="login-password">Password</label>
        <input class="form-control bp-page-bg py-2" id="login-password" name="password" type="password" minlength="6" autocomplete="current-password" placeholder="At least 6 characters" required>
      </div>
      <button class="btn btn-primary w-100 d-flex align-items-center justify-content-between fw-medium py-2 px-3 mt-1" type="submit">Sign in ${icon("arrowRight", { size: 16 })}</button>
    </form>
    <div class="auth-divider d-flex align-items-center gap-3 my-3 small bp-muted fw-medium"><span>New to BluePlate</span></div>
    <button class="btn btn-outline-secondary w-100 d-flex align-items-center justify-content-between fw-medium py-2 px-3" type="button" data-auth-mode="register">Create an account ${icon("arrowRight", { size: 16 })}</button>
  `;

  return `
    <main class="row g-0 min-vh-100 bp-page-bg">
      <section class="col-lg-6 d-none d-lg-flex flex-column justify-content-between gap-4 p-4 p-xl-5 bp-dark-surface border-end bp-hairline-dark">
        <a class="navbar-brand d-inline-flex align-items-center gap-2 text-white fw-semibold" href="#" aria-label="BluePlate">${brandMark()}</a>
        <div style="max-width: 520px;">
          <span class="small fw-medium bp-accent-dark d-block">Local food ordering</span>
          <h1 class="bp-display bp-hero-title fw-medium text-white my-3">Fresh meals from kitchens near you</h1>
          <p class="fs-6 bp-on-dark-secondary mb-0" style="max-width: 440px;">Browse six local kitchens, save dishes you like, and keep your delivery details ready for cash on delivery.</p>
          <div class="d-flex align-items-center gap-3 p-3 rounded-3 bp-dark-card border bp-hairline-dark mt-4">
            <img class="img-fluid rounded-2 auth-frame-img flex-shrink-0" src="assets/images/food/peri-peri-paneer-burger.jpg" alt="Peri peri paneer burger on a ceramic plate">
            <div>
              <strong class="d-block small fw-medium text-white">Peri Peri Paneer Burger</strong>
              <small class="d-block small bp-on-dark-muted mt-1">Burger Society · 19 min · ₹229</small>
            </div>
          </div>
        </div>
        <div class="d-flex flex-wrap gap-4 small bp-on-dark-muted tabular-nums">
          <span>6 kitchens</span>
          <span>24 dishes</span>
          <span>Cash on delivery</span>
        </div>
      </section>
      <section class="col-lg-6 d-flex align-items-center justify-content-center p-4 p-md-5">
        <div class="w-100" style="max-width: 420px;">
          <div class="d-flex d-lg-none align-items-center gap-2 mb-4">${brandMark()}</div>
          <div class="card bp-surface border bp-hairline rounded-4 shadow-sm p-4 p-sm-5">
            <span class="small fw-medium bp-accent d-block">BluePlate account</span>
            <h2 class="bp-display fs-2 fw-medium my-2">${registerMode ? "Create your account" : "Sign in to BluePlate"}</h2>
            <p class="small bp-secondary mb-4">${registerMode ? "Enter valid details to start ordering" : "Enter a valid email and password (6+ characters) to continue"}</p>
            <div class="alert alert-danger py-2 px-3 small mb-3" id="auth-message" role="alert" style="display: none;"></div>
            ${formHtml}
            <p class="d-flex align-items-start gap-2 mt-3 pt-3 mb-0 border-top bp-hairline small bp-muted">${icon("shieldCheck", { size: 16 })} <span>Format-validated sign-in keeps your cart, favourites, and orders active during this session.</span></p>
          </div>
          <div class="text-center small bp-muted mt-4">© 2026 BluePlate</div>
        </div>
      </section>
    </main>`;
}