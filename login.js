const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  window.location.href = "cart.html";
});

const toggle = document.getElementById("toggle");
const password = document.getElementById("password");

toggle.addEventListener("click", function () {
  password.type = password.type === "password" ? "text" : "password";
});


