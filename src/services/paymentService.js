import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const getAuthHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const createCheckoutSession = async (orderId) => {
  const response = await axios.post(
    `${API_URL}/Payments/create-checkout-session`,
    { orderId },
    getAuthHeaders(),
  );

  return response.data;
};

// Called after Stripe redirects back to /payment-success?session_id=...
// The backend fetches the session from Stripe before updating any status.
export const confirmPayment = async (sessionId) => {
  const response = await axios.post(
    `${API_URL}/Payments/confirm-payment`,
    { sessionId },
    getAuthHeaders(),
  );

  return response.data;
};
