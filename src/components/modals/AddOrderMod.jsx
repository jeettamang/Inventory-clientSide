import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { api } from "../../utils/axios";
import { getAuthHeaders } from "../../functions/authHeaders";
import { X } from "lucide-react";
import { toast } from "react-toastify";

const AddOrderMod = ({ isOpen, product, hideModal, addOnSuccess }) => {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen || !product) return;
  const totalPrice = quantity * product.price;
  useEffect(() => {
    setQuantity(1);
    setError("");
  }, [product]);
  const handeQuantityChange = (e) => {
    const val = parseInt(e.target.value) || 1;
    if (val > product.stock) {
      setError(`Only ${product.stock} items left in stock`);
    } else {
      setError("");
    }
    setQuantity(val);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (quantity > product.stock) {
      setError("Cannot order more than available stock");
      return;
    }
    try {
      setLoading(true);
      setError("");
      const res = await api.post(
        "/order/add",
        {
          productId: product._id,
          quantity: quantity,
        },
        getAuthHeaders(),
      );
      console.log(res.data);
      addOnSuccess(product.Id, quantity);
      toast.success(res.data.message || "Order placed");
      hideModal()
    } catch (error) {
      const errMsg = error?.response?.data?.message || "Failed to add order";
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="fixed left-0 top-0 bg-black/50 h-full w-full flex justify-center items-center">
      <div className="bg-white w-1/3 rounded-2xl p-4">
        <h2 className="text-center font-bold text-xl p-2">Place your order</h2>
        <form className="relative" onSubmit={handleSubmit}>
          <button
            type="button"
            onClick={hideModal}
            className="absolute right-0 -top-12"
          >
            {<X size={20} />}
          </button>
          <div>
            <label className="text-sm mb-1 block text-gray-700 font-medium">
              Product name
            </label>
            <input
              className="p-2.5 text-sm w-full border border-gray-200 rounded-lg"
              type="text"
              value={product.name}
              readOnly
            />
          </div>
          <div>
            <label className="text-sm mb-1 block text-gray-700 font-medium">
              Availble stock
            </label>
            <input
              className="p-2.5 text-sm w-full border border-gray-200 rounded-lg"
              type="text"
              value={product.stock}
              readOnly
            />
          </div>
          <div>
            <label className="text-sm mb-1 block text-gray-700 font-medium">
              Product Quantity
            </label>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={handeQuantityChange}
              className="p-2.5 text-sm w-full border border-gray-200 rounded-lg"
            />
          </div>
          <div className="flex justify-between border-t pt-3 font-bold text-lg">
            <span>Total price:</span>
            <span className="text-blue-600">Rs.{totalPrice}</span>
          </div>
          {error && (
            <p className="text-sm italic text-red-500 text-center font-medium">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading || !!error}
            className="px-4 py-2 font-medium rounded bg-amber-500 hover:bg-amber-700 text-white w-full mt-2"
          >
            {loading ? "Placing order..." : "Confirm order"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddOrderMod;
