const express = require('express');
const Product = require("./models/Product");


require("dotenv").config();

const connectDB = require("./config/db");
connectDB();


const app = express();
app.use(express.json());
const PORT = process.env.PORT || 5000;

// Auth routes
app.use("/api/auth", require("./routes/authRoute"));
app.use("/api/products", require("./routes/productRoute"));
app.use("/api/todos", require("./routes/todoRoutes"));



// Create a new product
app.post('/products', (req, res) => {
    const { name, price, description } = req.body;

    if (!name||!price){
        return res.status(400).json({ error: 'Name and price are required' });
    }

    const newProduct = {
        id: uuidv4(),
        name,
        price,
        description: description || ''
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
});

// Get all products
app.get('/products', (req, res) => {
    res.json(products);
});

// Get a product by ID
app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);

    if (!product){
        return res.status(404).json({ error: "Product not found"});
    }

    res.json(product);
});

// Update a product
app.put('/products/:id', (req, res) => {
    const productIndex = products.findIndex(p => p.id === req.params.id);

    if( productIndex === -1 ){
        return res.status(404).json({ error: "Product not found"});
    }

    const { name, price, description } = req.body;

    products[productIndex] = {
        ...products[productIndex],
        name: name ?? products[productIndex].name,
        price: price ?? products[productIndex].price,
        description: description ?? products[productIndex].description
    };

    res.json(products[productIndex]);
});

// Delete a product
app.delete('/products/:id', (req, res) => {
    const productIndex = products.findIndex(p => p.id === req.params.id);

    if( productIndex === -1 ){
        return res.status(404).json({ error: "Product not found"});
    }

    const deletedProduct = products.splice(productIndex, 1);
    res.json(deletedProduct[0]);
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
