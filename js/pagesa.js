const payBtn = document.getElementById('pay-btn');
const checkout = document.getElementById('checkout');
const cardFields = document.getElementById('card-fields');
const errorText = document.getElementById('checkout-error');
const success = document.getElementById('success');

payBtn.addEventListener('click', function (){
    if (cart.length === 0){
        alert('Shporta është bosh!');
        return;
    }
     if (!localStorage.getItem('currentUser')) {
    
    if (confirm('❗Ju lutemi sigurohuni që jeni kyçur në llogarinë tuaj, në mënyrë që të vazhdoni me pagesën. Nëse nuk keni llogari, mund ta krijoni shpejt. Klikoni OK për të vazhduar.')) {
        window.location.href = 'login.html';
        }
        return;
    }

    checkout.hidden = false;
    payBtn.style.display = 'none';
});

document.querySelectorAll('input[name="payment"]').forEach(function (radio){
    radio.addEventListener('change', function (){
        cardFields.hidden = (radio.value !== 'card');
    });
});

checkout.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('c-name').value.trim();
    const address = document.getElementById('c-address').value.trim();
    const phone = document.getElementById('c-phone').value.trim();
    const payment = document.querySelector('input[name="payment"]:checked').value;

    if (name === '' || address === '' || phone === '') {
        errorText.textContent = 'Ju lutem plotësoni emrin, adresën dhe nr.telefonit.';
        return;
    }

    if (payment === 'card') {
        const card = document.getElementById('c-card').value.replaceAll(' ', '');
        const exp = document.getElementById('c-exp').value;
        const cvv = document.getElementById('c-cvv').value;

    if (card.length !== 16 || isNaN(card)) {
            errorText.textContent = 'Numri i kartës duhet të ketë 16 shifra.';
            return;
        }
    if (exp.length !== 5 || exp[2] !== '/') {
         errorText.textContent = 'Data duhet të jetë në formatin MM/YY.';
        return;
        }
    if (cvv.length !== 3 || isNaN(cvv)) {
        errorText.textContent = 'CVV duhet të ketë 3 shifra.';
        return;
        }
    }    

    cart = [];
    saveCart();
    updateCount();
    renderCart();
    
    checkout.hidden = true;
    document.querySelector('.summary').style.display = 'none';
    document.getElementById('cart-empty').style.display = 'none';
    document.querySelector('.continue').style.display = 'none';
    success.hidden = false;

});