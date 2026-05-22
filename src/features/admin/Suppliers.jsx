import React, { useEffect, useState } from "react";
import { Upload, X } from "lucide-react";
import { api } from "../../utils/axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import EditSupplierMod from "../../components/modals/EditSupplierMod";
import AddSupplierMod from "../../components/modals/AddSupplierMod";

const Suppliers = () => {
  const [loading, setLoading] = useState(false);
  const [suppliers, setSuppliers] = useState([]);
  const [supplierModel, setSupplierModel] = useState(null);
  const [editSupplierModel, setEditSupplierModel] = useState(null);
  const [filteredSupplier, setFilteredSupplier] = useState([]);

  const fetchSuppliers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/supplier/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setSuppliers(res.data.suppliers || []);
      setFilteredSupplier(res.data.suppliers || []);
      console.log(res.data);
    } catch (error) {
      console.error("Failed to fetch suppliers", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const deleteSupplier = async (supplierId) => {
    try {
      if (!window.confirm("Are you sure want to delete this supplier?")) return;

      const res = await api.delete(`/supplier/delete/${supplierId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      toast.success(res.data.message || "Supplier deleted");
      setSuppliers((prev) =>
        prev.filter((supplier) => supplier._id !== supplierId),
      );
    } catch (error) {
      console.error("Failed to delete supplier", error);
      toast.error(error.response?.data?.message || "Error deleting supplier");
    }
  };

  const handleAddSuccess = (newSupplier) => {
    setSuppliers((prev) => [...prev, [newSupplier]]);
  };
  const handleUpdateSuccess = (updatedSupplier) => {
    setSuppliers((prev) =>
      prev.map((item) =>
        item._id === updatedSupplier._id ? updatedSupplier : item,
      ),
    );
  };
  const handleSearch = (e) => {
    setFilteredSupplier(
      suppliers.filter((supplier) =>
        supplier.name.toLowerCase().includes(e.target.value.toLowerCase()),
      ),
    );
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 p-4">
      <h2 className="text-md font-semibold uppercase">Suppliers management</h2>
      <div className="flex justify-between items-center">
        <input
          type="text"
          onChange={handleSearch}
          placeholder="search suppliers..."
          className="border border-gray-300 rounded-lg p-2 w-72 text-sm"
        />
        <button
          onClick={() => setSupplierModel(1)}
          className="bg-blue-500 p-2 rounded-lg text-white w-42 cursor-pointer hover:bg-blue-700"
        >
          Add supplier
        </button>
      </div>
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        {filteredSupplier.length > 0 ? (
          <table className="w-full text-left">
            <thead className="border-b border-gray-300">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                  Name
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                  Email
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                  Phone
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                  Address
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSupplier.map((supp) => (
                <tr
                  key={supp._id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {supp.name}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {supp.email}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {supp.phone}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {supp.address}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 flex gap-2 justify-between">
                    <button
                      onClick={() => setEditSupplierModel(supp)}
                      className="bg-blue-500 w-full rounded-sm text-white text-sm p-1 cursor-pointer hover:bg-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteSupplier(supp._id)}
                      className="bg-red-500 w-full rounded-sm text-white text-sm p-1 cursor-pointer hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <h2 className="p-6 text-gray-500 text-center">Suppliers not found</h2>
        )}
      </div>

      {/* ADD SUPPLIER MODAL */}
      {supplierModel && (
        <AddSupplierMod
          isOpen={supplierModel}
          hideModel={() => setSupplierModel(false)}
          onAddSuccess={handleAddSuccess}
        />
      )}

      {/* FIXED EDIT SUPPLIER MODAL MAPPINGS */}
      {editSupplierModel && (
        <EditSupplierMod
          selectedSupplier={editSupplierModel}
          hideModel={() => setEditSupplierModel(null)}
          handleRefresh={handleUpdateSuccess}
        />
      )}
    </div>
  );
};

export default Suppliers;
