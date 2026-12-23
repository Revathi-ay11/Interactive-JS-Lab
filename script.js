"use strict";

const get = (id) => document.getElementById(id);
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
        showToast("Add an item before placing the order");
        return;
    }
    const total = get("total").textContent;
    cart.length = 0;
    renderCart();
    get("orderMessage").textContent = `✅ Order placed successfully! Total: ₹${total}`;
    get("orderMessage").hidden = false;
    showToast("Order placed successfully");
}

function clearCart() {
    cart.length = 0;
    get("orderMessage").hidden = true;
    renderCart();
}

// ---------- LAB DEMOS ----------
function showVariables() {
    var food = "Biryani";      // function scope
    let quantity = 2;          // block scope
    const price = 150;         // cannot be reassigned
    get("variableOutput").textContent =
        `var food = ${food}, let quantity = ${quantity}, const price = ₹${price}`;
}

function showFunctions() {
    function declared() { return "Declaration"; }
    const expression = function () { return "Expression"; };
    const arrow = () => "Arrow";
    get("functionOutput").textContent =
        `${declared()}, ${expression()} and ${arrow()} functions ran.`;
}

const showEvent = (text) => { get("eventOutput").textContent = text; };
function inlineEvent() { showEvent("Inline event ran."); }

get("propertyButton").onclick = () => showEvent("DOM property event ran.");

const listener = () => showEvent("Listener is active.");
get("listenerButton").addEventListener("click", listener);
get("removeButton").addEventListener("click", () => {
    get("listenerButton").removeEventListener("click", listener);
    showEvent("Listener removed.");
});

get("programButton").addEventListener("click", () => get("propertyButton").click());

document.addEventListener("greet", (e) => showEvent(e.detail));
get("customButton").addEventListener("click", () =>
    document.dispatchEvent(new CustomEvent("greet", { detail: "Custom event received." })));

get("demoForm").addEventListener("submit", (e) => {
    e.preventDefault();
    showEvent(`Welcome, ${get("studentName").value.trim() || "student"}!`);
});

function showAlert() { alert("Welcome to Campus Canteen!"); }
function showConfirm() { confirm("Do you want to continue?"); }
function showPrompt() { prompt("Enter your name:"); }
function consoleDemo() { console.log("Cart:", cart); console.table(cart); }

renderCart();