import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    shortDescription: "",
    content: "",
    imageUrl: "",
    author: "",
    isPublished: false,
  });

  const [imageFile, setImageFile] = useState(null);

  const API_URL = process.env.REACT_APP_API_URL;
  const BASE_URL = API_URL.replace("/api", "");

  const fetchBlogs = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(`${API_URL}/Blogs`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBlogs(response.data);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Automatically generate slug from title
  const handleTitleChange = (e) => {
    const title = e.target.value;

    setFormData({
      ...formData,
      title,
      slug: title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-"),
    });
  };

  // Upload image
  const handleImageUpload = async () => {
    if (!imageFile) {
      return formData.imageUrl;
    }

    const token = localStorage.getItem("token");
    const uploadData = new FormData();

    uploadData.append("file", imageFile);

    const response = await axios.post(
      `${API_URL}/BlogImages/upload`,
      uploadData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    return response.data.imageUrl;
  };

  // Create blog
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      const uploadedImageUrl = await handleImageUpload();

      const blogData = {
        ...formData,
        imageUrl: uploadedImageUrl,
      };
      if (selectedBlog) {
        await axios.put(`${API_URL}/Blogs/${selectedBlog.id}`, blogData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Blog updated successfully!");
      } else {
        await axios.post(`${API_URL}/Blogs`, blogData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        alert("Blog created successfully!");
      }

      alert("Blog created successfully!");

      setFormData({
        title: "",
        slug: "",
        shortDescription: "",
        content: "",
        imageUrl: "",
        author: "",
        isPublished: false,
      });

      setImageFile(null);
      setSelectedBlog(null);
      setShowForm(false);

      await fetchBlogs();
    } catch (error) {
      console.error("Error creating blog:", error);

      alert(
        error.response?.data?.message ||
          error.response?.data ||
          "Failed to create blog.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (blog) => {
    setSelectedBlog(blog);

    setFormData({
      title: blog.title,
      slug: blog.slug,
      shortDescription: blog.shortDescription,
      content: blog.content,
      imageUrl: blog.imageUrl || "",
      author: blog.author,
      isPublished: blog.isPublished,
    });

    setImageFile(null);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.delete(`${API_URL}/Blogs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Blog deleted successfully!");

      await fetchBlogs();
    } catch (error) {
      console.error("Error deleting blog:", error);

      alert(
        error.response?.data?.message ||
          error.response?.data ||
          "Failed to delete blog.",
      );
    }
  };

  const handleTogglePublish = async (blog) => {
    try {
      const token = localStorage.getItem("token");

      const updatedBlog = {
        title: blog.title,
        slug: blog.slug,
        shortDescription: blog.shortDescription,
        content: blog.content,
        imageUrl: blog.imageUrl,
        author: blog.author,
        isPublished: !blog.isPublished,
      };

      await axios.put(`${API_URL}/Blogs/${blog.id}`, updatedBlog, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert(
        blog.isPublished
          ? "Blog unpublished successfully!"
          : "Blog published successfully!",
      );

      await fetchBlogs();
    } catch (error) {
      console.error("Error updating blog status:", error);

      alert(
        error.response?.data?.message ||
          error.response?.data ||
          "Failed to update blog status.",
      );
    }
  };

  return (
    <div className="container mt-5 mb-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Blog Management</h2>

        <button
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Close Form" : "Add New Blog"}
        </button>
      </div>

      {/* Create Blog Form */}
      {showForm && (
        <div className="card mb-4 shadow-sm">
          <div className="card-header">
            <h4 className="mb-0">
              {selectedBlog ? "Edit Blog" : "Create New Blog"}
            </h4>
          </div>

          <div className="card-body">
            <form onSubmit={handleSubmit}>
              {/* Title */}
              <div className="mb-3">
                <label className="form-label">Blog Title</label>

                <input
                  type="text"
                  name="title"
                  className="form-control"
                  value={formData.title}
                  onChange={handleTitleChange}
                  required
                />
              </div>

              {/* Slug */}
              <div className="mb-3">
                <label className="form-label">Slug</label>

                <input
                  type="text"
                  name="slug"
                  className="form-control"
                  value={formData.slug}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Short Description */}
              <div className="mb-3">
                <label className="form-label">Short Description</label>

                <textarea
                  name="shortDescription"
                  className="form-control"
                  rows="3"
                  value={formData.shortDescription}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Content */}
              <div className="mb-3">
                <label className="form-label">Blog Content</label>

                <textarea
                  name="content"
                  className="form-control"
                  rows="6"
                  value={formData.content}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Author */}
              <div className="mb-3">
                <label className="form-label">Author</label>

                <input
                  type="text"
                  name="author"
                  className="form-control"
                  value={formData.author}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Image */}
              <div className="mb-3">
                <label className="form-label">Blog Image</label>

                <input
                  type="file"
                  className="form-control"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => setImageFile(e.target.files[0])}
                />
              </div>

              {/* Image Preview */}
              {imageFile && (
                <div className="mb-3">
                  <img
                    src={URL.createObjectURL(imageFile)}
                    alt="Preview"
                    style={{
                      width: "150px",
                      height: "120px",
                      objectFit: "cover",
                    }}
                  />
                </div>
              )}

              {/* Publish */}
              <div className="form-check mb-3">
                <input
                  type="checkbox"
                  name="isPublished"
                  className="form-check-input"
                  id="isPublished"
                  checked={formData.isPublished}
                  onChange={handleChange}
                />

                <label className="form-check-label" htmlFor="isPublished">
                  Publish Blog
                </label>
              </div>

              {/* Buttons */}
              <button
                type="submit"
                className="btn btn-success me-2"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : selectedBlog
                    ? "Update Blog"
                    : "Save Blog"}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  setSelectedBlog(null);
                  setImageFile(null);
                }}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Blog Table */}
      {loading ? (
        <p>Loading blogs...</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Title</th>
                <th>Author</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {blogs.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center">
                    No blogs found.
                  </td>
                </tr>
              ) : (
                blogs.map((blog, index) => (
                  <tr key={blog.id}>
                    <td>{index + 1}</td>

                    <td>
                      {blog.imageUrl ? (
                        <img
                          src={`${BASE_URL}${blog.imageUrl}`}
                          alt={blog.title}
                          style={{
                            width: "70px",
                            height: "60px",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        "No Image"
                      )}
                    </td>

                    <td>{blog.title}</td>

                    <td>{blog.author}</td>

                    <td>
                      <div className="d-flex flex-column gap-2">
                        <span
                          className={`badge ${
                            blog.isPublished
                              ? "bg-success"
                              : "bg-warning text-dark"
                          }`}
                        >
                          {blog.isPublished ? "Published" : "Draft"}
                        </span>

                        {/* <button
                          className={`btn btn-sm ${
                            blog.isPublished
                              ? "btn-outline-warning"
                              : "btn-outline-success"
                          }`}
                          onClick={() => handleTogglePublish(blog)}
                        >
                          {blog.isPublished ? "Unpublish" : "Publish"}
                        </button> */}
                      </div>
                    </td>

                    <td>
                      {blog.createdAt
                        ? new Date(blog.createdAt).toLocaleDateString()
                        : "-"}
                    </td>

                    <td>
                      <button
                        className="btn btn-sm btn-info me-2"
                        onClick={() => handleEdit(blog)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger ml-2"
                        onClick={() => handleDelete(blog.id)}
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
      )}
    </div>
  );
};

export default AdminBlogs;
