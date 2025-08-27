function showSignup() {
  document.getElementById("login-page").classList.add("hidden");
  document.getElementById("signup-page").classList.remove("hidden");
  document.getElementById("dashboard-page").classList.add("hidden");
}

function showLogin() {
  document.getElementById("signup-page").classList.add("hidden");
  document.getElementById("login-page").classList.remove("hidden");
  document.getElementById("dashboard-page").classList.add("hidden");
}

function showDashboard() {
  document.getElementById("login-page").classList.add("hidden");
  document.getElementById("signup-page").classList.add("hidden");
  document.getElementById("dashboard-page").classList.remove("hidden");

  // Generate QR Code for customer page
  document.getElementById("qrcode").innerHTML = ""; // clear previous QR
  new QRCode(document.getElementById("qrcode"), {
    text: "https://yourusername.github.io/customer.html", // replace with your hosted customer page
    width: 200,
    height: 200
  });
}

// When shopkeeper signs up, directly generate QR
function generateQR() {
  document.getElementById("signup-page").classList.add("hidden");
  document.getElementById("dashboard-page").classList.remove("hidden");

  // Generate QR Code for customer page
  document.getElementById("qrcode").innerHTML = ""; // clear previous QR
  new QRCode(document.getElementById("qrcode"), {
    text: "https://yourusername.github.io/customer.html", // replace with your hosted customer page
    width: 200,
    height: 200
  });
}