function escapeHTML(value) {
  if (value === null || value === undefined) {
    return "";
  }
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatCurrency(value) {
  const amount = Math.round(Number(value) || 0);
  return "₹" + amount;
}

function pluralize(count, singular, plural) {
  const pluralForm = plural || (singular + "s");
  return count + " " + (count === 1 ? singular : pluralForm);
}

function createId(prefix) {
  const tag = prefix || "BP";
  const randomDigits = Math.floor(100 + Math.random() * 900);
  return tag + Date.now().toString(36).toUpperCase() + randomDigits;
}

function validateEmail(email) {
  const re = /^[a-zA-Z0-9_.+-]+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
  return re.test(String(email || "").trim().toLowerCase());
}

function validatePhone(phone) {
  const cleaned = String(phone || "").trim();
  if (!/^[0-9+\-\s()]{8,16}$/.test(cleaned)) {
    return false;
  }
  const digitCount = cleaned.replace(/\D/g, "").length;
  return digitCount >= 8 && digitCount <= 15;
}

function validatePincode(pincode) {
  const re = /^[0-9]{6}$/;
  return re.test(String(pincode || "").trim());
}

function formatOrderDate(dateInput) {
  const date = new Date(dateInput);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const period = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  if (hours === 0) hours = 12;
  return day + " " + month + " " + year + ", " + hours + ":" + minutes + " " + period;
}

function getDisplayNameFromEmail(email) {
  const prefix = String(email || "").split("@")[0];
  const cleaned = prefix.replace(/[._-]+/g, " ").trim();
  if (!cleaned) return "Guest";
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}