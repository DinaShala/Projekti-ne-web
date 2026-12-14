const form = document.getElementById('registerForm');
const message = document.getElementById('message');

function setupToggle(buttonId,inputId) {
    const btn = document.getElementById(buttonId);
    const input = document.getElementById(inputId);

    btn.addEventListener('click', () => {
        const isHidden = input.type === 'password';
        input.type = isHidden ? 'text' : 'password';
        btn.textContent = isHidden ? 'Hide' : 'Show';
    });
}

setupToggle('togglePassword', 'password');
setupToggle('toggleConfirmPassword', 'confirmPassword');

function showMessage(text, isError) {
    message.textContent = text;
    message.style.color = isError ? '#c62828' : '#2e7d32';
}

const cartCount = document.getElementById('cartCount');
const cart = JSON.parse(localStorage.getItem('cart')) || [];
cartCount.textContent = cart.length;

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const phone = document.getElementById('phone').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password.length < 6) {
        showMessage('Fjalëkalimi duhet të ketë të paktën 6 karaktere.', true);
        return;
    }

    if (password !== confirmPassword) {
        showMessage('Fjalëkalimet nuk përputhen.', true);
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.some(u => u.email === email)) {
        showMessage('Ky email është i regjistruar tashmë.', true);
        return;
    }

     users.push({ firstName, lastName, email, phone, password });
    localStorage.setItem('users', JSON.stringify(users));

    showMessage('Llogaria u krijua me sukses! Po të çojmë te Login...', false);
    form.reset();

    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1500);
});