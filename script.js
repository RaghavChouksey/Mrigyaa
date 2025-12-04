let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
}

if (document.getElementById("cart")) {
    let box = document.getElementById("cart");

    if (cart.length === 0) {
        box.innerHTML = "<h3 style='text-align:center;'>Your cart is empty!</h3>";
    } else {
        let html = "<ul>";
        cart.forEach(item => {
            html += `<li style='font-size:20px; padding:10px;'>${item.name} - ₹${item.price}</li>`;
        });
        html += "</ul>";
        box.innerHTML = html;
    }
}
