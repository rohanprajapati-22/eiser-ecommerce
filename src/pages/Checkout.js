import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import CheckoutBanner from "../components/checkout/CheckoutBanner";
import CheckoutForm from "../components/checkout/CheckoutForm";
import OrderSummary from "../components/checkout/OrderSummary";

const Checkout = () => {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("payment") === "cancelled") {
      toast.info("Payment was cancelled. Your cart is still available.");
    }
  }, [searchParams]);

  return (
    <>
      <CheckoutBanner />

      <section className="checkout_area section_gap">
        <div className="container">
          <CheckoutForm>
            <OrderSummary />
          </CheckoutForm>
        </div>
      </section>
    </>
  );
};

export default Checkout;
