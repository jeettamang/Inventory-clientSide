import React from "react";

const CustomerProfile = () => {
  const getUser = JSON.parse(localStorage.getItem("user")) || {};
  if (!getUser) {
    return (
      <div className="p-6 max-w-[400px] text-gray-500 font-medium">
        User profile not found. Please log in again.
      </div>
    );
  }

  return (
    <div className="p-6 max-w-[400px]">
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        
        <h2 className="text-xl font-semibold text-gray-800 mb-2 text-center">
          {getUser.name}
        </h2>
        <div className="flex flex-col items-center text-sm mt-4 pt-3 border-t border-gray-100">
          <span className="text-gray-500">{getUser.email}</span>

          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-medium capitalize">
            {getUser.role}
          </span>
        </div>
        <div className="flex justify-around mt-4">
          <button className="bg-red-500 hover:bg-red-700 p-2 font-semibold rounded-lg text-white w-32">
            Log out
          </button>
          <button className="bg-blue-500 hover:bg-blue-700 p-2 font-semibold rounded-lg text-white w-32">
            Edit
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfile;
