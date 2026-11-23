import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

import {
  getCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} from "../../services/categoryService";

import "./AdminCategories.css";

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    isActive: true,
  });

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Fetch categories
  const fetchCategories = async () => {
    try {
      setLoading(true);

      const data = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error("Fetch Categories Error:", error);
      toast.error("Failed to load categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Open Add Form
  const handleAddClick = () => {
    setSelectedCategory(null);

    setFormData({
      name: "",
      description: "",
      isActive: true,
    });

    setShowForm(true);
  };

  // Open Edit Form
  const handleEditClick = (category) => {
    setSelectedCategory(category);

    setFormData({
      name: category.name || "",
      description: category.description || "",
      isActive: category.isActive ?? true,
    });

    setShowForm(true);
  };

  // Save Category
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedCategory) {
        await updateCategory(selectedCategory.id, formData);

        toast.success("Category updated successfully!");
      } else {
        await addCategory(formData);

        toast.success("Category added successfully!");
      }

      setShowForm(false);
      setSelectedCategory(null);

      await fetchCategories();
    } catch (error) {
      console.error("Save Category Error:", error);

      toast.error(
        error.response?.data?.message ||
          error.response?.data ||
          "Failed to save category.",
      );
    }
  };

  const handleDeleteClick = (category) => {
    setCategoryToDelete(category);
    setDeleteDialogOpen(true);
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setCategoryToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!categoryToDelete) return;

    try {
      setDeleting(true);

      await deleteCategory(categoryToDelete.id);

      toast.success("Category deleted successfully!");

      setDeleteDialogOpen(false);
      setCategoryToDelete(null);

      await fetchCategories();
    } catch (error) {
      console.error("Delete Category Error:", error);

      toast.error(
        error.response?.data?.message ||
          error.response?.data ||
          "Failed to delete category.",
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="admin-categories">
      <div className="admin-category-header">
        <h2>Category Management</h2>

        {!showForm && (
          <button className="category-add-btn" onClick={handleAddClick}>
            + Add Category
          </button>
        )}
      </div>

      {showForm ? (
        <div className="category-form-card">
          <h3>{selectedCategory ? "Edit Category" : "Add New Category"}</h3>

          <form onSubmit={handleSubmit}>
            <div className="category-form-group">
              <label>Category Name</label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter category name"
                required
                maxLength={150}
              />
            </div>

            <div className="category-form-group">
              <label>Description</label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter category description"
                rows="4"
              />
            </div>

            <div className="category-form-checkbox">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
              />

              <label>Active</label>
            </div>

            <div className="category-form-actions">
              <button
                type="button"
                className="category-cancel-btn"
                onClick={() => {
                  setShowForm(false);
                  setSelectedCategory(null);
                }}
              >
                Cancel
              </button>

              <button type="submit" className="category-save-btn">
                {selectedCategory ? "Update Category" : "Save Category"}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="category-table-card">
          {loading ? (
            <p>Loading categories...</p>
          ) : categories.length === 0 ? (
            <p>No categories found.</p>
          ) : (
            <table className="category-table">
              <thead>
                <tr>
                  <th>Sr. No.</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {categories.map((category, index) => (
                  <tr key={category.id}>
                    <td>{index + 1}</td>

                    <td>{category.name}</td>

                    <td>{category.description || "-"}</td>

                    <td>
                      <span
                        className={
                          category.isActive
                            ? "category-active"
                            : "category-inactive"
                        }
                      >
                        {category.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="category-edit-btn"
                        onClick={() => handleEditClick(category)}
                      >
                        Edit
                      </button>

                      <button
                        className="category-delete-btn"
                        onClick={() => handleDeleteClick(category)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {deleteDialogOpen && (
        <div className="category-modal-overlay">
          <div className="category-delete-modal">
            <h3>Delete Category?</h3>

            <p>
              Are you sure you want to delete
              <strong> {categoryToDelete?.name}</strong>?
            </p>

            <p>This action cannot be undone.</p>

            <div className="category-modal-actions">
              <button
                className="category-cancel-btn"
                onClick={handleDeleteCancel}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                className="category-delete-btn"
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

export default AdminCategories;
