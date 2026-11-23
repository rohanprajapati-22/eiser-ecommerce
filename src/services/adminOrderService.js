
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
    };
};

// Get all customer orders (Admin)
export const getAllOrders = async () => {
    const response = await axios.get(
        `${API_URL}/Orders/admin/all`,
        { headers: getAuthHeaders() }
    );

    return response.data;
};

// Update order status (Admin)
export const updateOrderStatus = async (id, status) => {
    const response = await axios.put(
        `${API_URL}/Orders/admin/${id}/status`,
        JSON.stringify(status),
        { headers: getAuthHeaders() }
    );

    return response.data;
};
