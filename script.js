let selectedPizza = "";
let selectedPrice = 0;
const statusDiv = document.getElementById("status");

function selectPizza(name, price) {
    selectedPizza = name;
    selectedPrice = price;

    document.querySelectorAll(".pizza-card").forEach(card =>
        card.classList.remove("selected")
    );

    event.currentTarget.classList.add("selected");
    statusDiv.innerHTML = `🍕 Selected: ${name} (₹${price})`;
}

function startOrder() {
    if (!selectedPizza) {
        alert("Please select a pizza!");
        return;
    }

    searchPizza(() => {
        createOrder((id) => {
            payment(id, (success) => {
                if (success) {
                    statusDiv.innerHTML += "<br>🎉 Order Confirmed! Enjoy your Pizza 🍕";
                }
            });
        });
    });
}

function searchPizza(cb) {
    statusDiv.innerHTML += "<br>🔍 Searching...";
    setTimeout(cb, 1500);
}

function createOrder(cb) {
    statusDiv.innerHTML += "<br>🛒 Order Created";
    setTimeout(() => cb(Math.floor(Math.random()*100000)), 1500);
}

function payment(orderId, cb) {
    statusDiv.innerHTML += `<br>💳 Payment for Order ID: ${orderId}`;
    setTimeout(() => cb(true), 1500);
}
