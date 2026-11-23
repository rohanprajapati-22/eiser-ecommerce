
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

export const getCategories = async () => {
    const response = await axios.get(`${API_URL}/Category`);
    return response.data;
};


// Add category
export const addCategory = async (categoryData) => {
    const response = await axios.post(
        `${API_URL}/Category`,
        categoryData,
        getAuthHeaders()
    );

    return response.data;
};

// Update category
export const updateCategory = async (id, category) => {
    const response = await axios.put(
        `${API_URL}/Category/${id}`,
        {
            id: Number(id),
            name: category.name,
            description: category.description,
            isActive: category.isActive
        },
        getAuthHeaders()
    );

    return response.data;
};

// Delete category
export const deleteCategory = async (id) => {
    const response = await axios.delete(
        `${API_URL}/Category/${id}`,
        getAuthHeaders()
    );

    return response.data;
};