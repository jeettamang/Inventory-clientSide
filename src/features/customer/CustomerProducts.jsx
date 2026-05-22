import React, { useEffect, useState } from "react";
import { api } from "../../utils/axios";

const CustomerProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await api.get("/product/");
      setProducts(res.data.products);
      console.log(res.data.products);
    } catch (error) {
      const errMsg =
        error?.response?.data?.message || "Error fetching products";
      console.error(errMsg);
    }
  };
  const fetchCategoried = async () => {
    try {
      const res = await api.get("/category/");
      setCategories(res.data.categories || []);
    } catch (error) {
      const errMsg =
        error?.response?.data?.message || "Error fetching categories";
      console.error(errMsg);
    }
  };
  useEffect(() => {
    fetchProducts();
    fetchCategoried();
  }, []);
  const filteredProduct = products.filter((product) =>
    (product.name || "").toLowerCase().includes(searchQuery.toLowerCase()),
  );
  return (
    <div className="p-6">
      <div className="grid grid-cols-2 p-4 gap-6">
        <select className="p-2 border border-gray-300 rounded-lg" name="" id="">
          <option value="">select category</option>
        </select>
        <input
          className="p-2.5 text-sm w-full border border-gray-300 rounded-lg"
          type="text"
          value={searchQuery}
          onChange={(e)=>setSearchQuery(e.target.value)}
          placeholder="search your product..."
        />
      </div>
      {filteredProduct.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500 border-b border-gray-200">
              <tr>
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Price</th>
                <th className="px-5 py-3 font-medium">Stock</th>
                <th className="px-5 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filteredProduct.map((product) => (
                <tr
                  className="hover:bg-gray-50 transition-colors duration-150"
                  key={product._id}
                >
                  <td className="px-5 py-3.5 font-medium text-gray-900">
                    {product.name}
                  </td>
                  <td className="px-5 py-3.5 text-blue-700">
                    {product.category.name}
                  </td>
                  <td className="px-5 py-3.5">{product.price}</td>
                  <td className="px-5 py-3.5">{product.stock}</td>
                  <td className="px-5 py-3.5">
                    <button
                      disabled={product.stock === 0}
                      className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-white text-xs font-medium hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Order
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div>No products found</div>
      )}
    </div>
  );
};

export default CustomerProducts;
