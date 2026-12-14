const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const name = document.getElementById("name");
const surname = document.getElementById("surname");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const toggle = document.getElementById("toggle");
const message = document.getElementById("message");

toggle.addEventListener("click", function() {

    if (password.type === "password") {
        password.type = "text";
        toggle.textContent = "Hide";
    } else {
        password.type = "password";
        toggle.textContent = "Show";
    }

});

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    if (emailValue === "" || passwordValue === "") {

        message.textContent = "Ju lutem plotësoni të gjitha fushat!";
        message.style.color = "red";

  } else {

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(function(u) {
        return u.email === emailValue.toLowerCase() && u.password === passwordValue;
    });

    localStorage.setItem("currentUser", JSON.stringify({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone
    }));

    message.textContent = "U kyçe me sukses! Po të çojmë te pagesa...";
    message.style.color = "green";

    setTimeout(function() {
        window.location.href = "pagesa.js";
    }, 1000);

}

});


