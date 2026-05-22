import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../utils/axios";
import { toast } from "react-toastify";

const EditProductMod = ({ selectedProduct, hideModel, handleRefresh }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    stock: "",
  });

  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    // Fixed: Assigned product items to their corresponding specific state object keys
    if (selectedProduct) {
      setFormData({
        name: selectedProduct.name || "",
        description: selectedProduct.description || "",
        price: selectedProduct.price || "",
        category:
          selectedProduct.category?._id || selectedProduct.category || "",
        stock: selectedProduct.stock || "",
      });
    }
  }, [selectedProduct]);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await api.get("/category/");
        setCategories(res.data.categories || []);
      } catch (error) {
        console.error("Error fetching categories", error);
      }
    };
    fetchCategory();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedProduct?._id)
      return console.error("No product ID found to update");

    try {
      setLoading(true);
      // Fixed: changed ${selectedProduct} to ${selectedProduct._id}
      const res = await api.put(
        `/product/update/${selectedProduct._id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      toast.success(res.data.message || "Product updated successfully");

      // Pass the fully populated payload back up to sync state
      if (res.data.product) {
        handleRefresh(res.data.product);
      } else {
        handleRefresh({ ...selectedProduct, ...formData });
      }

      hideModel();
    } catch (error) {
      console.error("Error editing products", error);
      toast.error(
        error.response?.data?.message ||
          "Something went wrong while saving changes",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white p-6 shadow-md w-1/3 rounded-2xl relative">
        <button
          type="button"
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 cursor-pointer"
          onClick={hideModel}
        >
          ✕
        </button>
        <h2 className="text-xl font-bold mb-4">Edit product</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="text-sm mb-1 block font-medium text-gray-700"
              htmlFor="name"
            >
              Product name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-300 outline-none transition-all"
            />
          </div>

          <div>
            <label
              className="text-sm mb-1 block font-medium text-gray-700"
              htmlFor="description"
            >
              Product description
            </label>
            <input
              type="text"
              name="description"
              id="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-300 outline-none transition-all"
            />
          </div>

          <div className="flex gap-4 items-center">
            <div className="w-1/2">
              <label
                className="text-sm mb-1 block font-medium text-gray-700"
                htmlFor="category"
              >
                Product Category
              </label>
              <select
                name="category"
                id="category"
                value={formData.category}
                onChange={handleChange}
                className="border border-gray-300 rounded-lg w-full p-2 bg-white outline-none focus:ring-2 focus:ring-indigo-300 text-sm"
              >
                <option value="" disabled>
                  --Select category--
                </option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-1/2">
              <label
                className="text-sm mb-1 block font-medium text-gray-700"
                htmlFor="price"
              >
                Product price
              </label>
              <input
                type="number"
                name="price"
                id="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-300 outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label
              className="text-sm mb-1 block font-medium text-gray-700"
              htmlFor="stock"
            >
              Product quantity
            </label>
            <input
              type="number"
              name="stock"
              id="stock"
              value={formData.stock}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-indigo-300 outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-500 p-2 w-full hover:bg-indigo-700 rounded-2xl text-white mt-4 font-medium disabled:bg-gray-400 disabled:cursor-not-allowed transition-all"
          >
            {loading ? "Loading..." : "Update product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProductMod;
