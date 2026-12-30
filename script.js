"use strict";

const get = (id) => document.getElementById(id);
var canteenName = "RGUKT Canteen";
const cart = [];
let toastTimer;

function showToast(message) {
    const toast = get("toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// ---------- CART ----------
function addToCart(name, price) {
    const item = cart.find((i) => i.name === name);
    const picture = document.querySelector(`.food-card img[alt="${name}"]`);

    if (item) item.quantity++;
    else cart.push({ name, price, quantity: 1, image: picture.src });

    const button = picture.parentElement.querySelector("button");
    button.textContent = "Added ✓";
    button.classList.add("added");
    setTimeout(() => {
        button.textContent = "Add to Cart";
        button.classList.remove("added");
    }, 1200);

    get("orderMessage").hidden = true;
    showToast(`${name} added to cart`);
    renderCart();
    console.log("Added:", name, "Cart:", cart);
}

function changeQuantity(index, step) {
    cart[index].quantity += step;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    renderCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    renderCart();
}

function renderCart() {
    get("cartItems").innerHTML = cart.length === 0
        ? "<p>Your cart is empty.</p>"
        : cart.map((item, i) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="info">
                    <strong>${item.name}</strong><br>
                    ₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}
                </div>
                <div>
                    <button onclick="changeQuantity(${i}, -1)">−</button>
                    <button onclick="changeQuantity(${i}, 1)">+</button>
                    <button class="clear-button" onclick="removeItem(${i})">Remove</button>
                </div>
            </div>`).join("");

    const subtotal = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const gst = subtotal * 0.05;
    const discount = subtotal * 0.10;

    get("subtotal").textContent = subtotal.toFixed(2);
    get("gst").textContent = gst.toFixed(2);
    get("discount").textContent = discount.toFixed(2);
    get("total").textContent = (subtotal + gst - discount).toFixed(2);
    get("cartCount").textContent = cart.reduce((sum, i) => sum + i.quantity, 0);
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    if (!confirm("Do you want to place this order?")) return;

    const customer = prompt("Enter your name:");
    if (!customer || !customer.trim()) {
        alert("Order not placed. Name is required.");
        return;
    }

    document.dispatchEvent(new CustomEvent("orderPlaced", {
        detail: { customer: customer.trim(), total: get("total").textContent }
    }));
}

document.addEventListener("orderPlaced", (event) => {
    const { customer, total } = event.detail;
    console.log(canteenName, "order:", customer, total);
    cart.length = 0;
    renderCart();
    get("orderMessage").textContent = `Order placed successfully, ${customer}! Total: ₹${total}`;
    get("orderMessage").hidden = false;
});

function clearCart() {
    cart.length = 0;
    get("orderMessage").hidden = true;
    renderCart();
}

renderCart();

// Library 1: Typewriter.js
new Typewriter("#typeText", { loop: true, delay: 60, deleteSpeed: 30 })
    .typeString("Welcome to RGUKT Canteen!").pauseFor(1200).deleteAll()
    .typeString("Order Your Favourite Food!").pauseFor(1200).deleteAll()
    .typeString("Fresh Food, Happy Campus!").pauseFor(1200).deleteAll()
    .start();

// Library 2: Particles.js
particlesJS("particles", {
    particles: {
        number: { value: 60 },
        color: { value: "#8d3030" },
        line_linked: { color: "#8d3030" },
        size: { value: 3 },
        move: { speed: 2 }
    },
    interactivity: {
        events: {
            onhover: { enable: true, mode: "repulse" },
            onclick: { enable: true, mode: "push" }
        }
    }
});

// Library 3: Vanilla Tilt.js
VanillaTilt.init(document.querySelectorAll(".food-card"), {
    max: 15, speed: 400, glare: true, "max-glare": 0.3
});
