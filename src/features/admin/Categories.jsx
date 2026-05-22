import React, { useEffect, useState } from "react";
import { api } from "../../utils/axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Categories = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", description: "" });
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get("/category/");
      setCategories(res.data.categories || []);
    } catch (error) {
      console.error("Fetch error:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name) return alert("Name is required");

    setLoading(true);
    try {
      const res = await api.post("/category/add", formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      toast.success(res.data.message || "New category added successfully");

      if (res.data.category) {
        setCategories((prev) => [...prev, res.data.category]);
      } else {
        fetchCategories();
      }

      setFormData({ name: "", description: "" });
    } catch (error) {
      console.error("Submit error:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };
  const deleteCategory = async (categoryId) => {
    try {
      if (!window.confirm("Are your sure want to delete this category")) return;
      const res = await api.delete(`/category/delete/${categoryId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      toast.success(res.data.message || "Category deleted successfully");
      setCategories((prev) => prev.filter((item) => item._id !== categoryId));
    } catch (error) {
      console.error("Submit error:", error.response?.data || error.message);
    }
  };

  return (
    <div className="max-w-6xl mx-auto bg-gray-50 min-h-screen p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-1">
        <form
          onSubmit={handleSubmit}
          className="bg-white space-y-4 p-6 rounded-2xl shadow-sm border border-gray-200"
        >
          <h2 className="text-xl font-bold text-gray-800">Add New Category</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category Name
            </label>
            <input
              className="border border-gray-300 rounded-lg w-full p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Electronics..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              className="border border-gray-300 rounded-lg w-full p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              placeholder="Category details..."
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`w-full p-2.5 rounded-lg text-white font-semibold transition-all ${
              loading
                ? "bg-indigo-300"
                : "bg-indigo-600 hover:bg-indigo-700 shadow-md"
            }`}
          >
            {loading ? "Saving..." : "Add Category"}
          </button>
        </form>
      </div>
      <div className="md:col-span-2">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Existing Categories
        </h2>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          {categories.length > 0 ? (
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                    Name
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                    Description
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {categories.map((item) => (
                  <tr
                    key={item._id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {item.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {item.description || "—"}
                    </td>
                    <td className="px-6 py-4 text-sm text-right space-x-4">
                      <button
                        onClick={() =>
                          navigate(`/admin/category/${item._id}`, {
                            state: item,
                          })
                        }
                        className="text-indigo-600 hover:text-indigo-900 font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteCategory(item._id)}
                        className="text-red-600 hover:text-red-800 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-10 text-center text-gray-500 italic">
              No categories found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Categories;
