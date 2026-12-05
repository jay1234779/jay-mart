const products = [
    {id:1, name:"Wireless Headphones", price:999, category:"Electronics", image:"https://placehold.co/300x200?text=Headphones"},
    {id:2, name:"Smart Watch", price:1499, category:"Electronics", image:"https://placehold.co/300x200?text=Smart+Watch"},
    {id:3, name:"Running Shoes", price:1299, category:"Fashion", image:"https://placehold.co/300x200?text=Shoes"},
    {id:4, name:"Men T-Shirt", price:499, category:"Fashion", image:"https://placehold.co/300x200?text=T-Shirt"},
    {id:5, name:"Table Lamp", price:799, category:"Home", image:"https://placehold.co/300x200?text=Lamp"},
    {id:6, name:"Face Wash", price:199, category:"Beauty", image:"https://placehold.co/300x200?text=Face+Wash"},
    {id:7, name:"Study Book", price:299, category:"Books", image:"https://placehold.co/300x200?text=Book"},
    {id:8, name:"Bluetooth Speaker", price:899, category:"Electronics", image:"https://placehold.co/300x200?text=Speaker"}
];

let cart = [];

function displayProducts(list) {
    const container = document.getElementById("productList");
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    list.forEach(product => {
        container.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <p class="price">₹${product.price}</p>
                <button onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...product, quantity:1});
    }

    updateCart();
    alert("Product added to cart!");
}

function updateCart() {
    document.getElementById("cartCount").innerText =
        cart.reduce((sum, item) => sum + item.quantity, 0);

    const container = document.getElementById("cartItems");
    container.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;

        container.innerHTML += `
            <div class="cart-item">
                <span>${item.name} × ${item.quantity}</span>
                <span>₹${item.price * item.quantity}</span>
                <button onclick="removeItem(${item.id})">Remove</button>
            </div>
        `;
    });

    document.getElementById("cartTotal").innerText = "Total: ₹" + total;
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function showCart() {
    document.getElementById("cartSection").style.display = "block";
    document.getElementById("cartSection").scrollIntoView();
}

function closeCart() {
    document.getElementById("cartSection").style.display = "none";
}

function filterProducts(category) {
    if (category === "All") {
        displayProducts(products);
    } else {
        displayProducts(products.filter(p => p.category === category));
    }
}

function searchProducts() {
    const search = document.getElementById("searchInput").value.toLowerCase();

    const result = products.filter(p =>
        p.name.toLowerCase().includes(search) ||
        p.category.toLowerCase().includes(search)
    );

    displayProducts(result);
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("This is a demo checkout. Real orders will be enabled after Firebase setup.");
}

displayProducts(products);
updateCart();