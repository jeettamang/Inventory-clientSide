import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { api } from "../../utils/axios";
import { toast } from "react-toastify";

const EditCategory = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: state?.name || "",
    description: state?.description || "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!state) {
      toast.error("No category data found");
      navigate("/categories"); 
    }
  }, [state, navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return toast.error("Category name is required");

    setLoading(true);
    try {
      const res = await api.put(`/category/update/${state._id}`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      toast.success(res.data.message || "Category updated successfully");
      navigate(-1); 
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to update category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-[500px] flex flex-col mt-12 mx-auto bg-gray-50 rounded-2xl shadow-sm border border-gray-200">
      <h2 className="text-center font-bold text-xl text-gray-800 mb-6">
        Edit Category Details
      </h2>

      {/* 3. Added onSubmit here */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            className="block text-sm font-medium text-gray-700 mb-1"
            htmlFor="name"
          >
            Category Name
          </label>
          <input
            type="text"
            name="name" 
            value={formData.name} 
            onChange={handleChange}
            className="w-full border border-gray-300 p-2.5 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
        </div>

        <div>
          <label
            className="block text-sm font-medium text-gray-700 mb-1"
            htmlFor="description"
          >
            Category Description
          </label>
          <textarea
            name="description" // Crucial for handleChange to map the key correctly
            value={formData.description} // Changed from state.description
            onChange={handleChange}
            rows="3"
            className="w-full border border-gray-300 p-2.5 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
        </div>

        <div className="flex gap-4 pt-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-1/2 p-2.5 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-100 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`w-1/2 p-2.5 text-white rounded-lg font-semibold shadow-md transition-all ${
              loading
                ? "bg-indigo-300 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? "Updating..." : "Update"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCategory;
