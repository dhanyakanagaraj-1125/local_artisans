
import React, { useState, useEffect } from "react";

import {
    getProducts,
    addProduct,
    updateProduct,
    deleteProduct
} from "../services/productApi";

function Products() {

    const [products, setProducts] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        image: ""
    });

    const [editId, setEditId] = useState(null);

    // GET - Display products
    const fetchProducts = async () => {
        try {
            const data = await getProducts();
            setProducts(data);
        } catch (error) {
            console.log(error);
            alert("Error fetching products");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // POST - Add / PUT - Update
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const productData = {
                name: formData.name.trim(),
                description: formData.description.trim(),
                price: Number(formData.price),
                category: formData.category.trim(),
                image: formData.image.trim()
            };

            if (
                !productData.name ||
                !productData.description ||
                !productData.category ||
                !Number.isFinite(productData.price) ||
                productData.price <= 0
            ) {
                alert("Please enter valid product details");
                return;
            }

            if (editId) {
                await updateProduct(editId, productData);
                alert("Product updated successfully");
            } else {
                await addProduct(productData);
                alert("Product added successfully");
            }

            setFormData({
                name: "",
                description: "",
                price: "",
                category: "",
                image: ""
            });

            setEditId(null);
            fetchProducts();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    // Edit product
    const handleEdit = (product) => {
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price,
            category: product.category,
            image: product.image || ""
        });

        setEditId(product._id);
    };

    // Cancel update
    const handleCancel = () => {
        setEditId(null);

        setFormData({
            name: "",
            description: "",
            price: "",
            category: "",
            image: ""
        });
    };

    // DELETE - Remove product
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this product?")) {
            return;
        }

        try {
            await deleteProduct(id);
            alert("Product deleted successfully");
            fetchProducts();
        } catch (error) {
            console.log(error);
            alert("Error deleting product");
        }
    };

    return (
        <div style={{ padding: "30px", fontFamily: "Arial" }}>

            <h1>Local Artisans Marketplace</h1>

            <h2>{editId ? "Update Product" : "Add New Product"}</h2>

            {/* ADD / UPDATE FORM */}
            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <textarea
                    name="description"
                    placeholder="Product Description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="price"
                    placeholder="Product Price"
                    value={formData.price}
                    onChange={handleChange}
                    min="0.01"
                    step="0.01"
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="category"
                    placeholder="Product Category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="url"
                    name="image"
                    placeholder="Product Image URL (optional)"
                    value={formData.image}
                    onChange={handleChange}
                />

                <br /><br />

                <button type="submit">
                    {editId ? "Update Product" : "Add Product"}
                </button>

                {editId && (
                    <button type="button" onClick={handleCancel}>
                        Cancel
                    </button>
                )}

            </form>

            <hr />

            {/* READ - PRODUCT LIST */}
            <h2>Available Products</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Category</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product) => (
                        <tr key={product._id}>
                            <td>{product.name}</td>
                            <td>{product.description}</td>
                            <td>₹{product.price}</td>
                            <td>{product.category}</td>

                            <td>
                                <button onClick={() => handleEdit(product)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(product._id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default Products;
