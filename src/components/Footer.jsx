import { Link } from "react-router-dom";
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiInstagram } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100">

      {/* Main footer */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">👧</span>
              <span className="font-bold text-gray-800 text-lg">
                Kids<span className="text-rose-400">Fashion</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Thời trang trẻ em chất lượng cao, an toàn và dễ thương cho bé yêu của bạn.
            </p>
            <div className="flex gap-2">
              <a href="#" className="w-8 h-8 bg-white border border-gray-200 rounded-full
                flex items-center justify-center text-gray-400 hover:text-rose-400
                hover:border-rose-200 transition">
                <FiFacebook size={14} />
              </a>
              <a href="#" className="w-8 h-8 bg-white border border-gray-200 rounded-full
                flex items-center justify-center text-gray-400 hover:text-rose-400
                hover:border-rose-200 transition">
                <FiInstagram size={14} />
              </a>
            </div>
          </div>

          {/* Danh mục */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wide">
              Danh mục
            </h4>
            <ul className="space-y-2.5">
              {[
                { to: "/products", label: "Tất cả sản phẩm" },
                { to: "/products?category=Bé gái", label: "Bé gái" },
                { to: "/products?category=Bé trai", label: "Bé trai" },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}
                    className="text-gray-400 hover:text-rose-400 text-sm transition">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hỗ trợ */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wide">
              Hỗ trợ
            </h4>
            <ul className="space-y-2.5">
              {[
                "Chính sách đổi trả",
                "Hướng dẫn chọn size",
                "Câu hỏi thường gặp",
                "Theo dõi đơn hàng",
              ].map(label => (
                <li key={label}>
                  <a href="#"
                    className="text-gray-400 hover:text-rose-400 text-sm transition">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Liên hệ */}
          <div>
            <h4 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wide">
              Liên hệ
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <FiMapPin size={14} className="mt-0.5 text-rose-300 shrink-0" />
                123 Nguyễn Huệ, Q.1, TP.HCM
              </li>
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <FiPhone size={14} className="text-rose-300 shrink-0" />
                0901 234 567
              </li>
              <li className="flex items-center gap-2.5 text-sm text-gray-400">
                <FiMail size={14} className="text-rose-300 shrink-0" />
                hello@kidsfashion.vn
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col md:flex-row
          items-center justify-between gap-2">
          <p className="text-gray-400 text-xs">
            © 2026 KidsFashion. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["Điều khoản", "Bảo mật", "Cookie"].map(item => (
              <a key={item} href="#"
                className="text-gray-400 hover:text-rose-400 text-xs transition">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}