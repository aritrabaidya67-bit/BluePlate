function AuthScreen(mode) {
  const registerMode = mode === "register";

  const formHtml = registerMode ? `
    <form id="register-form" class="auth-form" novalidate>
      <div class="auth-field">
        <label class="form-label" for="register-name">Full name</label>
        <input class="form-control" id="register-name" name="name" type="text" maxlength="70" autocomplete="name" placeholder="Enter your name" required>
      </div>
      <div class="auth-field">
        <label class="form-label" for="register-email">Email address</label>
        <input class="form-control" id="register-email" name="email" type="email" maxlength="120" autocomplete="email" placeholder="name@example.com" required>
      </div>
      <div class="auth-field">
        <label class="form-label" for="register-phone">Phone number <span>Optional</span></label>
        <input class="form-control" id="register-phone" name="phone" type="tel" maxlength="20" autocomplete="tel" placeholder="Your phone number">
      </div>
      <div class="auth-field">
        <label class="form-label" for="register-password">Create password</label>
        <input class="form-control" id="register-password" name="password" type="password" minlength="6" autocomplete="new-password" placeholder="At least 6 characters" required>
      </div>
      <div class="auth-field">
        <label class="form-label" for="register-confirm-password">Confirm password</label>
        <input class="form-control" id="register-confirm-password" name="confirmPassword" type="password" minlength="6" autocomplete="new-password" placeholder="Enter your password again" required>
      </div>
      <button class="auth-submit" type="submit">Create account ${icon("arrowRight", { size: 16 })}</button>
    </form>
    <p class="auth-switch">Already have an account? <button type="button" data-auth-mode="login">Sign in</button></p>
  ` : `
    <form id="login-form" class="auth-form" novalidate>
      <div class="auth-field">
        <label class="form-label" for="login-email">Email address</label>
        <input class="form-control" id="login-email" name="email" type="email" maxlength="120" autocomplete="email" placeholder="name@example.com" required>
      </div>
      <div class="auth-field">
        <label class="form-label" for="login-password">Password</label>
        <input class="form-control" id="login-password" name="password" type="password" minlength="6" autocomplete="current-password" placeholder="At least 6 characters" required>
      </div>
      <button class="auth-submit" type="submit">Sign in ${icon("arrowRight", { size: 16 })}</button>
    </form>
    <div class="auth-divider"><span>New to BluePlate</span></div>
    <button class="auth-create-button" type="button" data-auth-mode="register">Create an account ${icon("arrowRight", { size: 16 })}</button>
  `;

  return `
    <main class="auth-page">
      <section class="auth-visual">
        <a class="navbar-brand brand-mark auth-brand" href="#" aria-label="BluePlate">${brandMark()}</a>
        <div class="auth-visual-copy">
          <span class="auth-eyebrow">Local food ordering</span>
          <h1>Fresh meals from kitchens near you</h1>
          <p>Browse six local kitchens, save dishes you like, and keep your delivery details ready for cash on delivery.</p>
          <div class="auth-visual-frame">
            <img class="img-fluid" src="assets/images/food/peri-peri-paneer-burger.jpg" alt="Peri peri paneer burger on a ceramic plate">
            <div class="auth-visual-frame-copy">
              <strong>Peri Peri Paneer Burger</strong>
              <small>Burger Society · 19 min · ₹229</small>
            </div>
          </div>
        </div>
        <div class="auth-visual-bottom">
          <span>6 kitchens</span>
          <span>24 dishes</span>
          <span>Cash on delivery</span>
        </div>
      </section>
      <section class="auth-content">
        <div class="auth-card-wrap">
          <div class="auth-mobile-brand">${brandMark()}</div>
          <div class="auth-card">
            <span class="auth-card-kicker">BluePlate account</span>
            <h2>${registerMode ? "Create your account" : "Sign in to BluePlate"}</h2>
            <p class="auth-subtitle">${registerMode ? "Enter valid details to start ordering" : "Enter a valid email and password (6+ characters) to continue"}</p>
            <div class="auth-message" id="auth-message" role="alert" style="display: none;"></div>
            ${formHtml}
            <p class="auth-local-note">${icon("shieldCheck", { size: 16 })} <span>Format-validated sign-in keeps your cart, favourites, and orders active during this session.</span></p>
          </div>
          <div class="auth-footer">© 2026 BluePlate</div>
        </div>
      </section>
    </main>`;
}
