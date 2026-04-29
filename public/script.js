// Load cart from localStorage when page loads
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Load products
fetch("/products")
.then(res => res.json())
.then(data => {
    const productsDiv = document.getElementById("products");

    data.forEach(p => {
        productsDiv.innerHTML += `
            <div class="card">
                <img src="${p.img}" />
                <h3>${p.name}</h3>
                <p>₹${p.price}</p>
                <button onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
    });

    // Show cart on page load
    showCart();
});

// Add to cart
function addToCart(id) {
    fetch("/products")
    .then(res => res.json())
    .then(products => {
        const product = products.find(p => p.id === id);
        cart.push(product);

        // Save to localStorage
        localStorage.setItem("cart", JSON.stringify(cart));

        showCart();
    });
}

// Show cart + total
function showCart() {
    const cartList = document.getElementById("cart");
    const totalText = document.getElementById("total");

    cartList.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        cartList.innerHTML += `
            <li>
                ${item.name} - ₹${item.price}
                <button onclick="removeItem(${index})">❌</button>
            </li>
        `;
    });

    totalText.innerText = "Total: ₹" + total;
}

// Remove item
function removeItem(index) {
    cart.splice(index, 1);

    // Update localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    showCart();
}