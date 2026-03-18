import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { useCart } from "../context/CartContext";
import { FiStar, FiArrowLeft, FiShoppingCart } from "react-icons/fi";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState(null);
  const [added, setAdded] = useState(false);

    useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setSelectedSize(null);

      const res = await api.getProduct(id);
      if (res.success) {
        setProduct(res.data);
        const r = await api.getProducts({ category: res.data.category });
        if (r.success) {
          setRelated(r.data.filter(p => p.id !== parseInt(id)).slice(0, 4));
        }
      }
      setLoading(false);
    };

    fetchData();
  }, [id]);

  if (loading) return (
    <div className="text-center py-24">
      <div className="text-4xl animate-bounce inline-block">🌸</div>
      <p className="text-gray-400 mt-2">Đang tải...</p>
    </div>
  );

  if (!product) return (
    <div className="text-center py-24">
      <p className="text-gray-400 text-lg">Không tìm thấy sản phẩm</p>
      <button onClick={() => navigate("/products")}
        className="mt-4 bg-pink-500 text-white px-6 py-2 rounded-full">
        Quay lại
      </button>
    </div>
  );

  // API trả về original_price (snake_case)
  const originalPrice = product.original_price || product.originalPrice;
  const discount = Math.round(((originalPrice - product.price) / originalPrice) * 100);

  const handleAddToCart = () => {
    if (!selectedSize) { alert("Vui lòng chọn độ tuổi!"); return; }
    addToCart({ ...product, originalPrice }, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">

      {/* Nút quay lại */}
      <button onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-pink-500 mb-6 transition">
        <FiArrowLeft /> Quay lại
      </button>

      {/* Card chính */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* Ảnh */}
          <div className="relative">
            <img src={product.image} alt={product.name}
              className="w-full h-96 object-cover object-top" />
            <span className="absolute top-4 left-4 bg-red-500 text-white text-sm px-3 py-1 rounded-full">
              -{discount}%
            </span>
          </div>

          {/* Thông tin */}
          <div className="p-8 flex flex-col gap-4">

            <span className={`w-fit text-sm px-3 py-1 rounded-full ${
              product.category === "Bé gái"
                ? "bg-pink-100 text-pink-500"
                : "bg-blue-100 text-blue-500"
            }`}>
              {product.category}
            </span>

            <h1 className="text-2xl font-bold">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1,2,3,4,5].map(star => (
                  <FiStar key={star}
                    className={`text-lg ${star <= Math.round(product.rating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"}`} />
                ))}
              </div>
              <span className="text-gray-500 text-sm">
                {product.rating} ({product.sold} đã bán)
              </span>
            </div>

            {/* Giá */}
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-3xl font-bold text-pink-500">
                {product.price.toLocaleString()}đ
              </span>
              <span className="text-gray-400 line-through text-lg">
                {originalPrice.toLocaleString()}đ
              </span>
              <span className="bg-red-100 text-red-500 text-sm px-2 py-0.5 rounded-full">
                -{discount}%
              </span>
            </div>

            {/* Tồn kho theo size */}
            <div>
              <p className="font-semibold mb-3">
                Chọn độ tuổi:
                {selectedSize && (
                  <span className="ml-2 text-pink-500 font-normal text-sm">
                    ✅ Đã chọn: {selectedSize}
                  </span>
                )}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition ${
                      selectedSize === size
                        ? "border-pink-500 bg-pink-50 text-pink-500"
                        : "border-gray-200 hover:border-pink-300 text-gray-600"
                    }`}>
                    {size}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-2">
                💡 Chọn size theo độ tuổi thực tế của bé
              </p>
            </div>

            {/* Nút thêm giỏ */}
            <button onClick={handleAddToCart}
              className={`w-full py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition ${
                added
                  ? "bg-green-500 text-white"
                  : "bg-pink-500 text-white hover:bg-pink-600"
              }`}>
              <FiShoppingCart />
              {added ? "✅ Đã thêm vào giỏ!" : "Thêm vào giỏ hàng"}
            </button>

          </div>
        </div>
      </div>

      {/* Đánh giá */}
      <ReviewSection />

      {/* Sản phẩm liên quan */}
      {related.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4">👗 Sản phẩm liên quan</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map(p => (
              <div key={p.id}
                onClick={() => navigate(`/products/${p.id}`)}
                className="bg-white rounded-2xl shadow hover:shadow-lg transition cursor-pointer overflow-hidden">
                <img src={p.image} alt={p.name}
                  className="w-full h-40 object-cover object-top" />
                <div className="p-3">
                  <p className="font-semibold text-sm line-clamp-1">{p.name}</p>
                  <p className="text-pink-500 font-bold text-sm mt-1">
                    {p.price.toLocaleString()}đ
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

// ─── Component Đánh Giá ──────────────────────────────────────────────────────
function ReviewSection() {
  const [reviews, setReviews] = useState([
    { id: 1, name: "Nguyễn Thị Lan", rating: 5,
      comment: "Sản phẩm rất đẹp, chất vải mềm mịn, bé nhà mình rất thích!",
      date: "20/02/2025" },
    { id: 2, name: "Trần Văn Minh", rating: 4,
      comment: "Giao hàng nhanh, sản phẩm đúng mô tả. Sẽ ủng hộ tiếp!",
      date: "15/02/2025" },
  ]);
  const [newReview, setNewReview] = useState({ name: "", rating: 5, comment: "" });

  const handleSubmit = () => {
    if (!newReview.name || !newReview.comment) {
      alert("Vui lòng điền đầy đủ thông tin!"); return;
    }
    setReviews(prev => [...prev, {
      ...newReview,
      id: Date.now(),
      date: new Date().toLocaleDateString("vi-VN"),
    }]);
    setNewReview({ name: "", rating: 5, comment: "" });
  };

  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold mb-6">⭐ Đánh giá sản phẩm</h2>

      <div className="space-y-4 mb-8">
        {reviews.map(r => (
          <div key={r.id} className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 font-bold">
                  {r.name.charAt(0)}
                </div>
                <span className="font-semibold">{r.name}</span>
              </div>
              <span className="text-gray-400 text-sm">{r.date}</span>
            </div>
            <div className="flex mb-2">
              {[1,2,3,4,5].map(s => (
                <FiStar key={s} className={`text-sm ${s <= r.rating
                  ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}`} />
              ))}
            </div>
            <p className="text-gray-600 text-sm">{r.comment}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <h3 className="font-bold mb-4">✍️ Viết đánh giá của bạn</h3>
        <div className="space-y-3">
          <input type="text" placeholder="Tên của bạn"
            value={newReview.name}
            onChange={e => setNewReview({...newReview, name: e.target.value})}
            className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-pink-400" />

          <div className="flex items-center gap-1">
            <span className="text-sm text-gray-600 mr-2">Đánh giá:</span>
            {[1,2,3,4,5].map(s => (
              <FiStar key={s}
                onClick={() => setNewReview({...newReview, rating: s})}
                className={`text-2xl cursor-pointer transition ${
                  s <= newReview.rating
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-300 hover:text-yellow-300"
                }`} />
            ))}
          </div>

          <textarea placeholder="Nhận xét của bạn về sản phẩm..."
            value={newReview.comment}
            onChange={e => setNewReview({...newReview, comment: e.target.value})}
            rows={3}
            className="w-full border border-gray-200 rounded-xl px-4 py-2 focus:outline-none focus:border-pink-400 resize-none" />

          <button onClick={handleSubmit}
            className="bg-pink-500 text-white px-6 py-2 rounded-full hover:bg-pink-600 transition font-medium">
            Gửi đánh giá
          </button>
        </div>
      </div>
    </div>
  );
}