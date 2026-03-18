import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../services/api";

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || "",
    phone: "",
    address: ""
  });
  const [loading, setLoading] = useState(false);

  // Giỏ hàng trống
  if (cart.length === 0) return (
    <div className="text-center py-24">
      <div className="text-5xl mb-4">🛒</div>
      <p className="text-gray-400 text-lg mb-4">Giỏ hàng trống!</p>
      <Link to="/products"
        className="bg-pink-500 text-white px-6 py-2 rounded-full hover:bg-pink-600 transition">
        Mua sắm ngay
      </Link>
    </div>
  );

  const handleSubmit = async () => {
    if (!form.name || !form.phone || !form.address) {
      alert("Vui lòng điền đầy đủ thông tin!"); return;
    }

    setLoading(true);
    try {
      const result = await api.createOrder({
        user_name: form.name,
        phone: form.phone,
        address: form.address,
        total: totalPrice,
        discount: 0,
        final_total: totalPrice,
        payment_method: "cod",
        note: "",
        items: cart,
      });

      if (result.success) {
        clearCart();
        navigate(`/order-success?id=${result.orderId}`);
      } else {
        alert(`❌ Lỗi: ${result.message}`);
      }
    } catch {
      alert("❌ Lỗi kết nối server!");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">📦 Thông tin đặt hàng</h1>

      {/* Chưa đăng nhập */}
      {!user && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 mb-6 flex items-center justify-between gap-3">
          <p className="text-yellow-700 text-sm">
            💡 Đăng nhập để tự động điền thông tin và theo dõi đơn hàng
          </p>
          <Link to="/login?redirect=/checkout"
            className="bg-yellow-400 text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-yellow-500 transition whitespace-nowrap">
            Đăng nhập
          </Link>
        </div>
      )}

      {/* Đã đăng nhập */}
      {user && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {user.name?.charAt(0)}
          </div>
          <div className="flex-1">
            <p className="font-semibold text-green-700">{user.name}</p>
            <p className="text-green-600 text-sm">{user.email}</p>
          </div>
          <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">
            ✅ Đã đăng nhập
          </span>
        </div>
      )}

      {/* Form thông tin */}
      <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4 mb-6">
        {[
          { label: "Họ và tên", key: "name", placeholder: "Nguyễn Văn A", type: "text" },
          { label: "Số điện thoại", key: "phone", placeholder: "0123 456 789", type: "tel" },
          { label: "Địa chỉ giao hàng", key: "address", placeholder: "123 Đường ABC, TP.HCM", type: "text" },
        ].map(({ label, key, placeholder, type }) => (
          <div key={key}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <input
              type={type}
              placeholder={placeholder}
              value={form[key]}
              onChange={e => setForm({ ...form, [key]: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-pink-400"
            />
          </div>
        ))}
      </div>

      {/* Tóm tắt đơn hàng */}
      <div className="bg-pink-50 rounded-2xl p-4 mb-6">
        <h3 className="font-semibold mb-3">
          🛍️ Tóm tắt đơn hàng ({cart.length} sản phẩm)
        </h3>
        {cart.map(item => (
          <div key={`${item.id}-${item.size}`}
            className="flex justify-between text-sm py-1.5 border-b border-pink-100 last:border-0">
            <div>
              <span className="font-medium">{item.name}</span>
              <span className="text-gray-500 ml-1">x{item.quantity}</span>
              <span className="text-xs text-pink-400 ml-1">({item.size})</span>
            </div>
            <span className="font-medium">
              {(item.price * item.quantity).toLocaleString()}đ
            </span>
          </div>
        ))}
        <div className="mt-3 pt-3 flex justify-between font-bold text-pink-500 text-lg">
          <span>Tổng cộng:</span>
          <span>{totalPrice.toLocaleString()}đ</span>
        </div>
        <p className="text-xs text-gray-400 mt-1">🚚 Miễn phí giao hàng</p>
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-pink-500 text-white py-4 rounded-full font-semibold text-lg hover:bg-pink-600 transition disabled:opacity-50"
      >
        {loading ? "⏳ Đang xử lý..." : "✅ Xác nhận đặt hàng"}
      </button>
    </div>
  );
}