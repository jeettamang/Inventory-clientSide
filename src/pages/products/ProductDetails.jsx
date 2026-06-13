import React, { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { api } from "../../utils/axios";
import { useCart } from "../../context/CartContext";
const ProductDetails = () => {
  const { addToCart } = useCart();
  const { state } = useLocation();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProductDetail = async () => {
      if (!state?._id) {
        setError("Product reference missing. Please browse from store.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await api.get(`/product/${state._id}`);
        setProduct(res.data.product || res.data);
      } catch (error) {
        console.error("Error fetching product details:", error);
        setError("Failed to load product details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetail();
  }, [state?._id]);
  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 animate-pulse">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-slate-200 aspect-square rounded-2xl"></div>
          <div className="space-y-6 py-4">
            <div className="h-8 bg-slate-200 rounded w-3/4"></div>
            <div className="h-6 bg-slate-200 rounded w-1/4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-slate-200 rounded w-full"></div>
              <div className="h-4 bg-slate-200 rounded w-full"></div>
              <div className="h-4 bg-slate-200 rounded w-2/3"></div>
            </div>
            <div className="h-12 bg-slate-200 rounded-xl w-1/2 mt-8"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-red-50 p-4 rounded-full mb-4 text-red-500">
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-800">
          Something went wrong
        </h3>
        <p className="text-slate-500 text-sm mt-1 max-w-sm">
          {error || "Product info is unavailable."}
        </p>
        <Link
          to="/"
          className="mt-6 bg-slate-900 text-white px-6 py-2.5 rounded-xl font-medium text-sm hover:bg-slate-800 transition"
        >
          Back to Shop
        </Link>
      </div>
    );
  }
  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`${quantity} item(s) added to cart!`);
  };
  const isOutOfStock = Number(product.stock) <= 0;
  return (
    <div className="bg-white min-h-screen py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="mb-8 flex items-center gap-2 text-sm text-slate-400 font-medium">
          <Link to="/" className="hover:text-indigo-600 transition">
            Store
          </Link>
          <span>/</span>
          <span className="text-slate-600 line-clamp-1">{product.name}</span>
        </nav>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-start">
          <div className="bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden aspect-square shadow-sm group">
            <img
              src={
                product.image ||
                "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80"
              }
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
            />
          </div>
          <div className="flex flex-col h-full py-2">
            <div className="mb-4">
              {isOutOfStock ? (
                <span className="bg-red-50 text-red-600 text-xs font-bold px-3 py-1 rounded-full border border-red-100">
                  Out of Stock
                </span>
              ) : (
                <span className="bg-green-50 text-green-700 text-xs font-semibold px-3 py-1 rounded-full border border-green-100">
                  ✓ In Stock ({product.stock} items available)
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight mb-4">
              {product.name}
            </h1>
            <div className="mb-6 flex items-baseline gap-1 bg-slate-50 border border-slate-100/80 p-4 rounded-2xl w-fit min-w-[200px]">
              <span className="text-sm font-bold text-slate-400">Rs.</span>
              <span className="text-3xl font-black text-slate-900">
                {product.price?.toLocaleString() || "0"}
              </span>
            </div>
            <div className="border-t border-slate-100 pt-6 mb-8">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                Product Description
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {product.description ||
                  "No detailed description provided for this item. Crafted with high-quality materials to meet your expectations and deliver top-notch reliability."}
              </p>
            </div>

            {!isOutOfStock && (
              <div className="space-y-4 border-t border-slate-100 pt-6 mt-auto">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-slate-700">
                    Quantity:
                  </span>
                  <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden">
                    <button
                      onClick={() =>
                        setQuantity((prev) => Math.max(1, prev - 1))
                      }
                      className="px-4 py-2 text-slate-600 hover:bg-slate-200/60 active:bg-slate-200 font-bold transition"
                    >
                      -
                    </button>
                    <span className="px-4 font-bold text-slate-800 text-sm min-w-[40px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() =>
                        setQuantity((prev) =>
                          Math.min(Number(product.stock), prev + 1),
                        )
                      }
                      className="px-4 py-2 text-slate-600 hover:bg-slate-200/60 active:bg-slate-200 font-bold transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Primary Action Button */}
                <button 
                onClick={handleAddToCart}
                className="w-full sm:w-2/3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-indigo-600/10 active:scale-[0.99] transition duration-200 text-center tracking-wide text-sm">
                  Add to Cart
                </button>
              </div>
            )}

            {isOutOfStock && (
              <div className="mt-auto border-t border-slate-100 pt-6">
                <button
                  disabled
                  className="w-full sm:w-2/3 bg-slate-100 text-slate-400 font-bold py-4 px-6 rounded-2xl border border-slate-200/40 cursor-not-allowed text-center text-sm"
                >
                  Item Temporarily Unavailable
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
