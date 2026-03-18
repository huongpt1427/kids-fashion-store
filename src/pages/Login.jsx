import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.email || !form.password) {
      setError("Vui lòng điền đầy đủ thông tin!"); return;
    }
    if (!isLogin && !form.name) {
      setError("Vui lòng nhập họ tên!"); return;
    }

    setLoading(true);
    try {
      let result;
      if (isLogin) {
        result = await api.login(form.email, form.password);
      } else {
        result = await api.register(form.name, form.email, form.password);
      }

      if (result.success) {
        if (isLogin) {
          login(result.user, result.token); // ← Lưu vào AuthContext
          // Nếu đang ở trang checkout thì quay lại checkout
          const redirect = new URLSearchParams(window.location.search).get("redirect");
          navigate(redirect || "/");
        } else {
          alert("🎉 Đăng ký thành công! Vui lòng đăng nhập.");
          setIsLogin(true);
        }
      } else {
        setError(result.message);
      }
    } catch {
      setError("Lỗi kết nối server!");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-lg p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-bold text-pink-500">
            👧 KidsFashion
          </Link>
          <p className="text-gray-500 mt-2">
            {isLogin ? "Chào mừng bạn quay lại!" : "Tạo tài khoản mới"}
          </p>
        </div>

        {/* Tab */}
        <div className="flex bg-gray-100 rounded-full p-1 mb-6">
          <button onClick={() => { setIsLogin(true); setError(""); }}
            className={`flex-1 py-2 rounded-full font-medium transition ${
              isLogin ? "bg-white text-pink-500 shadow-sm" : "text-gray-500"
            }`}>
            Đăng nhập
          </button>
          <button onClick={() => { setIsLogin(false); setError(""); }}
            className={`flex-1 py-2 rounded-full font-medium transition ${
              !isLogin ? "bg-white text-pink-500 shadow-sm" : "text-gray-500"
            }`}>
            Đăng ký
          </button>
        </div>

        <div className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Họ và tên</label>
              <input type="text" placeholder="Nguyễn Văn A"
                value={form.name}
                onChange={e => setForm({...form, name: e.target.value})}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-pink-400" />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" placeholder="example@email.com"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-pink-400" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mật khẩu</label>
            <input type="password" placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-pink-400" />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button onClick={handleSubmit} disabled={loading}
            className="w-full bg-pink-500 text-white py-3 rounded-full font-semibold hover:bg-pink-600 transition text-lg disabled:opacity-50">
            {loading ? "⏳ Đang xử lý..." : isLogin ? "Đăng nhập" : "Đăng ký ngay"}
          </button>
        </div>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 border-t border-gray-200"></div>
          <span className="text-gray-400 text-sm">hoặc</span>
          <div className="flex-1 border-t border-gray-200"></div>
        </div>

        <Link to="/"
          className="block text-center text-gray-500 hover:text-pink-500 transition text-sm">
          ← Tiếp tục mua sắm không cần đăng nhập
        </Link>
      </div>
    </div>
  );
}