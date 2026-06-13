import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext"; 
import { HiOutlineTrash } from "react-icons/hi";

const CartPage = () => {
  const { cartItems, cartCount, cartSubtotal, updateQuantity, removeFromCart } =
    useCart();

  const taxAmount = Math.round(cartSubtotal * 0.13);
  const deliveryCharge = cartSubtotal > 1000 || cartCount === 0 ? 0 : 150; 
  const totalAmount = cartSubtotal + taxAmount + deliveryCharge;

  if (cartCount === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center bg-slate-50">
        <div className="bg-white p-6 rounded-full shadow-sm mb-4 border border-slate-100">
          <svg
            className="w-12 h-12 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-800">
          Your Cart is Empty
        </h2>
        <p className="text-slate-500 text-sm mt-1 max-w-sm">
          Looks like you haven't added any products to your cart yet.
        </p>
        <Link
          to="/products"
          className="mt-6 bg-indigo-600 text-white font-bold px-6 py-3 rounded-xl text-sm shadow-lg shadow-indigo-600/10 hover:bg-indigo-700 transition"
        >
          Go to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-8">
          Shopping Cart
        </h1>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => {
              const itemTotal = item.price * item.quantity;

              return (
                <div
                  key={item._id}
                  className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm flex flex-col sm:flex-row items-center gap-6"
                >
                  {/* Product Image */}
                  <div className="w-24 h-24 bg-slate-50 rounded-xl overflow-hidden border border-slate-100 flex-shrink-0">
                    <img
                      src={
                        item.image ||
                        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60"
                      }
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="font-bold text-slate-800 text-base line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Unit Price: Rs. {item.price.toLocaleString()}
                    </p>

                   
                    <button
                      onClick={() => removeFromCart(item._id)} 
                      className="mt-3 text-red-500 hover:text-red-600 text-xs font-semibold inline-flex items-center gap-1 bg-red-50 hover:bg-red-100/60 px-2.5 py-1.5 rounded-lg transition"
                    >
                      <HiOutlineTrash size={14} /> Remove
                    </button>
                  </div>

                  <div className="flex flex-col items-center sm:items-end justify-between gap-4 h-full min-w-[120px]">
                    {/* Dynamic Controls */}
                    <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden text-sm">
                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.quantity - 1)
                        }
                        className="px-3 py-1.5 text-slate-600 hover:bg-slate-200 font-bold transition"
                      >
                        -
                      </button>
                      <span className="px-3 font-bold text-slate-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item._id, item.quantity + 1)
                        } 
                        disabled={item.quantity >= item.stock} 
                        className="px-3 py-1.5 text-slate-600 hover:bg-slate-200 font-bold transition disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-center sm:text-right">
                      <span className="text-xs text-slate-400 block">
                        Total
                      </span>
                      <span className="font-black text-slate-900 text-lg">
                        Rs. {itemTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT SIDE: Order Summary (बिलको विवरण) */}
          <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm space-y-4 sticky top-28">
            <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3">
              Order Summary
            </h2>

            {/* Bill Details */}
            <div className="space-y-3 text-sm font-medium text-slate-500">
              <div className="flex justify-between">
                <span>Subtotal ({cartCount} items)</span>
                <span className="text-slate-800 font-semibold">
                  Rs. {cartSubtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated VAT (13%)</span>
                <span className="text-slate-800 font-semibold">
                  Rs. {taxAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span className="text-slate-800 font-semibold">
                  {deliveryCharge === 0 ? (
                    <span className="text-green-600 font-bold">FREE</span>
                  ) : (
                    `Rs. ${deliveryCharge}`
                  )}
                </span>
              </div>

              <div className="border-t border-dashed border-slate-200 pt-4 flex justify-between text-base font-bold text-slate-900">
                <span>Order Total</span>
                <span className="text-xl font-black text-indigo-600">
                  Rs. {totalAmount.toLocaleString()}
                </span>
              </div>
            </div>
            <button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-lg transition duration-200 tracking-wide text-sm text-center block mt-6">
              Proceed to Checkout
            </button>

            <div className="text-[11px] text-slate-400 text-center pt-2 flex items-center justify-center gap-1">
              <svg
                className="w-3.5 h-3.5 text-green-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M2.166 4.999A11.954 11.954 0 0010 1.944a11.954 11.954 0 007.834 3.056 11.95 11.95 0 01-1.8 8.313 11.76 11.76 0 01-5.164 4.316 1.168 1.168 0 01-1.74 0 11.758 11.758 0 01-5.16-4.315 11.95 11.95 0 01-1.8-8.314zm8.384 2.822a1 1 0 00-1.414-1.414L6.5 9.018 5.28 7.8a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l3.25-3.25z"
                  clipRule="evenodd"
                />
              </svg>
              Secured Checkout powered by eSewa
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
