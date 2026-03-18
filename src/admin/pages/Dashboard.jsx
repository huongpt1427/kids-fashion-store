import { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { FiShoppingBag, FiUsers, FiPackage, FiTrendingUp } from "react-icons/fi";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    totalProducts: 0,
    recentOrders: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [ordersRes, customersRes, productsRes] = await Promise.all([
          fetch("http://localhost:5000/api/orders"),
          fetch("http://localhost:5000/api/customers"),
          fetch("http://localhost:5000/api/products"),
        ]);
        const orders = await ordersRes.json();
        const customers = await customersRes.json();
        const products = await productsRes.json();

        const totalRevenue = orders.data?.reduce((sum, o) => sum + Number(o.final_total), 0) || 0;

        setStats({
          totalOrders: orders.data?.length || 0,
          totalRevenue,
          totalCustomers: customers.data?.length || 0,
          totalProducts: products.data?.length || 0,
          recentOrders: orders.data?.slice(0, 5) || [],
        });
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchStats();
  }, []);

  const statCards = [
    {
      label: "Tổng đơn hàng",
      value: stats.totalOrders,
      icon: FiShoppingBag,
      color: "bg-blue-50 text-blue-500",
      iconBg: "bg-blue-100",
    },
    {
      label: "Doanh thu",
      value: stats.totalRevenue.toLocaleString() + "đ",
      icon: FiTrendingUp,
      color: "bg-green-50 text-green-500",
      iconBg: "bg-green-100",
    },
    {
      label: "Khách hàng",
      value: stats.totalCustomers,
      icon: FiUsers,
      color: "bg-purple-50 text-purple-500",
      iconBg: "bg-purple-100",
    },
    {
      label: "Sản phẩm",
      value: stats.totalProducts,
      icon: FiPackage,
      color: "bg-rose-50 text-rose-500",
      iconBg: "bg-rose-100",
    },
  ];

  const statusColor = {
    pending:   "bg-yellow-100 text-yellow-600",
    confirmed: "bg-blue-100 text-blue-600",
    shipping:  "bg-purple-100 text-purple-600",
    delivered: "bg-green-100 text-green-600",
    cancelled: "bg-red-100 text-red-600",
  };

  const statusLabel = {
    pending:   "Chờ xác nhận",
    confirmed: "Đã xác nhận",
    shipping:  "Đang giao",
    delivered: "Đã giao",
    cancelled: "Đã hủy",
  };

  return (
    <AdminLayout title="Tổng quan">
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-4 border-rose-400 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-6">

          {/* Stat cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {statCards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-500 font-medium">{card.label}</span>
                    <div className={`w-9 h-9 ${card.iconBg} rounded-xl flex items-center justify-center`}>
                      <Icon size={16} className={card.color.split(" ")[1]} />
                    </div>
                  </div>
                  <p className={`text-2xl font-bold ${card.color.split(" ")[1]}`}>{card.value}</p>
                </div>
              );
            })}
          </div>

          {/* Đơn hàng gần đây */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-50">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="font-bold text-gray-800">📋 Đơn hàng gần đây</h2>
              <a href="/admin/orders" className="text-sm text-rose-400 hover:underline">
                Xem tất cả →
              </a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-gray-400 uppercase border-b border-gray-50">
                    <th className="text-left px-5 py-3 font-medium">Mã đơn</th>
                    <th className="text-left px-5 py-3 font-medium">Khách hàng</th>
                    <th className="text-left px-5 py-3 font-medium">Tổng tiền</th>
                    <th className="text-left px-5 py-3 font-medium">Trạng thái</th>
                    <th className="text-left px-5 py-3 font-medium">Ngày đặt</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map(order => (
                    <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                      <td className="px-5 py-3 text-sm font-semibold text-gray-700">
                        #{order.id}
                      </td>
                      <td className="px-5 py-3 text-sm text-gray-600">{order.user_name}</td>
                      <td className="px-5 py-3 text-sm font-medium text-rose-500">
                        {Number(order.final_total)?.toLocaleString()}đ
                      </td>
                      <td className="px-5 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium
                          ${statusColor[order.status] || "bg-gray-100 text-gray-500"}`}>
                          {statusLabel[order.status] || order.status}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-sm text-gray-400">
                        {new Date(order.created_at).toLocaleDateString("vi-VN")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {stats.recentOrders.length === 0 && (
                <div className="text-center py-10 text-gray-400 text-sm">
                  Chưa có đơn hàng nào
                </div>
              )}
            </div>
          </div>

        </div>
      )}
    </AdminLayout>
  );
}