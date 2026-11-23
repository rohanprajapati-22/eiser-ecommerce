import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  getAdminProducts,
  addProduct,
  uploadProductImage,
  updateProduct,
  deleteProduct,
} from "../../services/adminProductService";

import ProductForm from "./ProductForm";
import { getImageUrl } from "../../utils/imageHelper";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const IMAGE_BASE_URL = process.env.REACT_APP_API_URL.replace(/\/api\/?$/, "");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProducts = async () => {
    try {
      const data = await getAdminProducts();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast.error("Unable to load products.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setShowForm(true);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddProduct = async (productData) => {
    try {
      let imageUrl = productData.imageUrl;

      // Step 1: Upload image
      if (productData.imageFile) {
        console.log("Uploading image...");

        const uploadResponse = await uploadProductImage(productData.imageFile);

        imageUrl = uploadResponse.imageUrl;

        console.log("Image uploaded:", imageUrl);
      }

      // Step 2: Prepare product data
      const { imageFile, ...productDetails } = productData;

      const finalProduct = {
        ...productDetails,
        imageUrl: imageUrl,
      };

      console.log("Product data:", finalProduct);

      // Step 3: Save product
      const response = await addProduct(finalProduct);

      console.log("Product saved:", response);

      toast.success("Product added successfully!");

      setShowForm(false);
      fetchProducts();
    } catch (error) {
      console.error("Complete error:", error);
      console.error("Status:", error.response?.status);
      console.error("API response:", error.response?.data);

      toast.error("Failed to add product. Check browser console.");
    }
  };

  const handleUpdateProduct = async (productData) => {
    try {
      let imageUrl = productData.imageUrl;

      // Upload new image only if admin selected one
      if (productData.imageFile) {
        const uploadResponse = await uploadProductImage(productData.imageFile);

        imageUrl = uploadResponse.imageUrl;
      }

      const { imageFile, ...productDetails } = productData;

      await updateProduct(selectedProduct.id, {
        ...productDetails,
        imageUrl: imageUrl,
      });

      toast.success("Product updated successfully!");

      setShowForm(false);
      setSelectedProduct(null);

      fetchProducts();
    } catch (error) {
      console.error("Update Product Error:", error);
      toast.error("Failed to update product.");
    }
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setDeleteDialogOpen(true);
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setProductToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;

    try {
      setDeleting(true);

      await deleteProduct(productToDelete.id);

      toast.success("Product deleted successfully!");

      setDeleteDialogOpen(false);
      setProductToDelete(null);

      await fetchProducts();
    } catch (error) {
      console.error("Delete Product Error:", error);
      toast.error(error.response?.data || "Failed to delete product.");
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <h4>Loading products...</h4>;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Manage Products</h3>

        {!showForm && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            + Add Product
          </button>
        )}
      </div>

      {showForm ? (
        <ProductForm
          product={selectedProduct}
          onSave={selectedProduct ? handleUpdateProduct : handleAddProduct}
          onCancel={() => {
            setShowForm(false);
            setSelectedProduct(null);
          }}
        />
      ) : (
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="mb-3">Total Products: {products.length}</div>

            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center">
                        No products found.
                      </td>
                    </tr>
                  ) : (
                    products.map((product) => (
                      <tr key={product.id}>
                        <td>
                          {product.imageUrl ? (
                            <img
                              src={getImageUrl(product.imageUrl)}
                              alt={product.name}
                              width="60"
                              height="60"
                              style={{ objectFit: "cover" }}
                            />
                          ) : (
                            "No image"
                          )}
                        </td>

                        <td>{product.name}</td>

                        <td>{product.category?.name || "N/A"}</td>

                        <td>${Number(product.price).toFixed(2)}</td>

                        <td>{product.stockQuantity}</td>

                        <td>
                          <span
                            className={`badge ${
                              product.isActive ? "bg-success" : "bg-secondary"
                            }`}
                          >
                            {product.isActive ? "Active" : "Inactive"}
                          </span>
                        </td>
                        <td>
                          <button className="btn btn-primary" onClick={() => handleEditProduct(product)}>
                            Edit
                          </button>
                           <button
                          className="btn btn-danger"
                          onClick={() => handleDeleteClick(product)}
                        >
                          Delete
                        </button>
                        </td>
                       
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      {deleteDialogOpen && (
        <div className="delete-modal-overlay">
          <div className="delete-modal">
            <h3>Delete Product?</h3>

            <p>
              Are you sure you want to delete
              <strong> {productToDelete?.name}</strong>?
            </p>

            <p>This action cannot be undone.</p>

            <div className="delete-modal-actions">
              <button
                className="btn btn-secondary"
                onClick={handleDeleteCancel}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                className="btn btn-danger"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
