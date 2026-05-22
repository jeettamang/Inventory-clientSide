import React, { useEffect, useState } from "react";
import { api } from "../../utils/axios";
import { toast } from "react-toastify";
import { X } from "lucide-react";

const AddProductMod = ({ isOpen, hideModel, onAddSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    supplier: "",
    price: "",
    stock: "",
  });
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    setLoading(true);
    
    const res = await api.post("/product/create", formData, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    toast.success(res.data.message || "Product created");

    if (res.data.product) {
      onAddSuccess(res.data.product);
    }
    setFormData({
      name: "",
      description: "",
      category: "",
      supplier: "",
      price: "",
      stock: "",
    });
    setLoading(false); 
    hideModel();

  } catch (error) {
    console.error("Failed to add product", error);
    toast.error(error.response?.data?.message || "Error adding product");
    
    setLoading(false); 
  }
};

  const fetchCategory = async () => {
    try {
      const res = await api.get("/category/");
      setCategories(res.data.categories || []);
    } catch (error) {
      console.error("Failed to fetch categories", error);
    }
  };

  const fetchSupplier = async () => {
    try {
      const res = await api.get("/supplier/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setSuppliers(res.data.suppliers || []);
    } catch (error) {
      console.error("Failed to fetch suppliers", error);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchCategory();
      fetchSupplier();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed left-0 top-0 bg-black/50 w-full h-full flex justify-center items-center z-50">
      <div className="bg-white p-6 w-1/3 rounded-2xl shadow-md relative">
        <h2 className="font-semibold text-center text-lg mb-2">
          Add new product
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <button
            type="button"
            className="absolute right-4 top-6 cursor-pointer text-gray-500 hover:text-gray-700"
            onClick={hideModel}
          >
            <X size={20} />
          </button>
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="name"
            >
              Product name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-1.5 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="description"
            >
              Product description
            </label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full p-1.5 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="price"
              >
                Product price
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                className="w-full p-1.5 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="stock"
              >
                Product stock
              </label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                required
                className="w-full p-1.5 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                className="text-sm font-medium text-gray-700 block mb-1"
                htmlFor="category"
              >
                Product category
              </label>
              <select
                name="category"
                id="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="border border-gray-300 p-1.5 w-full text-sm rounded-xl outline-none focus:ring-2 focus:ring-indigo-200 bg-white"
              >
                <option value="">--Select category--</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                className="text-sm font-medium text-gray-700 block mb-1"
                htmlFor="supplier"
              >
                Product supplier
              </label>
              <select
                name="supplier"
                id="supplier"
                required
                value={formData.supplier}
                onChange={handleChange} 
                className="border border-gray-300 p-1.5 w-full text-sm rounded-xl outline-none focus:ring-2 focus:ring-indigo-200 bg-white"
              >
                <option value="">--Select supplier--</option>
                {suppliers.map((supp) => (
                  <option key={supp._id} value={supp._id}>
                    {supp.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button
            disabled={loading}
            type="submit"
            className="bg-indigo-500 hover:bg-indigo-700 p-2 w-full mt-2 rounded-xl text-white font-semibold cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed transition-all"
          >
            {loading ? "loading..." : "Add product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddProductMod;
