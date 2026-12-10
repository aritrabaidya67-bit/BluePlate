function ProfileModal() {
  return `
    <div class="bp-modal-backdrop" id="profileModal" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="profileModalTitle" style="display: none;">
      <div class="bp-modal-dialog">
        <div class="bp-modal-content checkout-modal">
          <div class="bp-modal-header">
            <div>
              <span class="drawer-kicker">Account settings</span>
              <h2 class="bp-modal-title" id="profileModalTitle">Profile</h2>
            </div>
            <button type="button" class="btn-close" data-close-modal="profileModal" aria-label="Close"></button>
          </div>
          <div class="bp-modal-body">
            <div class="profile-account-email">
              <span>Signed in as</span>
              <strong id="profile-account-email"></strong>
            </div>
            <div class="auth-message" id="profile-error" role="alert" style="display: none;"></div>
            <form id="profile-form" novalidate>
              <div class="row mb-3">
                <label class="col-sm-4 col-form-label form-label" for="profile-name">Full name</label>
                <div class="col-sm-8">
                  <input class="form-control" id="profile-name" name="name" maxlength="70" autocomplete="name" required>
                </div>
              </div>
              <div class="row mb-3">
                <label class="col-sm-4 col-form-label form-label" for="profile-phone">Phone</label>
                <div class="col-sm-8">
                  <input class="form-control" id="profile-phone" name="phone" type="tel" maxlength="16" autocomplete="tel" required>
                </div>
              </div>
              <div class="row mb-3">
                <label class="col-sm-4 col-form-label form-label" for="profile-address">Address</label>
                <div class="col-sm-8">
                  <textarea class="form-control" id="profile-address" name="address" rows="2" maxlength="240" autocomplete="street-address" required></textarea>
                </div>
              </div>
              <div class="row mb-3">
                <label class="col-sm-4 col-form-label form-label" for="profile-city">City</label>
                <div class="col-sm-8">
                  <input class="form-control" id="profile-city" name="city" maxlength="60" autocomplete="address-level2" required>
                </div>
              </div>
              <div class="row mb-3">
                <label class="col-sm-4 col-form-label form-label" for="profile-pincode">PIN code</label>
                <div class="col-sm-8">
                  <input class="form-control" id="profile-pincode" name="pincode" maxlength="6" autocomplete="postal-code" required>
                </div>
              </div>
              <button class="checkout-button w-100" type="submit">Save details ${icon("arrowRight", { size: 16 })}</button>
            </form>
            <button class="btn btn-outline-danger w-100 mt-3" type="button" data-logout>Sign out</button>
          </div>
        </div>
      </div>
    </div>`;
}
