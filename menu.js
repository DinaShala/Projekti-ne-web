const buttons = document.querySelectorAll(".add-to-cart");
const cartCount = document.querySelector(".cart-count");

let cart= JSON.parse(localStorage.getItem("cart")) || [];

function updateCount() {
    if(cartCount){
        cartCount.textContent = cart.length;
    }
}

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        const card = button.closest(".card");

        const product={
            name: card.querySelector("h3").textContent,
            price: parseFloat(card.querySelector(".price").textContent)
        };

        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCount();
    });
});

updateCount();