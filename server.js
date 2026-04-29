const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let cart = [];

// Sample products
const products = [
    { id: 1, name: "Laptop", price: 50000, img: "https://dellstatic.luroconnect.com/media/catalog/product/cache/74ae05ef3745aec30d7f5a287debd7f5/c/d/cda16250cto04rino-2.jpg" },
    { id: 2, name: "Phone", price: 20000, img: "https://i.pinimg.com/originals/f6/18/c5/f618c5708b35847745bdfc021cb5ec82.jpg?nii=t" },
    { id: 3, name: "Headphones", price: 2000, img: "https://trysonos.in/cdn/shop/files/product-img1_ba44c421-f0d8-488e-ae57-3c7aae7c7884.avif?v=1769060581&width=1600" },
    { id: 4, name: "Watch", price: 3000, img: "https://wenger.co.in/cdn/shop/files/LargeJPG-WRW_01-2031-103_PO_900x900.jpg?v=1757483423" }
];

// Get products
app.get("/products", (req, res) => {
    res.json(products);
});

// Add to cart
app.post("/add-to-cart", (req, res) => {
    const product = products.find(p => p.id === req.body.id);
    cart.push(product);
    res.json(cart);
});

// Get cart
app.get("/cart", (req, res) => {
    res.json(cart);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});