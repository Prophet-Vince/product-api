const Product = require("../models/Product");

// CREATE PRODUCT
exports.createProduct = async (req, res) => {
    try {
    const { name, price, description } = req.body;

    if (!name || !price) {
        return res.status(400).json({ message: "Name and price are required" });
    }

    const product = await Product.create({
        name,
        price,
        description,
        imageUrl: req.file ? req.file.path : null, // CLOUDINARY URL
        createdBy: req.user.id,
    });

    res.status(201).json(product);
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
};

// GET ALL PRODUCTS
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find().populate("createdBy", "name email");
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE PRODUCT
exports.updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
    );

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
    } catch (error) {
    res.status(500).json({ message: error.message });
    }
};

// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
