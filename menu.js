const modal = document.getElementById("menuModal");
const title = document.getElementById("menuModalTitle");
const description = document.getElementById("menuModalDesc");
const totalEl = document.getElementById("menuModalTotal");
const toast = document.getElementById("menuToast");

const cancelBtn = document.getElementById("menuModalCancel");
const confirmBtn = document.getElementById("menuModalConfirm");

const cartCount = document.getElementById("cartCount");

let current = {
    name: "",
    base: 0
};

function euro(price) {
    return price.toFixed(2) + "€";
}

function calcTotal() {
    const size = modal.querySelector('input[name="size"]:checked');

    let total = current.base;

    if (size) {
        total += Number(size.dataset.price);
    }

    modal.querySelectorAll('input[name="extras"]:checked').forEach(function(extra) {
        total += Number(extra.dataset.price);
    });

    return total;
}

function updateTotal() {
    totalEl.textContent = euro(calcTotal());
}

function openModal(card) {

    current.name = card.querySelector("h3").textContent;

    const priceText = card.querySelector(".price").textContent;

    current.base = parseFloat(priceText.replace("€", "").trim());

    title.textContent = current.name;
    description.textContent = "Choose your options for " + current.name;

    modal.querySelector('input[name="milk"][value="With lactose"]').checked = true;

    modal.querySelector('input[name="size"][value="Medium"]').checked = true;

    modal.querySelectorAll('input[name="extras"]').forEach(function(extra) {
        extra.checked = false;
    });

    updateTotal();

    modal.hidden = false;
    modal.style.display = "flex";
}

function closeModal() {
    modal.hidden = true;
    modal.style.display = "none";
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function() {
        toast.classList.remove("show");
    }, 1800);
}

function updateCartCount() {
    let basket = [];

    try {
        basket = JSON.parse(localStorage.getItem("basket")) || [];
    } catch(error) {
        basket = [];
    }

    cartCount.textContent = basket.length;
}

document.querySelectorAll(".add-to-cart").forEach(function(button) {

    button.addEventListener("click", function() {

        const card = button.closest(".card");

        if (card) {
            openModal(card);
        }

    });

});

modal.addEventListener("change", updateTotal);

cancelBtn.addEventListener("click", closeModal);

modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        closeModal();
    }

});

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && !modal.hidden) {
        closeModal();
    }

});

confirmBtn.addEventListener("click", function() {

    const extras = [];

    modal.querySelectorAll('input[name="extras"]:checked').forEach(function(extra) {
        extras.push(extra.value);
    });

    const selectedSize = modal.querySelector('input[name="size"]:checked');
    const selectedMilk = modal.querySelector('input[name="milk"]:checked');

    if (!selectedSize || !selectedMilk) {
        return;
    }

    const item = {
        name: current.name,
        size: selectedSize.value,
        milk: selectedMilk.value,
        extras: extras,
        price: calcTotal()
    };

    let basket = [];

    try {
        basket = JSON.parse(localStorage.getItem("basket")) || [];
    } catch(error) {
        basket = [];
    }

    basket.push(item);

    localStorage.setItem("basket", JSON.stringify(basket));

    updateCartCount();

    closeModal();

    showToast("Added " + item.name + " to basket!");

});
updateCartCount();


