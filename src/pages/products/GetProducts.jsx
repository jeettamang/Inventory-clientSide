import React, { useEffect, useState } from "react";
import { api } from "../../utils/axios";
import { useNavigate } from "react-router-dom";

const GetProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await api.get("/product/");
        setProducts(res.data.products || res.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // --- १. लोडिङ हुँदा देखिने UI (Skeleton Loader) ---
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm animate-pulse"
            >
              <div className="bg-slate-200 h-48 rounded-xl mb-4"></div>
              <div className="h-4 bg-slate-200 rounded w-2/3 mb-2"></div>
              <div className="h-4 bg-slate-200 rounded w-1/3 mb-4"></div>
              <div className="h-10 bg-slate-200 rounded-xl"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- २. प्रडक्ट नहुँदा देखिने UI ---
  if (products.length === 0) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-slate-100 p-4 rounded-full mb-4">
          <svg
            className="w-8 h-8 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-800">No products found</h3>
        <p className="text-slate-500 text-sm mt-1">
          Please add some products to your inventory.
        </p>
      </div>
    );
  }

  // --- ३. मुख्य प्रडक्ट ग्रिड UI ---
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Our Products
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Browse our collection of available items.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const isOutOfStock = Number(product.stock) <= 0;

            return (
              <div
                key={product._id || product.id}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Product Image Wrapper */}
                <div className="relative aspect-square bg-slate-100 overflow-hidden">
                  <img
                    src={
                      product.image ||
                      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60"
                    }
                    alt={product.name || "Product"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Stock Status Badge */}
                  <div className="absolute top-3 left-3">
                    {isOutOfStock ? (
                      <span className="bg-red-50 text-red-600 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-red-100 shadow-sm">
                        Out of stock
                      </span>
                    ) : (
                      <span className="bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded-lg shadow-sm">
                        {product.stock} items left
                      </span>
                    )}
                  </div>
                </div>

                {/* Info and Action Button */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="mb-4">
                    {/* Product Name */}
                    <h2 className="font-bold text-slate-800 text-base line-clamp-2 min-h-[3rem] group-hover:text-indigo-600 transition-colors">
                      {product.name}
                    </h2>

                    {/* Pricing */}
                    <div className="mt-2 flex items-baseline gap-1">
                      <span className="text-xs text-slate-400 font-medium">
                        Rs.
                      </span>
                      <span className="text-xl font-black text-slate-900">
                        {product.price?.toLocaleString() || "0"}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      navigate(`/products-detail/${product}`, {
                        state: product,
                      })
                    }
                    disabled={isOutOfStock}
                    className={`w-full py-3 px-4 rounded-xl font-bold text-sm tracking-wide transition-all duration-200 text-center
                      ${
                        isOutOfStock
                          ? "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200/50"
                          : "bg-indigo-600 hover:bg-indigo-700 text-white active:scale-[0.98]"
                      }
                    `}
                  >
                    {isOutOfStock ? "Unavailable" : "View Details"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GetProducts;
