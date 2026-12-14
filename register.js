const form = document.querySelector("form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const inputs = form.querySelectorAll("input");
  const user = {};

  inputs.forEach(function (input) {
    const key = input.id || input.name || input.type;
    user[key] = input.value;
  });

  const users = JSON.parse(localStorage.getItem("users")) || [];
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", user.email);

  window.location.href = "cart.html";
});

document.querySelectorAll("button[type='button']").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const input = btn.parentElement.querySelector("input[type='password'], input[type='text']");
    if (input) {
      input.type = input.type === "password" ? "text" : "password";
    }
  });
});