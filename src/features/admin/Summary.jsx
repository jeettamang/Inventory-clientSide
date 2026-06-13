import React, { useEffect, useState } from "react";
import { api } from "../../utils/axios";
import { getAuthHeaders } from "../../functions/authHeaders";

const Summary = () => {
  const [summary, setSummary] = useState({
    totalProducts: 0,
    totalStock: 0,
    ordersToday: 0,
    revenue: 0,
    outOfStock: [], 
  });
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    try {
      setLoading(true);
      const res = await api.get("/dashboard/", getAuthHeaders());
      if (res.data && res.data.stats) {
        setSummary({
          totalProducts: res.data.stats.totalProducts ?? 0,
          totalStock: res.data.stats.totalStock ?? 0,
          ordersToday: res.data.stats.ordersToday ?? 0,
          revenue: res.data.stats.revenue ?? 0,
          outOfStock: res.data.stats.outOfStock || [],
        });
      }
    } catch (error) {
      const errMsg = error?.response?.data?.message || "Failed to fetch";
      console.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-2xl font-medium text-gray-500">
        Data is loading...
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-[#f8fafc] min-h-screen">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        
        <div className="flex flex-col justify-center items-center py-5 px-4 gap-1 text-white bg-blue-500 rounded-2xl shadow-sm">
          <h2 className="text-xs font-bold uppercase tracking-wider opacity-90">Total products</h2>
          <p className="font-extrabold text-3xl">{summary.totalProducts}</p>
        </div>

        <div className="flex flex-col justify-center items-center py-5 px-4 gap-1 text-white bg-emerald-500 rounded-2xl shadow-sm">
          <h2 className="text-xs font-bold uppercase tracking-wider opacity-90">Total stock</h2>
          <p className="font-extrabold text-3xl">{summary.totalStock}</p>
        </div>

        <div className="flex flex-col justify-center items-center py-5 px-4 gap-1 text-white bg-amber-500 rounded-2xl shadow-sm">
          <h2 className="text-xs font-bold uppercase tracking-wider opacity-90">Orders Today</h2>
          <p className="font-extrabold text-3xl">{summary.ordersToday}</p>
        </div>

        <div className="flex flex-col justify-center items-center py-5 px-4 gap-1 text-white bg-rose-500 rounded-2xl shadow-sm">
          <h2 className="text-xs font-bold uppercase tracking-wider opacity-90">Total Revenue</h2>
          <p className="font-extrabold text-3xl">Rs.{summary.revenue.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <button className="bg-[#f1f5f9] hover:bg-gray-200 text-gray-700 rounded-2xl p-4 flex justify-center items-center border border-gray-100 shadow-xs font-medium text-sm transition tracking-wide cursor-pointer">
          Out of stock products ({summary.outOfStock.length})
        </button>

        <button className="bg-[#f1f5f9] hover:bg-gray-200 text-gray-700 rounded-2xl p-4 flex justify-center items-center border border-gray-100 shadow-xs font-medium text-sm transition tracking-wide cursor-pointer">
          Lowest sale products
        </button>

        <button className="bg-[#f1f5f9] hover:bg-gray-200 text-gray-700 rounded-2xl p-4 flex justify-center items-center border border-gray-100 shadow-xs font-medium text-sm transition tracking-wide cursor-pointer">
          Highest sale products
        </button>
      </div>
    </div>
  );
};

export default Summary;