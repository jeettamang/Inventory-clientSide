import React, { useEffect, useState } from "react";
import { api } from "../../utils/axios";
import { toast } from "react-toastify";
import { X } from "lucide-react";

const EditSupplierMod = ({ selectedSupplier, hideModel, handleRefresh }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedSupplier) {
      setFormData({
        name: selectedSupplier.name || "",
        email: selectedSupplier.email || "",
        phone: selectedSupplier.phone || "",
        address: selectedSupplier.address || "",
      });
    }
  }, [selectedSupplier]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await api.put(
        `/supplier/update/${selectedSupplier._id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      toast.success(res.data.message || "Supplier updated");

      if (res.data.selectedSupplier) {
        handleRefresh(res.data.selectedSupplier);
      } else {
        handleRefresh({ ...formData, _id: selectedSupplier._id });
      }
      hideModel();
    } catch (error) {
      console.error("failed to update the supplier", error);
      toast.error(error.response?.data?.message || "Error updating supplier");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed top-0 left-0 h-full w-full bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white p-4 shadow-md w-1/3 rounded-2xl">
        <h2 className="text-xl font-bold mb-4">Edit supplier</h2>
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
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="enter supplier's phone"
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

export default EditSupplierMod;
