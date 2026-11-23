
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

export const getAdminProducts = async () => {
    const response = await axios.get(`${API_URL}/Product`);
    return response.data;
};

export const addProduct = async (productData) => {
    const response = await axios.post(
        `${API_URL}/Product`,
        productData,
        getAuthHeaders()
    );

    return response.data;
};


export const uploadProductImage = async (imageFile) => {
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("image", imageFile);

    const response = await axios.post(
        `${API_URL}/Product/upload-image`,
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const updateProduct = async (id, productData) => {
    const token = localStorage.getItem("token");

    const response = await axios.put(
        `${API_URL}/Product/${id}`,
        productData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};

export const deleteProduct = async (id) => {
    const token = localStorage.getItem("token");

    const response = await axios.delete(
        `${API_URL}/Product/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};