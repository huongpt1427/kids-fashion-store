import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import ProductCard from "../components/ProductCard";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=1400&q=80",
    tag: "🌸 Bộ sưu tập mới",
    title: "Thời Trang Bé Gái",
    subtitle: "Xinh xắn - Dễ thương - An toàn",
    cta: "Khám phá ngay",
    link: "/products?category=Bé gái",
    color: "from-pink-400/50 to-pink-800/30",
  },
  {
    image: "https://images.unsplash.com/photo-1503919005314-30d93d07d823?w=1400&q=80",
    tag: "👦 Phong cách năng động",
    title: "Thời Trang Bé Trai",
    subtitle: "Năng động - Thoải mái - Cá tính",
    cta: "Xem bộ sưu tập",
    link: "/products?category=Bé trai",
    color: "from-blue-400/50 to-blue-800/30",
  },
  {
    image: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=1400&q=80",
    tag: "🎉 Ưu đãi đặc biệt",
    title: "Giảm Đến 40%",
    subtitle: "Cho tất cả sản phẩm mùa hè",
    cta: "Mua ngay",
    link: "/products",
    color: "from-rose-400/50 to-rose-800/30",
  },
];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    api.getProducts().then(res => {
      if (res.success) setProducts(res.data.slice(0, 8));
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timerRef.current);
  }, []);

  const goTo = (index) => {
    if (animating) return;
    setAnimating(true);
    clearInterval(timerRef.current);
    setCurrent(index);
    setTimeout(() => setAnimating(false), 700);
  };

  const goNext = () => goTo((current + 1) % slides.length);
  const goPrev = () => goTo((current - 1 + slides.length) % slides.length);

  return (
    <div>

      {/* ── SLIDESHOW ──────────────────────────────────────── */}
      <section className="relative h-[360px] md:h-[440px] overflow-hidden bg-gray-100">

        {slides.map((slide, i) => (
          <div key={i} className="absolute inset-0 transition-opacity duration-700"
            style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 1 : 0 }}>

            {/* Ảnh zoom nhẹ */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[7000ms]"
              style={{
                backgroundImage: `url(${slide.image})`,
                transform: i === current ? "scale(1.06)" : "scale(1)",
              }}
            />

            {/* Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.color}`} />

            {/* Nội dung */}
            <div className="relative z-10 h-full flex items-center">
              <div className="max-w-6xl mx-auto px-8 w-full">
                <div className="max-w-md transition-all duration-700"
                  style={{
                    opacity: i === current ? 1 : 0,
                    transform: i === current ? "translateY(0)" : "translateY(24px)",
                  }}>

                  <span className="inline-block bg-white/25 backdrop-blur-sm text-white
                    text-xs px-3 py-1 rounded-full mb-3 border border-white/30 font-medium">
                    {slide.tag}
                  </span>

                  <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 leading-tight drop-shadow">
                    {slide.title}
                  </h1>

                  <p className="text-white/85 text-base md:text-lg mb-6 drop-shadow">
                    {slide.subtitle}
                  </p>

                  <Link to={slide.link}
                    className="inline-flex items-center gap-2 bg-white text-rose-500
                      px-6 py-2.5 rounded-full font-semibold text-sm shadow-md
                      hover:bg-rose-500 hover:text-white transition-all duration-300 hover:scale-105">
                    {slide.cta} →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Prev / Next */}
        <button onClick={goPrev}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9
            bg-white/20 backdrop-blur-sm hover:bg-white/40 text-white rounded-full
            flex items-center justify-center transition border border-white/30 text-lg">
          ‹
        </button>
        <button onClick={goNext}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9
            bg-white/20 backdrop-blur-sm hover:bg-white/40 text-white rounded-full
            flex items-center justify-center transition border border-white/30 text-lg">
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
          {slides.map((_, i) => (
            <button key={i} onClick={() => goTo(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/50 hover:bg-white/80"
              }`} />
          ))}
        </div>

        {/* Số slide */}
        <div className="absolute bottom-4 right-5 z-20 text-white/60 text-xs font-medium">
          {current + 1} / {slides.length}
        </div>
      </section>

      {/* ── STATS BAR ──────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-3 grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          {[
            { icon: "🚚", text: "Miễn phí giao hàng" },
            { icon: "✅", text: "Chất liệu an toàn" },
            { icon: "🔄", text: "Đổi trả 7 ngày" },
            { icon: "💬", text: "Hỗ trợ 24/7" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-center gap-2
              text-sm text-gray-500 font-medium py-1">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── DANH MỤC ───────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-1">Danh mục sản phẩm</h2>
          <p className="text-gray-400 text-sm">Chọn cho bé yêu của bạn</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Link to="/products?category=Bé gái"
            className="group relative overflow-hidden rounded-2xl h-48 md:h-60">
            <img
              src="https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&q=80"
              alt="Bé gái"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pink-500/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <div className="text-2xl mb-0.5">👧</div>
              <h3 className="text-xl font-bold">Bé gái</h3>
              <p className="text-white/75 text-xs mt-0.5 group-hover:translate-x-1 transition-transform">
                Khám phá →
              </p>
            </div>
          </Link>

          <Link to="/products?category=Bé trai"
            className="group relative overflow-hidden rounded-2xl h-48 md:h-60">
            <img
              src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&q=80"
              alt="Bé trai"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-blue-500/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <div className="text-2xl mb-0.5">👦</div>
              <h3 className="text-xl font-bold">Bé trai</h3>
              <p className="text-white/75 text-xs mt-0.5 group-hover:translate-x-1 transition-transform">
                Khám phá →
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* ── SẢN PHẨM NỔI BẬT ──────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 pb-12">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">🔥 Sản phẩm nổi bật</h2>
            <p className="text-gray-400 text-sm mt-0.5">Được yêu thích nhất tuần này</p>
          </div>
          <Link to="/products"
            className="text-rose-400 hover:text-rose-500 text-sm font-medium
              flex items-center gap-1 hover:gap-2 transition-all">
            Xem tất cả →
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-3 border-rose-400 border-t-transparent
              rounded-full animate-spin" />
            <p className="text-gray-400 mt-2 text-sm">Đang tải...</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      {/* ── BANNER CUỐI ────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-rose-50 border-t border-rose-100 py-10 px-4 text-center">
        <div className="relative z-10 max-w-xl mx-auto">
          <div className="text-4xl mb-3">🎁</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">
            Đăng ký nhận ưu đãi
          </h2>
          <p className="text-gray-400 text-sm mb-5">
            Giảm 10% cho đơn hàng đầu tiên khi đăng ký thành viên!
          </p>
          <Link to="/login"
            className="inline-block bg-rose-400 text-white px-7 py-2.5 rounded-full
              font-semibold text-sm hover:bg-rose-500 transition hover:scale-105 shadow-sm">
            Đăng ký ngay 🌸
          </Link>
        </div>
        <div className="absolute top-0 left-0 w-32 h-32 bg-rose-100 rounded-full -translate-x-16 -translate-y-16" />
        <div className="absolute bottom-0 right-0 w-40 h-40 bg-rose-100 rounded-full translate-x-16 translate-y-16" />
      </section>

    </div>
  );
}