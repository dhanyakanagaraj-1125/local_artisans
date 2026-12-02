
import Product from "../model/Product.js";

// Sanitize product input
const sanitizeProduct = (data) => {
    return {
        name: String(data.name || "").trim(),
        description: String(data.description || "").trim(),
        price: Number(data.price),
        category: String(data.category || "").trim(),
        image: String(data.image || "").trim()
    };
};

// GET all products
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// POST - Add product
export const addProduct = async (req, res) => {
    try {
        const productData = sanitizeProduct(req.body);

        if (
            !productData.name ||
            !productData.description ||
            !productData.category ||
            !Number.isFinite(productData.price) ||
            productData.price <= 0
        ) {
            return res.status(400).json({
                message: "Please provide valid product details"
            });
        }

        const product = await Product.create(productData);

        res.status(201).json(product);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// GET one product
export const getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// PUT - Update product
export const updateProduct = async (req, res) => {
    try {
        const productData = sanitizeProduct(req.body);

        if (
            !productData.name ||
            !productData.description ||
            !productData.category ||
            !Number.isFinite(productData.price) ||
            productData.price <= 0
        ) {
            return res.status(400).json({
                message: "Please provide valid product details"
            });
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            { $set: productData },
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// DELETE product
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
