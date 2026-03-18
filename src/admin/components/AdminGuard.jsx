import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminGuard({ children }) {
  const { user, token } = useAuth();

  if (!token || !user) {
    return <Navigate to="/login?redirect=/admin" replace />;
  }

  if (user.role !== "admin") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🚫</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Không có quyền truy cập</h1>
          <p className="text-gray-400 mb-6">Bạn không có quyền vào trang quản trị.</p>
          <a href="/"
            className="bg-rose-400 text-white px-6 py-2.5 rounded-full
              font-medium hover:bg-rose-500 transition">
            Về trang chủ
          </a>
        </div>
      </div>
    );
  }

  return children;
}