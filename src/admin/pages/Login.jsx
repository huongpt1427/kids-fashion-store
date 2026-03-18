import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function Login() {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const params = new URLSearchParams(window.location.search);
  const redirect = params.get("redirect") || "/";

  const handleSubmit = async () => {
    setError("");
    if (!form.email || !form.password) {
      setError("Vui lòng điền đầy đủ thông tin!"); return;
    }
    setLoading(true);
    try {
      if (tab === "login") {
        const res = await api.login({ email: form.email, password: form.password });
        if (res.success) {
          login(res.user, res.token);
          navigate(redirect);
        } else {
          setError(res.message || "Email hoặc mật khẩu không đúng!");
        }
      } else {
        if (!form.name) { setError("Vui lòng nhập họ tên!"); setLoading(false); return; }
        const res = await api.register({ name: form.name, email: form.email, password: form.password });
        if (res.success) {
          const loginRes = await api.login({ email: form.email, password: form.password });
          if (loginRes.success) {
            login(loginRes.user, loginRes.token);
            navigate(redirect);
          }
        } else {
          setError(res.message || "Đăng ký thất bại!");
        }
      }
    } catch {
      setError("Lỗi kết nối server!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-rose-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 w-full max-w-sm p-8">

        <div className="text-center mb-6">
          <div className="text-4xl mb-2">👧</div>
          <h1 className="text-2xl font-bold text-rose-400">KidsFashion</h1>
          <p className="text-gray-400 text-sm mt-1">Chào mừng bạn quay lại!</p>
        </div>

        <div className="flex bg-gray-100 rounded-2xl p-1 mb-6">
          {["login", "register"].map(t => (
            <button key={t} onClick={() => { setTab(t); setError(""); }}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${
                tab === t ? "bg-white shadow-sm text-gray-800" : "text-gray-400"
              }`}>
              {t === "login" ? "Đăng nhập" : "Đăng ký"}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {tab === "register" && (
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Họ và tên</label>
              <input type="text" placeholder="Nguyễn Văn A"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm
                  focus:outline-none focus:border-rose-300"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
            <input type="email" placeholder="example@email.com"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm
                focus:outline-none focus:border-rose-300"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Mật khẩu</label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm({ ...form, password: e.target.value })}
                onKeyDown={e => e.key === "Enter" && handleSubmit()}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-11 text-sm
                  focus:outline-none focus:border-rose-300"
              />
              <button type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400
                  hover:text-gray-600 transition">
                {showPass ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-400 text-sm text-center bg-red-50 py-2 rounded-xl px-3">
              {error}
            </p>
          )}

          <button onClick={handleSubmit} disabled={loading}
            className="w-full bg-rose-400 text-white py-3 rounded-xl font-semibold
              hover:bg-rose-500 transition disabled:opacity-50 mt-2">
            {loading ? "⏳ Đang xử lý..." : tab === "login" ? "Đăng nhập" : "Đăng ký"}
          </button>
        </div>

        <div className="text-center mt-4 space-y-2">
          <p className="text-gray-300 text-xs">hoặc</p>
          <Link to="/"
            className="text-sm text-gray-400 hover:text-rose-400 transition">
            ← Tiếp tục mua sắm không cần đăng nhập
          </Link>
        </div>
      </div>
    </div>
  );
}