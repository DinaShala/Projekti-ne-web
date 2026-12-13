let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCount() {
    const count = document.querySelector('.cart-count');
    count.textContent = cart.length;
}

function addToCart(item) {
    cart.push(item);
    saveCart();
    updateCount();
}

updateCount();

const addButtons = document.querySelectorAll('.card .btn.small');

    addButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const card = button.closest('.card');
        const name = card.querySelector('h3').textContent;
        const price = parseFloat(card.querySelector('.price').textContent.replace('€', ''));
       
        addToCart({ name: name, price: price});
    });
});


function renderCart() {
    const list = document.getElementById('cart-items');

    if (!list) {
        return;
    }

    const empty = document.getElementById('cart-empty');
    const totalText = document.getElementById('total');

    list.innerHTML = '';
    let total = 0;

    cart.forEach(function (item, index) {
        total = total + item.price;

    let details = '';
    if (item.size) {
        details = item.size + ' · ' + item.milk;
    }
    
    if (item.extras && item.extras.length > 0) {
         details = details + ' · ' + item.extras.join(', ');
        }

    list.innerHTML += `
        <div class="cart-item">
           <span>${item.name}<small>${details}</small></span>
            <span>${item.price.toFixed(2)}€</span>
            <button class="remove" onclick="removeFromCart(${index})">✕</button>
            </div>
        `;
    });

    totalText.textContent = total.toFixed(2) + '€';

    if (cart.length === 0) {
        empty.style.display = 'block';
    } else {
        empty.style.display = 'none';
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCount();
    renderCart();
}

renderCart();