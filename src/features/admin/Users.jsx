import React, { useEffect, useState } from "react";
import { api } from "../../utils/axios";
import { toast } from "react-toastify";
import EditUserModal from "../../components/modals/EditUserModal";
import { getAuthHeaders } from "../../functions/authHeaders";

const Users = () => {
  const [editUserModel, setEditUserModel] = useState(null);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState(""); 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "",
  });

  const fetchUsers = async () => {
    try {
      const res = await api.get("/auth/", getAuthHeaders());
      setUsers(res.data.users || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch existing users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await api.post("/auth/signup", formData, getAuthHeaders());

      toast.success(res.data.message || "User created successfully!");

      setFormData({
        name: "",
        email: "",
        password: "",
        address: "",
        role: "",
      });

      if (res.data.user) {
        setUsers((prev) => [...prev, res.data.user]);
      } else {
        fetchUsers();
      }
    } catch (error) {
      const errorMsg =
        error?.response?.data?.message || "Failed to create user";
      console.error(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId) => {
    if (!userId) return;
    try {
      if (!window.confirm("Are you sure want to delete this user?")) return;

      const res = await api.delete(`/auth/delete/${userId}`, getAuthHeaders());

      // Fixed: Filter matches both potential ID patterns securely
      setUsers((prev) =>
        prev.filter((user) => (user._id || user.id) !== userId),
      );
      toast.success(res.data.message || "User deleted successfully");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to delete user");
    }
  };

  const handleUpdate = (updatedUser) => {
    const updatedId = updatedUser._id || updatedUser.id;
    setUsers((prevUsers) =>
      prevUsers.map((user) => {
        const currentId = user._id || user.id;
        // FIX 1: Changed '=' assignment to '===' strict comparison
        return currentId === updatedId ? updatedUser : user;
      }),
    );
  };

  
  const filteredUsers = users.filter((user) =>
    (user.name || "").toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="max-w-7xl mx-auto bg-gray-50 min-h-screen p-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Add User Form Side */}
      <div className="lg:col-span-4 h-fit">
        <form
          onSubmit={handleSubmit}
          className="bg-white space-y-4 p-6 rounded-2xl shadow-sm border border-gray-200 lg:sticky lg:top-6"
        >
          <h2 className="text-xl font-bold text-gray-800">Add user</h2>
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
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
              placeholder="Enter user's name"
              className="border border-gray-300 rounded-lg w-full p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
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
              placeholder="Enter user's email"
              className="border border-gray-300 w-full p-2.5 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="password"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password for user"
              className="border border-gray-300 w-full p-2.5 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="address"
            >
              Address
            </label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter user's address"
              className="border border-gray-300 w-full p-2.5 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
            />
          </div>
          <div>
            <label
              className="block text-sm font-medium text-gray-700 mb-1"
              htmlFor="role"
            >
              Role
            </label>
            <select
              className="w-full rounded-lg border border-gray-300 p-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              name="role"
              id="role"
              required
              value={formData.role}
              onChange={handleChange}
            >
              <option value="">select role</option>
              <option value="admin">admin</option>
              <option value="customer">customer</option>
            </select>
          </div>
          <button
            disabled={loading}
            type="submit"
            className="p-2.5 w-full bg-indigo-500 rounded-lg font-medium text-white hover:bg-indigo-600 disabled:bg-indigo-300 transition-colors cursor-pointer"
          >
            {loading ? "Creating..." : "Add user"}
          </button>
        </form>
      </div>

      <div className="lg:col-span-8 space-y-4 min-w-0">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="search users..."
          className="p-2.5 text-sm w-full border border-gray-200 outline-none rounded-2xl bg-white shadow-sm focus:ring-2 focus:ring-indigo-500 transition-all"
        />
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          {filteredUsers.length > 0 ? (
            <table className="w-full text-left border-collapse table-fixed">
              <colgroup>
                <col className="w-[22%]" />
                <col className="w-[30%]" />
                <col className="w-[20%]" />
                <col className="w-[13%]" />
                <col className="w-[15%]" />
              </colgroup>
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase text-gray-500 tracking-wider">
                    Name
                  </th>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase text-gray-500 tracking-wider">
                    Email
                  </th>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase text-gray-500 tracking-wider">
                    Address
                  </th>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase text-gray-500 tracking-wider">
                    Role
                  </th>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase text-gray-500 tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {/* FIX 2: Correctly mapping through filteredUsers instead of raw users */}
                {filteredUsers.map((user) => {
                  const userId = user._id || user.id;
                  return (
                    <tr
                      key={userId}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td
                        className="px-4 py-4 text-sm text-gray-800 font-medium truncate"
                        title={user.name}
                      >
                        {user.name || "N/A"}
                      </td>
                      <td
                        className="px-4 py-4 text-sm text-gray-600 truncate"
                        title={user.email}
                      >
                        {user.email}
                      </td>
                      <td
                        className="px-4 py-4 text-sm text-gray-600 truncate"
                        title={user.address}
                      >
                        {user.address || "N/A"}
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                            user.role === "admin"
                              ? "bg-purple-50 text-purple-700"
                              : "bg-green-50 text-green-700"
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm space-x-3 whitespace-nowrap">
                        <button
                          onClick={() => setEditUserModel(user)}
                          className="text-indigo-600 hover:text-indigo-900 font-medium transition-colors cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(userId)}
                          className="text-red-600 hover:text-red-900 font-medium transition-colors cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center text-gray-500">
              <h3 className="text-lg font-medium">No user records found</h3>
            </div>
          )}
        </div>
      </div>
      {editUserModel && (
        <EditUserModal
          selectedUser={editUserModel}
          hideModel={() => setEditUserModel(null)}
          handleRefresh={handleUpdate}
        />
      )}
    </div>
  );
};

export default Users;
