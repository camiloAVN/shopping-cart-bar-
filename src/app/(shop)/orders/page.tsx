"use client";

import { IoEye } from "react-icons/io5";
import { FaReceipt, FaCheck, FaClock, FaTimes } from "react-icons/fa";
import { LuSearch, LuFilter } from "react-icons/lu";
import Link from "next/link";
import { FaAngleLeft } from "react-icons/fa";

export default function ()  {
  // Datos ficticios de órdenes
  const orders = [
    {
      id: "AI-2025-0001234",
      customerName: "John Doe",
      email: "john.doe@example.com",
      total: 129.96,
      status: "paid",
      date: "2025-09-09",
      time: "14:47"
    },
    {
      id: "AI-2025-0001233",
      customerName: "Sarah Johnson",
      email: "sarah.j@example.com",
      total: 79.98,
      status: "pending",
      date: "2025-09-09",
      time: "13:22"
    },
    {
      id: "AI-2025-0001232",
      customerName: "Mike Chen",
      email: "mike.chen@example.com",
      total: 199.97,
      status: "paid",
      date: "2025-09-08",
      time: "16:15"
    },
    {
      id: "AI-2025-0001231",
      customerName: "Emma Wilson",
      email: "emma.w@example.com",
      total: 49.99,
      status: "failed",
      date: "2025-09-08",
      time: "11:33"
    },
    {
      id: "AI-2025-0001230",
      customerName: "David Rodriguez",
      email: "david.r@example.com",
      total: 299.94,
      status: "paid",
      date: "2025-09-07",
      time: "09:41"
    },
    {
      id: "AI-2025-0001229",
      customerName: "Lisa Anderson",
      email: "lisa.anderson@example.com",
      total: 89.97,
      status: "pending",
      date: "2025-09-07",
      time: "15:28"
    },
    {
      id: "AI-2025-0001228",
      customerName: "Robert Taylor",
      email: "rob.taylor@example.com",
      total: 159.96,
      status: "paid",
      date: "2025-09-06",
      time: "12:54"
    },
    {
      id: "AI-2025-0001227",
      customerName: "Jennifer Martinez",
      email: "jen.martinez@example.com",
      total: 119.98,
      status: "paid",
      date: "2025-09-06",
      time: "17:12"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return (
          <span className="inline-flex items-center space-x-1 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
            <FaCheck className="w-3 h-3" />
            <span>Paid</span>
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center space-x-1 px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full font-medium">
            <FaClock className="w-3 h-3" />
            <span>Pending</span>
          </span>
        );
      case 'failed':
        return (
          <span className="inline-flex items-center space-x-1 px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full font-medium">
            <FaTimes className="w-3 h-3" />
            <span>Failed</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-black/50 rounded-4xl">
      
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-100/50 rounded-2xl">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <button className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <FaAngleLeft className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  Orders Management
                </h1>
                <p className="text-xs sm:text-sm text-gray-500">View and manage all customer orders</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-8">
        
        {/* Filters and Search */}
        <div className="bg-white/95 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-100/50 shadow-xl mb-4 sm:mb-8">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-lime-400 to-emerald-500 rounded-lg flex items-center justify-center">
                <FaReceipt className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-800">All Orders</h2>
                <p className="text-xs sm:text-sm text-gray-500">{orders.length} total orders</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <div className="relative">
                <LuSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search orders..."
                  className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-lime-400 focus:border-transparent transition-all text-sm"
                />
              </div>
              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm font-medium">
                <LuFilter className="w-4 h-4" />
                <span>Filter</span>
              </button>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white/95 backdrop-blur-lg rounded-xl sm:rounded-2xl border border-gray-100/50 shadow-xl overflow-hidden">
          
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50/50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Order ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">{order.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{order.customerName}</div>
                        <div className="text-sm text-gray-500">{order.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{order.date}</div>
                      <div className="text-sm text-gray-500">{order.time}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-semibold text-gray-900">${order.total.toFixed(2)}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(order.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Link
                        href={`/orders/${order.id}`}
                        className="inline-flex items-center space-x-2 px-3 py-1.5 bg-lime-100 hover:bg-lime-200 text-lime-700 rounded-lg transition-colors text-sm font-medium"
                      >
                        <IoEye className="w-4 h-4" />
                        <span>View</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden p-4 space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-gray-50/50 rounded-xl p-4 border border-gray-100">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm">{order.id}</h3>
                    <p className="text-xs text-gray-500">{order.date} at {order.time}</p>
                  </div>
                  {getStatusBadge(order.status)}
                </div>
                
                <div className="space-y-2 mb-4">
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{order.customerName}</p>
                    <p className="text-xs text-gray-500">{order.email}</p>
                  </div>
                  <p className="font-semibold text-gray-800">${order.total.toFixed(2)}</p>
                </div>
                
                <Link
                  href={`/orders/${order.id}`}
                  className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 bg-lime-100 hover:bg-lime-200 text-lime-700 rounded-lg transition-colors text-sm font-medium"
                >
                  <IoEye className="w-4 h-4" />
                  <span>View Order</span>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-white mb-4 sm:mb-0">
            Showing 1 to {orders.length} of {orders.length} results
          </p>
          
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1.5 bg-lime-400 text-white text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50" disabled>
              Previous
            </button>
            <button className="px-3 py-1.5 text-sm bg-lime-100 text-lime-700 border border-lime-200 rounded-lg font-medium">
              1
            </button>
            <button className="px-3 py-1.5 bg-lime-400 text-black text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              2
            </button>
            <button className="px-3 py-1.5 bg-lime-400 text-black text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};