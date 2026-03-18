import { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";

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

const statusFlow = ["pending", "confirmed", "shipping", "delivered"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

  const fetchOrders = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/orders");
      const data = await res.json();
      if (data.success) setOrders(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        fetchOrders();
        if (selected?.id === orderId) {
          setSelected(prev => ({ ...prev, status: newStatus }));
        }
      }
    } catch {
      alert("Lỗi cập nhật trạng thái!");
    }
  };

  const filtered = filterStatus === "all"
    ? orders
    : orders.filter(o => o.status === filterStatus);

  return (
    <AdminLayout title="Quản lý đơn hàng">
      <div className="flex gap-5 h-full">

        {/* ── DANH SÁCH ── */}
        <div className={`flex-1 flex flex-col gap-4 ${selected ? "hidden md:flex" : ""}`}>

          {/* Filter tabs */}
          <div className="bg-white rounded-2xl p-1.5 flex gap-1 flex-wrap shadow-sm border border-gray-50">
            {[["all", "Tất cả"], ...Object.entries(statusLabel)].map(([key, label]) => (
              <button key={key} onClick={() => setFilterStatus(key)}
                className={`px-4 py-1.5 rounded-xl text-sm font-medium transition ${
                  filterStatus === key
                    ? "bg-rose-400 text-white shadow-sm"
                    : "text-gray-500 hover:bg-gray-50"
                }`}>
                {label}
                {key !== "all" && (
                  <span className="ml-1.5 text-xs opacity-70">
                    ({orders.filter(o => o.status === key).length})
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-50 flex-1 overflow-hidden">
            {loading ? (
              <div className="flex items-center justify-center h-48">
                <div className="w-7 h-7 border-4 border-rose-400 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-xs text-gray-400 uppercase border-b border-gray-50">
                      <th className="text-left px-5 py-3 font-medium">Mã đơn</th>
                      <th className="text-left px-5 py-3 font-medium">Khách hàng</th>
                      <th className="text-left px-5 py-3 font-medium">SĐT</th>
                      <th className="text-left px-5 py-3 font-medium">Tổng tiền</th>
                      <th className="text-left px-5 py-3 font-medium">Trạng thái</th>
                      <th className="text-left px-5 py-3 font-medium">Ngày đặt</th>
                      <th className="text-left px-5 py-3 font-medium">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(order => (
                      <tr key={order.id}
                        className="border-b border-gray-50 hover:bg-rose-50/30 transition cursor-pointer"
                        onClick={() => setSelected(order)}>
                        <td className="px-5 py-3 text-sm font-bold text-gray-700">#{order.id}</td>
                        <td className="px-5 py-3 text-sm text-gray-600">{order.user_name}</td>
                        <td className="px-5 py-3 text-sm text-gray-500">{order.phone}</td>
                        <td className="px-5 py-3 text-sm font-semibold text-rose-500">
                          {Number(order.final_total).toLocaleString()}đ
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
                        <td className="px-5 py-3" onClick={e => e.stopPropagation()}>
                          <select
                            value={order.status}
                            onChange={e => updateStatus(order.id, e.target.value)}
                            className="text-xs border border-gray-200 rounded-lg px-2 py-1
                              focus:outline-none focus:border-rose-300 text-gray-600 bg-white">
                            {Object.entries(statusLabel).map(([val, lbl]) => (
                              <option key={val} value={val}>{lbl}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtered.length === 0 && (
                  <div className="text-center py-12 text-gray-400 text-sm">
                    Không có đơn hàng nào
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── CHI TIẾT ĐƠN HÀNG ── */}
        {selected && (
          <div className="w-full md:w-80 bg-white rounded-2xl shadow-sm border border-gray-50
            flex flex-col shrink-0">

            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="font-bold text-gray-800">Chi tiết #{selected.id}</h3>
              <button onClick={() => setSelected(null)}
                className="w-7 h-7 flex items-center justify-center text-gray-400
                  hover:text-gray-600 hover:bg-gray-100 rounded-lg transition text-lg">
                ×
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Trạng thái</span>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium
                  ${statusColor[selected.status]}`}>
                  {statusLabel[selected.status]}
                </span>
              </div>

              {/* Tiến trình */}
              <div className="space-y-1">
                {statusFlow.map((s, i) => {
                  const currentIdx = statusFlow.indexOf(selected.status);
                  const done = i <= currentIdx;
                  return (
                    <div key={s} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center
                        text-xs font-bold shrink-0 ${
                        done ? "bg-rose-400 text-white" : "bg-gray-100 text-gray-400"
                      }`}>
                        {done ? "✓" : i + 1}
                      </div>
                      <span className={`text-xs ${done ? "text-gray-700 font-medium" : "text-gray-400"}`}>
                        {statusLabel[s]}
                      </span>
                    </div>
                  );
                })}
              </div>

              <hr className="border-gray-100" />

              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Thông tin giao hàng
                </p>
                <p className="text-sm font-semibold text-gray-700">{selected.user_name}</p>
                <p className="text-sm text-gray-500">{selected.phone}</p>
                <p className="text-sm text-gray-500">{selected.address}</p>
              </div>

              <hr className="border-gray-100" />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Tạm tính</span>
                  <span>{Number(selected.total).toLocaleString()}đ</span>
                </div>
                {selected.discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Giảm giá</span>
                    <span className="text-green-500">-{Number(selected.discount).toLocaleString()}đ</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-rose-500">
                  <span>Tổng cộng</span>
                  <span>{Number(selected.final_total).toLocaleString()}đ</span>
                </div>
              </div>

              <hr className="border-gray-100" />

              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Cập nhật trạng thái
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(statusLabel).map(([val, lbl]) => (
                    <button key={val}
                      onClick={() => updateStatus(selected.id, val)}
                      className={`text-xs px-3 py-2 rounded-xl font-medium transition ${
                        selected.status === val
                          ? "bg-rose-400 text-white"
                          : "bg-gray-50 text-gray-500 hover:bg-rose-50 hover:text-rose-400"
                      }`}>
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}