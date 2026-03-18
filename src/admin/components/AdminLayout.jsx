import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  FiGrid, FiShoppingBag, FiPackage, FiUsers,
  FiTruck, FiBarChart2, FiMenu, FiX, FiLogOut, FiChevronRight
} from "react-icons/fi";

const menuItems = [
  { path: "/admin",           label: "Tổng quan",       icon: FiGrid },
  { path: "/admin/orders",    label: "Đơn hàng",        icon: FiShoppingBag },
  { path: "/admin/products",  label: "Sản phẩm",        icon: FiPackage },
  { path: "/admin/customers", label: "Khách hàng",      icon: FiUsers },
  { path: "/admin/imports",   label: "Nhập hàng",       icon: FiBarChart2 },
  { path: "/admin/suppliers", label: "Nhà cung cấp",    icon: FiTruck },
];

export default function AdminLayout({ children, title }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">

      {/* ── SIDEBAR ─────────────────────────────── */}
      <aside className={`${sidebarOpen ? "w-56" : "w-16"} bg-white border-r border-gray-100
        flex flex-col transition-all duration-300 shrink-0`}>

        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100">
          {sidebarOpen && (
            <Link to="/" className="flex items-center gap-2">
              <span className="text-xl">👧</span>
              <span className="font-bold text-gray-800 text-sm">
                Kids<span className="text-rose-400">Fashion</span>
              </span>
            </Link>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-8 h-8 flex items-center justify-center text-gray-400
              hover:text-rose-400 hover:bg-rose-50 rounded-lg transition">
            {sidebarOpen ? <FiX size={16} /> : <FiMenu size={16} />}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 py-4 space-y-1 px-2 overflow-y-auto">
         {menuItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
                <Link key={item.path} to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm
                    font-medium transition-all group ${
                    active
                    ? "bg-rose-50 text-rose-500"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                }`}>
                <Icon size={18} className={active ? "text-rose-400" : "text-gray-400 group-hover:text-gray-600"} />
                {sidebarOpen && <span>{item.label}</span>}
                {sidebarOpen && active && (
                    <FiChevronRight size={14} className="ml-auto text-rose-300" />
                )}
                </Link>
            );
            })}

        </nav>

        {/* User info */}
        <div className="border-t border-gray-100 p-3">
          {sidebarOpen ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-rose-100 rounded-full flex items-center
                justify-center text-rose-500 font-bold text-sm shrink-0">
                {user?.name?.charAt(0) || "A"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-700 truncate">{user?.name}</p>
                <p className="text-xs text-gray-400 truncate">{user?.email}</p>
              </div>
              <button onClick={handleLogout}
                className="w-7 h-7 flex items-center justify-center text-gray-400
                  hover:text-red-400 hover:bg-red-50 rounded-lg transition">
                <FiLogOut size={14} />
              </button>
            </div>
          ) : (
            <button onClick={handleLogout}
              className="w-full flex items-center justify-center text-gray-400
                hover:text-red-400 hover:bg-red-50 rounded-lg p-2 transition">
              <FiLogOut size={16} />
            </button>
          )}
        </div>
      </aside>

      {/* ── MAIN CONTENT ────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-100 flex items-center
          justify-between px-6 shrink-0">
          <h1 className="text-lg font-bold text-gray-800">{title}</h1>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-rose-50 text-rose-400 px-3 py-1 rounded-full font-medium">
              Admin Panel
            </span>
            <Link to="/" target="_blank"
              className="text-xs text-gray-400 hover:text-rose-400 transition">
              Xem website →
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}