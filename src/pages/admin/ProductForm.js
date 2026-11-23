import React, { useEffect, useState } from "react";
import { getCategories } from "../../services/categoryService";

const ProductForm = ({ onSave, onCancel, product }) => {

    const [categories, setCategories] = useState([]);
    const [loadingCategories, setLoadingCategories] = useState(true);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        stockQuantity: "",
        categoryId: "",
        imageUrl: "",
        isActive: true,
        isFeatured: false,
        isNew: false,
        isInspired: false
    });

    // Load categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await getCategories();
                setCategories(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Error loading categories:", error);
            } finally {
                setLoadingCategories(false);
            }
        };

        fetchCategories();
    }, []);

    // Fill form when editing an existing product
    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || "",
                description: product.description || "",
                price: product.price ?? "",
                stockQuantity: product.stockQuantity ?? "",
                categoryId: product.categoryId || "",
                imageUrl: product.imageUrl || "",
                isActive: product.isActive ?? true,
                isFeatured: product.isFeatured ?? false,
                isNew: product.isNew ?? false,
                isInspired: product.isInspired ?? false
            });
        }
    }, [product]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onSave({
            ...(product ? { id: product.id } : {}),
            ...formData,
            price: Number(formData.price),
            stockQuantity: Number(formData.stockQuantity),
            categoryId: Number(formData.categoryId)
        });
    };

    return (
        <div className="card shadow-sm">
            <div className="card-body">

                <h4 className="mb-4">
                    {product ? "Edit Product" : "Add New Product"}
                </h4>

                <form onSubmit={handleSubmit}>

                    {/* Product Name */}
                    <div className="mb-3">
                        <label className="form-label">Product Name</label>
                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            maxLength="150"
                        />
                    </div>

                    {/* Description */}
                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea
                            name="description"
                            className="form-control"
                            rows="3"
                            value={formData.description}
                            onChange={handleChange}
                            maxLength="1000"
                        />
                    </div>

                    <div className="row">

                        {/* Price */}
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Price ($)</label>
                            <input
                                type="number"
                                name="price"
                                className="form-control"
                                value={formData.price}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                                required
                            />
                        </div>

                        {/* Stock */}
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Stock Quantity</label>
                            <input
                                type="number"
                                name="stockQuantity"
                                className="form-control"
                                value={formData.stockQuantity}
                                onChange={handleChange}
                                min="0"
                                required
                            />
                        </div>

                    </div>

                    {/* Category */}
                    <div className="mb-3">
                        <label className="form-label">Category</label>

                        <select
                            name="categoryId"
                            className="form-select"
                            value={formData.categoryId}
                            onChange={handleChange}
                            required
                            disabled={loadingCategories}
                        >
                            <option value="">
                                {loadingCategories
                                    ? "Loading categories..."
                                    : "Select Category"}
                            </option>

                            {categories.map((category) => (
                                <option
                                    key={category.id}
                                    value={category.id}
                                >
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Image Path */}
                    <div className="form-group">
                        <label>Product Image</label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                setFormData({
                                    ...formData,
                                    imageFile: e.target.files[0]
                                });
                            }}
                        />

                        {formData.imageFile && (
                            <img
                                src={URL.createObjectURL(formData.imageFile)}
                                alt="Preview"
                                width="120"
                                style={{ marginTop: "10px" }}
                            />
                        )}
                    </div>

                    {/* Image Preview */}
                    {formData.imageUrl && (
                        <div className="mb-3">
                            <label className="form-label">Image Preview</label>
                            <div>
                                <img
                                    src={formData.imageUrl}
                                    alt="Product Preview"
                                    style={{
                                        width: "120px",
                                        height: "120px",
                                        objectFit: "contain",
                                        border: "1px solid #ddd",
                                        padding: "5px"
                                    }}
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Product Options */}
                    <div className="mb-4">
                        <label className="form-label d-block">
                            Product Options
                        </label>

                        <div className="form-check">
                            <input
                                type="checkbox"
                                name="isActive"
                                className="form-check-input"
                                checked={formData.isActive}
                                onChange={handleChange}
                            />
                            <label className="form-check-label">Active</label>
                        </div>

                        <div className="form-check">
                            <input
                                type="checkbox"
                                name="isFeatured"
                                className="form-check-input"
                                checked={formData.isFeatured}
                                onChange={handleChange}
                            />
                            <label className="form-check-label">Featured</label>
                        </div>

                        <div className="form-check">
                            <input
                                type="checkbox"
                                name="isNew"
                                className="form-check-input"
                                checked={formData.isNew}
                                onChange={handleChange}
                            />
                            <label className="form-check-label">New Product</label>
                        </div>

                        <div className="form-check">
                            <input
                                type="checkbox"
                                name="isInspired"
                                className="form-check-input"
                                checked={formData.isInspired}
                                onChange={handleChange}
                            />
                            <label className="form-check-label">Inspired Product</label>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="d-flex gap-2">
                        <button
                            type="submit"
                            className="btn btn-primary"
                        >
                            {product ? "Update Product" : "Save Product"}
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default ProductForm;
