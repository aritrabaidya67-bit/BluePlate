import { brandMark, icon } from "../utils/icons.js";

export function AuthScreen(mode = "login") {
  const registerMode = mode === "register";
  return `
    <main class="auth-page">
      <section class="auth-visual">
        <a class="navbar-brand brand-mark auth-brand" href="#" aria-label="BluePlate">${brandMark()}</a>
        <div class="auth-visual-copy">
          <span class="auth-eyebrow">Local food ordering</span>
          <h1>Your favourites and orders, saved per account</h1>
          <p>Browse six local kitchens, save dishes you like, and keep your delivery details ready for cash on delivery.</p>
          <div class="auth-visual-frame">
            <img src="assets/images/food/peri-peri-paneer-burger.jpg" alt="Peri peri paneer burger on a ceramic plate">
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
            <p class="auth-subtitle">${registerMode ? "Enter your details to start ordering" : "Access your saved favourites, cart, and order history"}</p>
            <div class="auth-message d-none" id="auth-message" role="alert"></div>
            ${registerMode ? `
              <form id="register-form" class="auth-form">
                <div class="auth-field"><label for="register-name">Full name</label><input class="form-control" id="register-name" name="name" type="text" maxlength="70" autocomplete="name" placeholder="Enter your name" required></div>
                <div class="auth-field"><label for="register-email">Email address</label><input class="form-control" id="register-email" name="email" type="email" maxlength="120" autocomplete="email" placeholder="name@example.com" required></div>
                <div class="auth-field"><label for="register-phone">Phone number <span>Optional</span></label><input class="form-control" id="register-phone" name="phone" type="tel" maxlength="20" autocomplete="tel" placeholder="Your phone number"></div>
                <div class="auth-field"><label for="register-password">Create password</label><input class="form-control" id="register-password" name="password" type="password" minlength="8" autocomplete="new-password" placeholder="At least 8 characters" required></div>
                <div class="auth-field"><label for="register-confirm-password">Confirm password</label><input class="form-control" id="register-confirm-password" name="confirmPassword" type="password" minlength="8" autocomplete="new-password" placeholder="Enter your password again" required></div>
                <button class="auth-submit" type="submit">Create account ${icon("arrowRight", { size: 16 })}</button>
              </form>
              <p class="auth-switch">Already have an account? <button type="button" data-auth-mode="login">Sign in</button></p>
            ` : `
              <form id="login-form" class="auth-form">
                <div class="auth-field"><label for="login-email">Email address</label><input class="form-control" id="login-email" name="email" type="email" maxlength="120" autocomplete="username" placeholder="name@example.com" required></div>
                <div class="auth-field"><label for="login-password">Password</label><input class="form-control" id="login-password" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" required></div>
                <button class="auth-submit" type="submit">Sign in ${icon("arrowRight", { size: 16 })}</button>
              </form>
              <div class="auth-divider"><span>New to BluePlate</span></div>
              <button class="auth-create-button" type="button" data-auth-mode="register">Create an account ${icon("arrowRight", { size: 16 })}</button>
            `}
            <p class="auth-local-note">${icon("shieldCheck", { size: 16 })} <span>Each account stores its own cart, favourites, and order history in this browser.</span></p>
          </div>
          <div class="auth-footer">© 2026 BluePlate</div>
        </div>
      </section>
    </main>`;
}
