import { Upload, X } from "lucide-react";
import { api } from "../../utils/axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const AddSupplierMod = ({ isOpen, hideModel, onAddSuccess }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [suppliers, setSuppliers] = useState([]);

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
      const res = await api.post("/supplier/add", formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (res.data.supplier) {
        onAddSuccess(res.data.supplier);
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
      });

      toast.success(res.data.message || "Supplier added successfully");
      hideModel();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Error adding supplier");
    } finally {
      setLoading(false);
    }
  };
  if (!isOpen) return;
  return (
    <div>
      <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex justify-center items-center z-50">
        <div className="bg-white p-6 shadow-md w-1/3 rounded-2xl relative">
          <h2 className="text-xl font-bold mb-4">Add supplier</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <button
              type="button"
              onClick={hideModel}
              className="absolute cursor-pointer right-4 top-6 text-gray-500 hover:text-gray-700"
            >
              <X size={20} />
            </button>

            <div>
              <label className="text-sm block mb-1 font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="supplier's name"
                className="border border-gray-300 p-2 w-full text-sm rounded-xl outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <div>
              <label className="text-sm block mb-1 font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="supplier's email"
                className="border border-gray-300 p-2 w-full text-sm rounded-xl outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <div>
              <label className="text-sm block mb-1 font-medium text-gray-700">
                Phone
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="supplier's phone"
                className="border border-gray-300 p-2 w-full text-sm rounded-xl outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <div>
              <label className="text-sm block mb-1 font-medium text-gray-700">
                Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="supplier's address"
                className="border border-gray-300 p-2 w-full text-sm rounded-xl outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            <button
              disabled={loading}
              className="bg-blue-500 p-2 w-full mt-4 rounded-xl font-semibold text-white cursor-pointer hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all"
              type="submit"
            >
              {loading ? "loading..." : "Add supplier"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddSupplierMod;
