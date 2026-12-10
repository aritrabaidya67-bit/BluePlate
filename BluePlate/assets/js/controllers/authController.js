function renderAuthPage(mode) {
  $("body").addClass("auth-active");
  $("#app").html(AuthScreen(mode || "login"));
}

function showAuthError(message) {
  $("#auth-message").text(message).stop(true, true).slideDown(150);
}

function bindAuthEvents() {
  $(document).on("click", "[data-auth-mode]", function () {
    renderAuthPage(String($(this).attr("data-auth-mode")));
  });

  $(document).on("submit", "#login-form", function (event) {
    event.preventDefault();
    const missingError = validateRequiredFields(["login-email", "login-password"]);
    if (missingError) {
      showAuthError(missingError);
      return;
    }

    try {
      const account = loginAccount({
        email: $("#login-email").val(),
        password: $("#login-password").val()
      });
      startApp();
      showToast("Signed in as " + account.name.split(" ")[0]);
    } catch (error) {
      showAuthError(error.message || "Could not sign in. Please try again.");
    }
  });

  $(document).on("submit", "#register-form", function (event) {
    event.preventDefault();
    const missingError = validateRequiredFields([
      "register-name",
      "register-email",
      "register-password",
      "register-confirm-password"
    ]);
    if (missingError) {
      showAuthError(missingError);
      return;
    }

    try {
      const account = registerAccount({
        name: $("#register-name").val(),
        email: $("#register-email").val(),
        phone: $("#register-phone").val(),
        password: $("#register-password").val(),
        confirmPassword: $("#register-confirm-password").val()
      });
      startApp();
      showToast("Account created for " + account.name.split(" ")[0]);
    } catch (error) {
      showAuthError(error.message || "Could not create your account. Please try again.");
    }
  });

  $(document).on("click", "[data-logout]", function () {
    if (!window.confirm("Sign out of BluePlate?")) return;
    logoutAccount();
    closeAllOverlays();
    renderAuthPage("login");
  });
}

