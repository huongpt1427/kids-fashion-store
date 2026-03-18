import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiShoppingCart, FiSearch, FiMenu, FiX } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchText.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchText.trim())}`);
      setSearchOpen(false);
      setSearchText("");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">👧</span>
            <span className="font-bold text-gray-800 text-lg tracking-tight">
              Kids<span className="text-rose-400">Fashion</span>
            </span>
          </Link>

          {/* Nav desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { to: "/", label: "Trang chủ" },
              { to: "/products", label: "Tất cả" },
              { to: "/products?category=Bé gái", label: "Bé gái" },
              { to: "/products?category=Bé trai", label: "Bé trai" },
            ].map(({ to, label }) => (
              <Link key={to} to={to}
                className="px-4 py-2 text-gray-500 hover:text-rose-400 hover:bg-rose-50
                  rounded-full text-sm font-medium transition-all duration-200">
                {label}
              </Link>
            ))}
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-1">

            {/* Search */}
            <button onClick={() => setSearchOpen(!searchOpen)}
              className="w-9 h-9 flex items-center justify-center text-gray-400
                hover:text-rose-400 hover:bg-rose-50 rounded-full transition">
              <FiSearch size={18} />
            </button>

            {/* Cart */}
            <Link to="/cart"
              className="w-9 h-9 flex items-center justify-center text-gray-400
                hover:text-rose-400 hover:bg-rose-50 rounded-full transition relative">
              <FiShoppingCart size={18} />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-400 text-white
                  text-xs rounded-full w-4 h-4 flex items-center justify-center font-medium">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* User - Desktop */}
            <div className="hidden md:flex items-center gap-2 ml-2">
              {user ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 bg-rose-50 px-3 py-1.5 rounded-full">
                    <div className="w-5 h-5 bg-rose-400 rounded-full flex items-center
                      justify-center text-white text-xs font-bold">
                      {user.name?.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-rose-400">
                      {user.name?.split(" ").pop()}
                    </span>
                  </div>
                  <button onClick={handleLogout}
                    className="text-xs text-gray-400 hover:text-red-400 transition
                      px-3 py-1.5 rounded-full hover:bg-red-50">
                    Đăng xuất
                  </button>
                </div>
              ) : (
                <Link to="/login"
                  className="bg-rose-400 text-white px-5 py-2 rounded-full text-sm
                    font-medium hover:bg-rose-500 transition">
                  Đăng nhập
                </Link>
              )}
            </div>

            {/* Hamburger mobile */}
            <button onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center text-gray-400
                hover:text-rose-400 hover:bg-rose-50 rounded-full transition">
              {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Thanh tìm kiếm */}
        {searchOpen && (
          <div className="border-t border-gray-100 py-3">
            <form onSubmit={handleSearch} className="max-w-xl mx-auto flex gap-2">
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm..."
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                autoFocus
                className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-5 py-2
                  focus:outline-none focus:border-rose-300 text-sm text-gray-600"
              />
              <button type="submit"
                className="bg-rose-400 text-white px-5 py-2 rounded-full text-sm
                  hover:bg-rose-500 transition font-medium">
                Tìm
              </button>
              <button type="button" onClick={() => setSearchOpen(false)}
                className="w-9 h-9 flex items-center justify-center text-gray-400
                  hover:text-gray-600 hover:bg-gray-100 rounded-full transition">
                <FiX size={16} />
              </button>
            </form>
          </div>
        )}

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-1">
            {[
              { to: "/", label: "🏠 Trang chủ" },
              { to: "/products", label: "🛍️ Tất cả sản phẩm" },
              { to: "/products?category=Bé gái", label: "👧 Bé gái" },
              { to: "/products?category=Bé trai", label: "👦 Bé trai" },
            ].map(({ to, label }) => (
              <Link key={to} to={to}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2.5 text-gray-500 hover:text-rose-400
                  hover:bg-rose-50 rounded-xl text-sm font-medium transition">
                {label}
              </Link>
            ))}

            <div className="border-t border-gray-100 pt-3 mt-3 px-4">
              {user ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-rose-400 rounded-full flex items-center
                      justify-center text-white font-bold text-sm">
                      {user.name?.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 text-sm">{user.name}</p>
                      <p className="text-gray-400 text-xs">{user.email}</p>
                    </div>
                  </div>
                  <button onClick={() => { handleLogout(); setMenuOpen(false); }}
                    className="text-sm text-red-400 hover:underline">
                    Đăng xuất
                  </button>
                </div>
              ) : (
                <Link to="/login" onClick={() => setMenuOpen(false)}
                  className="block bg-rose-400 text-white text-center py-2.5 rounded-full
                    font-medium hover:bg-rose-500 transition text-sm">
                  Đăng nhập
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}