const sessionAccounts = [];
let currentAccount = null;

function getCurrentAccount() {
  return currentAccount;
}

function findSessionAccount(email) {
  for (let i = 0; i < sessionAccounts.length; i++) {
    if (sessionAccounts[i].email === email) {
      return sessionAccounts[i];
    }
  }
  return null;
}

function registerAccount(details) {
  const name = String(details.name || "").trim();
  const email = String(details.email || "").trim().toLowerCase();
  const phone = String(details.phone || "").trim();
  const password = String(details.password || "");
  const confirmPassword = String(details.confirmPassword || "");

  if (name.length < 2) {
    throw new Error("Please enter your full name (at least 2 characters).");
  }
  if (!validateEmail(email)) {
    throw new Error("Please enter a valid email address.");
  }
  if (phone && !validatePhone(phone)) {
    throw new Error("Please enter a valid phone number.");
  }
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters long.");
  }
  if (password !== confirmPassword) {
    throw new Error("Passwords do not match.");
  }

  const existing = findSessionAccount(email);
  if (existing) {
    existing.name = name;
    existing.phone = phone;
  } else {
    sessionAccounts.push({ name: name, email: email, phone: phone });
  }

  currentAccount = { name: name, email: email, phone: phone };
  resetAppState(name, phone);
  return currentAccount;
}

function loginAccount(details) {
  const email = String(details.email || "").trim().toLowerCase();
  const password = String(details.password || "");

  if (!validateEmail(email)) {
    throw new Error("Please enter a valid email address.");
  }
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters long.");
  }

  const found = findSessionAccount(email);
  const displayName = found ? found.name : getDisplayNameFromEmail(email);
  const phone = found ? found.phone : "";

  currentAccount = { name: displayName, email: email, phone: phone };
  resetAppState(displayName, phone);
  return currentAccount;
}

function logoutAccount() {
  currentAccount = null;
  resetAppState("", "");
}

