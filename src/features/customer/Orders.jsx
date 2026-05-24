import React, { useEffect, useState } from "react";
import { api } from "../../utils/axios";
import { getAuthHeaders } from "../../functions/authHeaders";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false)

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const res = await api.get("/order/", getAuthHeaders());
      setOrders(res.data.order);
      console.log(res.data.order);
    } catch (error) {
      const errMsg = error?.response?.data?.message || "failed to fetch orders";
      console.error(errMsg, error);
    }finally{
      setLoading(false)
    }
  };
  useEffect(()=>{
fetchOrders()
  },[])
  if(loading){
    return <div className="text-center p-6 text-2xl font-medium text-gray-600">Order is loading...</div>
  }
  return <div className="p-6">
    {orders.length > 0 ? (
   <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
       <table className="w-full bg-white border-collapse text-left">
        <thead className="font-semibold text-xs text-gray-600 uppercase bg-gray-100 tracking-wider">
          <tr className="border-b border-gray-300">
            <th className="px-6 py-3">Name</th>
            <th className="px-6 py-3">Category</th>
            <th className="px-6 py-3">Quantity</th>
            <th className="px-6 py-3">Price</th>
            <th className="px-6 py-3">Date</th>
            
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
          {orders.map((order)=>(
            <tr key={order._id} className="hover:bg-gray-100 transition-colors">
              <td className="px-6 py-2 text-sm">{order.productId?.name}</td>
              <td className="px-6 py-2 text-sm">{order.productId?.category.name}</td>
              <td className="px-6 py-2 text-sm">{order.quantity}</td>
              <td className="px-6 py-2 text-sm">Rs.{order.productId?.price}</td>
              <td className="px-6 py-2 text-sm">{new Date(order.orderDate).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
   </div>
    ):(<h2>Order not found</h2>)}
  </div>;
};

export default Orders;
