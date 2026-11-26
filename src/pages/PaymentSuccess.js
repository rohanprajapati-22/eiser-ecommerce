import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { confirmPayment } from "../services/paymentService";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [error, setError] = useState("");
  const requestRef = useRef(null);

  useEffect(() => {
    let active = true;

    if (!sessionId) {
      setError("Missing payment session. Please check your orders.");
      return () => {
        active = false;
      };
    }

    const confirm = async () => {
      try {
        // StrictMode runs effects twice in development. Share one request
        // between both runs instead of skipping the second one, otherwise
        // the first run is cancelled by its own cleanup and nothing happens.
        if (!requestRef.current) {
          requestRef.current = confirmPayment(sessionId);
        }

        const result = await requestRef.current;

        if (!active) return;

        clearCart();
        navigate(`/order-confirmation?orderId=${result.orderId}`, {
          replace: true,
        });
      } catch (err) {
        if (!active) return;

        setError(
          err.response?.data?.message ||
            err.response?.data ||
            err.message ||
            "We could not confirm your payment. Please check your orders.",
        );
      }
    };

    confirm();

    return () => {
      active = false;
    };
  }, [sessionId, navigate, clearCart]);

  return (
    <section className="order_confirmation_area section_gap">
      <div className="container text-center">
        {error ? (
          <>
            <h2>Payment could not be confirmed</h2>
            <p>{error}</p>
            <p>Your order is still listed under My Orders.</p>
            <Link to="/my-orders" className="main_btn">
              View My Orders
            </Link>
          </>
        ) : (
          <>
            <h2>Confirming your payment...</h2>
            <p>Please wait while we finalize your order.</p>
          </>
        )}
      </div>
    </section>
  );
};

export default PaymentSuccess;
