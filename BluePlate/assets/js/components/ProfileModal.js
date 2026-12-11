function ProfileModal() {
  return `
    <div class="bp-modal-backdrop" id="profileModal" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="profileModalTitle" style="display: none;">
      <div class="bp-modal-dialog">
        <div class="card bp-surface border bp-hairline rounded-4 shadow overflow-hidden">
          <div class="d-flex align-items-start justify-content-between gap-3 p-4 pb-3 border-bottom bp-hairline">
            <div>
              <span class="d-block small fw-medium bp-muted mb-1">Account settings</span>
              <h2 class="bp-display h2 fw-medium mb-0" id="profileModalTitle">Profile</h2>
            </div>
            <button type="button" class="btn-close" data-close-modal="profileModal" aria-label="Close"></button>
          </div>
          <div class="p-4">
            <div class="d-flex align-items-center justify-content-between gap-2 mb-3 p-3 border bp-hairline rounded-3 bp-page-bg">
              <span class="small bp-muted">Signed in as</span>
              <strong class="small fw-medium text-break" id="profile-account-email"></strong>
            </div>
            <div class="alert alert-danger py-2 px-3 small mb-3" id="profile-error" role="alert" style="display: none;"></div>
            <form id="profile-form" novalidate>
              <div class="row mb-3">
                <label class="col-sm-4 col-form-label small fw-medium" for="profile-name">Full name</label>
                <div class="col-sm-8">
                  <input class="form-control bp-surface" id="profile-name" name="name" maxlength="70" autocomplete="name" required>
                </div>
              </div>
              <div class="row mb-3">
                <label class="col-sm-4 col-form-label small fw-medium" for="profile-phone">Phone</label>
                <div class="col-sm-8">
                  <input class="form-control bp-surface" id="profile-phone" name="phone" type="tel" maxlength="16" autocomplete="tel" required>
                </div>
              </div>
              <div class="row mb-3">
                <label class="col-sm-4 col-form-label small fw-medium" for="profile-address">Address</label>
                <div class="col-sm-8">
                  <textarea class="form-control bp-surface" id="profile-address" name="address" rows="2" maxlength="240" autocomplete="street-address" required></textarea>
                </div>
              </div>
              <div class="row mb-3">
                <label class="col-sm-4 col-form-label small fw-medium" for="profile-city">City</label>
                <div class="col-sm-8">
                  <input class="form-control bp-surface" id="profile-city" name="city" maxlength="60" autocomplete="address-level2" required>
                </div>
              </div>
              <div class="row mb-3">
                <label class="col-sm-4 col-form-label small fw-medium" for="profile-pincode">PIN code</label>
                <div class="col-sm-8">
                  <input class="form-control bp-surface" id="profile-pincode" name="pincode" maxlength="6" autocomplete="postal-code" required>
                </div>
              </div>
              <button class="btn btn-primary w-100 d-flex align-items-center justify-content-between fw-medium py-2 px-3" type="submit">Save details ${icon("arrowRight", { size: 16 })}</button>
            </form>
            <button class="btn btn-outline-danger w-100 mt-3" type="button" data-logout>Sign out</button>
          </div>
        </div>
      </div>
    </div>`;
}