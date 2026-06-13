import { useState } from "react";
import { api } from "../utils/axios";


const CheckOutButton = ({ productId }) => {
 
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleCheckOut = async () => {
    try {
      setLoading(true);
      const response = await api.post("/payment/signature", {
        productId: productId,
        quantity: quantity,
      });
      if (response.data.success) {
        const { paymentPayload } = response.data;
        const form = document.createElement("form");
        form.method = "POST";
        form.action = "https://rc-epay.esewa.com.np/api/epay/main/v2/form";

        Object.entries(paymentPayload).forEach(([key, value]) => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = value;
          form.appendChild(input);
        });
        document.body.appendChild(form);
        form.submit();
      }
    } catch (error) {
      console.error("Checkout break:", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex gap-4 items-center ">
      <input
        type="text"
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(Math.max(1, e.target.value))}
        className="border p-2 w-16 text-center rounded text-slate-800"
      />
      <button
        disabled={loading}
        onClick={handleCheckOut}
        className="bg-green-600 px-6 py-2 rounded text-white font-semibold"
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
};
export default CheckOutButton;
