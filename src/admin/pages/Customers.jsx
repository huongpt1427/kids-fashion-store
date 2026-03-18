import { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { FiSearch, FiX, FiPhone, FiMapPin, FiShoppingBag, FiCalendar } from "react-icons/fi";

const statusColor = {
  pending:   "bg-yellow-100 text-yellow-600",
  confirmed: "bg-blue-100 text-blue-600",
  shipping:  "bg-purple-100 text-purple-600",
  delivered: "bg-green-100 text-green-600",
  cancelled: "bg-red-100 text-red-600",
};

const statusLabel = {
  pending: "Chờ xác nhận", confirmed: "Đã xác nhận",
  shipping: "Đang giao", delivered: "Đã giao", cancelled: "Đã hủy",
};

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const fetchCustomers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/customers");
      const data = await res.json();
      if (data.success) setCustomers(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCustomers(); }, []);

  const fetchCustomerOrders = async (customerId) => {
    setLoadingOrders(true);
    try {
      const res = await fetch(`http://localhost:5000/api/orders?customer_id=${customerId}`);
      const data = await res.json();
      if (data.success) setOrders(data.data);
      else setOrders([]);
    } catch {
      setOrders([]);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleSelect = (customer) => {
    setSelected(customer);
    fetchCustomerOrders(customer.id);
  };

  const filtered = customers.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.includes(search) ||
    c.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout title="Quản lý khách hàng">
      <div className="flex gap-5 h-full">

        {/* ── DANH SÁCH ── */}
        <div className={`flex-1 flex flex-col gap-4 ${selected ? "hidden md:flex" : ""}`}>

          <div className="relative">
            <FiSearch size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text"
              placeholder="Tìm theo tên, SĐT, email..."
              value={search} onChange={e => setSearch(e.target.value)}
              className="w-full max-w-sm bg-white border border-gray-200 rounded-xl
                pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-rose-300"
            />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden flex-1">
            {loading ? (
              <div className="flex items-center justify-center h-48">
                <div className="w-7 h-7 border-4 border-rose-400 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-xs text-gray-400 uppercase border-b border-gray-100">
                      <th className="text-left px-5 py-3 font-medium">Khách hàng</th>
                      <th className="text-left px-5 py-3 font-medium">Số điện thoại</th>
                      <th className="text-left px-5 py-3 font-medium">Địa chỉ</th>
                      <th className="text-left px-5 py-3 font-medium">Đơn hàng</th>
                      <th className="text-left px-5 py-3 font-medium">Tổng chi tiêu</th>
                      <th className="text-left px-5 py-3 font-medium">Ngày tạo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(c => (
                      <tr key={c.id}
                        onClick={() => handleSelect(c)}
                        className={`border-b border-gray-50 hover:bg-rose-50/30
                          transition cursor-pointer ${selected?.id === c.id ? "bg-rose-50/50" : ""}`}>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-rose-100 flex items-center
                              justify-center text-rose-500 font-bold text-sm shrink-0">
                              {c.name?.charAt(0) || "?"}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-gray-700">{c.name}</p>
                              <p className="text-xs text-gray-400">{c.email || "—"}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-sm text-gray-600">{c.phone || "—"}</td>
                        <td className="px-5 py-3 text-sm text-gray-500 max-w-[160px] truncate">
                          {c.address || "—"}
                        </td>
                        <td className="px-5 py-3">
                          <span className="bg-rose-50 text-rose-500 text-xs font-semibold
                            px-2.5 py-1 rounded-full">
                            {c.total_orders || 0} đơn
                          </span>
                        </td>
                        <td className="px-5 py-3 text-sm font-semibold text-gray-700">
                          {Number(c.total_spent || 0).toLocaleString()}đ
                        </td>
                        <td className="px-5 py-3 text-sm text-gray-400">
                          {c.created_at
                            ? new Date(c.created_at).toLocaleDateString("vi-VN")
                            : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filtered.length === 0 && (
                  <div className="text-center py-12 text-gray-400 text-sm">
                    Không tìm thấy khách hàng nào
                  </div>
                )}
              </div>
            )}
          </div>

          {!loading && (
            <p className="text-xs text-gray-400">
              Tổng cộng <span className="font-semibold text-gray-600">{filtered.length}</span> khách hàng
            </p>
          )}
        </div>

        {/* ── CHI TIẾT ── */}
        {selected && (
          <div className="w-full md:w-80 bg-white rounded-2xl shadow-sm border border-gray-50
            flex flex-col shrink-0 max-h-[calc(100vh-8rem)] overflow-hidden">

            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="font-bold text-gray-800">Chi tiết khách hàng</h3>
              <button onClick={() => setSelected(null)}
                className="w-7 h-7 flex items-center justify-center text-gray-400
                  hover:text-gray-600 hover:bg-gray-100 rounded-lg transition">
                <FiX size={15} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">

              <div className="p-5 text-center border-b border-gray-100">
                <div className="w-16 h-16 rounded-full bg-rose-100 flex items-center
                  justify-center text-rose-500 font-bold text-2xl mx-auto mb-3">
                  {selected.name?.charAt(0) || "?"}
                </div>
                <p className="font-bold text-gray-800 text-lg">{selected.name}</p>
                <p className="text-gray-400 text-sm">{selected.email || "Chưa có email"}</p>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-rose-50 rounded-xl p-3">
                    <p className="text-2xl font-bold text-rose-500">{selected.total_orders || 0}</p>
                    <p className="text-xs text-gray-500 mt-0.5">Đơn hàng</p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-3">
                    <p className="text-lg font-bold text-green-500">
                      {(Number(selected.total_spent || 0) / 1000).toFixed(0)}K
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">Chi tiêu</p>
                  </div>
                </div>
              </div>

              <div className="p-5 space-y-3 border-b border-gray-100">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  Thông tin liên hệ
                </p>
                {selected.phone && (
                  <div className="flex items-center gap-2.5 text-sm text-gray-600">
                    <FiPhone size={14} className="text-rose-300 shrink-0" />
                    {selected.phone}
                  </div>
                )}
                {selected.address && (
                  <div className="flex items-start gap-2.5 text-sm text-gray-600">
                    <FiMapPin size={14} className="text-rose-300 shrink-0 mt-0.5" />
                    {selected.address}
                  </div>
                )}
                {selected.birthday && (
                  <div className="flex items-center gap-2.5 text-sm text-gray-600">
                    <FiCalendar size={14} className="text-rose-300 shrink-0" />
                    {new Date(selected.birthday).toLocaleDateString("vi-VN")}
                  </div>
                )}
                {selected.gender && (
                  <div className="flex items-center gap-2.5 text-sm text-gray-600">
                    <span className="text-rose-300">⚧</span>
                    {selected.gender === "male" ? "Nam"
                      : selected.gender === "female" ? "Nữ"
                      : selected.gender}
                  </div>
                )}
              </div>

              <div className="p-5 space-y-3">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide flex items-center gap-2">
                  <FiShoppingBag size={12} /> Lịch sử đơn hàng
                </p>
                {loadingOrders ? (
                  <div className="flex justify-center py-4">
                    <div className="w-5 h-5 border-2 border-rose-400 border-t-transparent rounded-full animate-spin" />
                  </div>
                ) : orders.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-4">Chưa có đơn hàng</p>
                ) : (
                  <div className="space-y-2">
                    {orders.map(order => (
                      <div key={order.id} className="bg-gray-50 rounded-xl p-3 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-gray-700">#{order.id}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium
                            ${statusColor[order.status] || "bg-gray-100 text-gray-500"}`}>
                            {statusLabel[order.status] || order.status}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-400">
                            {new Date(order.created_at).toLocaleDateString("vi-VN")}
                          </span>
                          <span className="text-sm font-semibold text-rose-500">
                            {Number(order.final_total).toLocaleString()}đ
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}