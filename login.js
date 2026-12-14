const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const toggle = document.getElementById("toggle");
const password = document.getElementById("password");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const pass = password.value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(function (u) {
    return u.email === email;
  });

  if (!user) {
    message.textContent = "Ky email nuk është i regjistruar. Ju lutem krijoni një llogari.";
    message.style.color = "red";
    return;
  }
  if (user.password !== pass) {
    message.textContent = "Fjalëkalimi është gabim!";
    message.style.color = "red";
    return;
  }

  localStorage.setItem("currentUser", email);
  message.textContent = "U kyçe me sukses! 🍓";
  message.style.color = "green";

  setTimeout(function () {
    window.location.href = "cart.html";
  }, 1000);
});

toggle.addEventListener("click", function () {
  const hidden = password.type === "password";
  password.type = hidden ? "text" : "password";
  toggle.textContent = hidden ? "Hide" : "Show";
});