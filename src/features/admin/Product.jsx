import React, { useState, useEffect } from "react";
import { api } from "../../utils/axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import AddProductMod from "../../components/modals/AddProductMod";
import EditProductMod from "../../components/modals/EditProductMod";

const Product = () => {
  const [addProductModel, setAddProductModel] = useState(null);
  const [editProductModel, setEditProductModel] = useState(null);
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    stock: "",
  });
  const [filteredProducts, setFilteredProducts] = useState([]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const fetchedCategory = async () => {
    try {
      const res = await api.get("/category/");
      setCategories(res.data.categories || []);
    } catch (error) {
      console.error("Error fetching categories", error);
    }
  };

  const fetchProduct = async () => {
    try {
      const res = await api.get("/product/");
      setProducts(res.data.products || []);
      console.log(res.data.products);
      setCategories(res.data.categories);
      setFilteredProducts(res.data.products);
    } catch (error) {
      console.error("Error fetching products", error);
    }
  };
  const handleAddProduct = (newProdut) => {
    setProducts((prev) => [...prev, newProdut]);
  };
  const handleEditProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((prod) =>
        prod._id === updatedProduct._id ? updatedProduct : prod,
      ),
    );
  };
  useEffect(() => {
    fetchedCategory();
    fetchProduct();
  }, []);
  const deleteProduct = async (productId) => {
    if (!window.confirm("Are your sure want to delete this product")) return;
    try {
      const res = await api.delete(`/product/delete/${productId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setProducts((item) => item.filter((it) => it._id !== productId));
      toast.success(res.data.message || "product deleted successfully");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to delete product");
    }
  };

  const handleSearch = (e) => {
    setFilteredProducts(
      products.filter((product) =>
        product.name.toLowerCase().includes(e.target.value.toLowerCase()),
      ),
    );
  };
  return (
    <div className="max-w-6xl mx-auto bg-gray-50 min-h-screen p-6 gap-8">
      <div className="flex justify-between px-2 p-4">
        <input
          type="text"
          placeholder="search products..."
          onChange={handleSearch}
          className="text-sm p-2 border border-gray-300 rounded-2xl w-72 outline-none focus:ring-2 focus:ring-indigo-200 transition-all"
        />
        <button
          onClick={() => setAddProductModel(true)}
          className="bg-blue-500 hover:bg-blue-700 p-2 rounded-md w-42 font-semibold cursor-pointer text-white"
        >
          Add Product
        </button>
      </div>
      <div className="">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Existing Products
        </h2>
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          {filteredProducts.length > 0 ? (
            <table className="w-full text-left">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                    Name
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                    Category
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                    Supplier
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                    Price
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                    Stock
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-gray-500">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredProducts.map((product) => (
                  <tr
                    key={product._id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {product.category?.name || "—"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {product.supplier?.name || "Supplier"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      Rs.{product.price}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {product.stock} units
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 flex gap-3 justify-start">
                      <button
                        className="bg-blue-500 text-white p-1 rounded-lg w-full"
                        onClick={() => setEditProductModel(product)}
                        className="bg-blue-500 text-white p-1 rounded-lg"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteProduct(product._id)}
                        className="bg-red-500 text-white p-1 rounded-lg"
                      >
                        delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-10 text-center text-gray-500 italic">
              No products found.
            </div>
          )}
        </div>
      </div>
      {addProductModel && (
        <AddProductMod
          isOpen={addProductModel}
          hideModel={() => setAddProductModel(false)}
          onAddSuccess={handleAddProduct}
        />
      )}
      {editProductModel && (
        <EditProductMod
          selectedProduct={editProductModel}
          hideModel={() => setEditProductModel(null)}
          handleRefresh={handleEditProduct}
        />
      )}
    </div>
  );
};

export default Product;
