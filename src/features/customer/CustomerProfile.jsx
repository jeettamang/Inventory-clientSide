import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../../utils/axios";
import { getAuthHeaders } from "../../functions/authHeaders";

const CustomerProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({
    name: "",
    email: "",
    address: "",
    role: "",
  });

  const userData = JSON.parse(localStorage.getItem("user"));
  const userId = userData.id || userData._id;

  const fetchuser = async () => {
    if (!userId) return;
    try {
      const user = await api.get(`/auth/${userId}`, getAuthHeaders());
      console.log(user.data.user);
      setUser(user.data.user);
    } catch (error) {
      console.error(error);
    }
  };
  const handleChange = (e) => {
    setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const updateUser = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await api.put(`/auth/${userId}`, user, getAuthHeaders());
      setUser(res.data.user);
      setIsEditing(false);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchuser();
  }, [userId]);
  return (
    <div className="max-w-[450px] mx-auto p-6">
      {!isEditing ? (
        <div className="bg-white rounded-lg p-4 shadow-sm space-y-4 ">
          <h1 className="text-xl font-semibold text-center p-2 border-b border-gray-400">
            Your profile
          </h1>
          <h2 className="text-center text-xl font-bold tracking-wider">
            {user.name}
          </h2>
          <p className="text-center">{user.email}</p>
          <p className="text-center">{user.address}</p>
          <p className="text-center text-amber-400">{user.role}</p>
          <button
            onClick={() => setIsEditing(true)}
            className="bg-indigo-500 hover:bg-indigo-700 hover:cursor-pointer w-full p-2 rounded-lg text-white tracking-wider"
          >
            Edit profile
          </button>
        </div>
      ) : (
        <div className="p-6 bg-gray-50 bg-white rounded-2xl">
          <form onSubmit={updateUser} className="space-y-4 ">
            <div>
              <h2 className="text-center text-xl font-bold">
                Edit you profile
              </h2>
              <p className="text-center text-gray-500 italic text-sm">
                Make change your profile data
              </p>
            </div>
            <div>
              <label className="block text-sm mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={user.name}
                onChange={handleChange}
                className="text-sm p-2.5 w-full rounded-lg border border-gray-200 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                className="text-sm p-2.5 w-full rounded-lg border border-gray-200 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Address</label>
              <input
                type="text"
                name="address"
                value={user.address}
                onChange={handleChange}
                className="text-sm p-2.5 w-full rounded-lg border border-gray-200 outline-none"
              />
            </div>
            <div className="flex gap-2 mt-4">
              <button
                type="submit"
                onClick={() => {
                  setIsEditing(false);
                  fetchuser();
                }}
                className="bg-red-500 hover:bg-red-700 hover:cursor-pointer w-full p-2 rounded-lg text-white tracking-wider"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="bg-indigo-500 hover:bg-indigo-700 hover:cursor-pointer w-full p-2 rounded-lg text-white tracking-wider"
              >
                {loading ? "Loading..." : "Update now"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default CustomerProfile;
