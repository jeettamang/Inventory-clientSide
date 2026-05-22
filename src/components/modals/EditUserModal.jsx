import React, { useEffect, useState } from "react";
import { api } from "../../utils/axios";
import { toast } from "react-toastify";
import { X } from "lucide-react";

const EditUserModal = ({ selectedUser, hideModel, handleRefresh }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "",
  });
  useEffect(() => {
    if (selectedUser) {
      setFormData({
        name: selectedUser.name || "",
        email: selectedUser.email || "",
        password: "",
        address: selectedUser.address || "",
        role: selectedUser.role || "",
      });
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = { ...formData };
      if (!payload.password) {
        delete payload.password;
      }
      const userId = selectedUser._id || selectedUser.id;
      const res = await api.put(`/auth/update/${userId}`, payload, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      toast.success(res.data.message || "User updated");
      if (handleRefresh) handleRefresh();
      if (hideModel) hideModel();
    } catch (error) {
        const errMsg = error?.response?.data?.message
      console.error(errMsg || "Failed to update user"); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed left-0 top-0 h-full w-full bg-black/50 flex justify-center items-center">
      <div className="bg-white w-1/3 p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-bold mb-4">Edit user</h2>
        <form onSubmit={handleSubmit} className="space-y-4 relative">
          <button
            className="absolute cursor-pointer right-4 -top-8 text-gray-500 hover:text-gray-700"
            onClick={hideModel}
            type="button"
          >
            <X size={20} />
          </button>
          <div>
            <label
              className="block text-sm mb-1 text-gray-700 font-medium"
              htmlFor="name"
            >
              Name
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="enter supplier's name"
              className="p-1.5 w-full rounded outline-none border border-gray-300 focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div>
            <label
              className="block text-sm mb-1 text-gray-700 font-medium"
              htmlFor="email"
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="enter supplier's email"
              className="p-1.5 w-full rounded outline-none border border-gray-300 focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div>
            <label
              className="block text-sm mb-1 text-gray-700 font-medium"
              htmlFor="phone"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="enter supplier's password"
              className="p-1.5 w-full rounded outline-none border border-gray-300 focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <div>
            <label
              className="block text-sm mb-1 text-gray-700 font-medium"
              htmlFor="address"
            >
              Address
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="enter supplier's address"
              className="p-1.5 w-full rounded outline-none border border-gray-300 focus:ring-2 focus:ring-blue-300"
            />
          </div>
          <select
            name="role"
            id="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full rounded-lg p-2.5 text-sm border border-gray-300 outline-none"
          >
            <option value="">select role</option>
            <option value="admin">admin</option>
            <option value="customer">customer</option>
          </select>
          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-500 hover:bg-indigo-700 p-2 w-full mt-4 text-white cursor-pointer rounded-xl font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed transition-all"
          >
            {loading ? "Updating..." : "Update supplier"}
          </button>
        </form>
      </div>
      
    </div>
  );
};

export default EditUserModal;
