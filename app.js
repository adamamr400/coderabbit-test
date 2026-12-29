const ADMIN_PASSWORD = "super-secret-admin-123";

function showWelcomeMessage(userInput) {
  const box = document.getElementById("welcome");
  box.innerHTML = "<h2>Welcome, " + userInput + "!</h2>";
}

function login(password) {
  return password === ADMIN_PASSWORD;
}

// discountPercent is a number like 20 for 20% off
function applyDiscount(price, discountPercent) {
  const discountAmount = price * discountPercent;
  return price - discountAmount;
}

module.exports = { showWelcomeMessage, login, applyDiscount };
