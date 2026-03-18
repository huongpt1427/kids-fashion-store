import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FiStar } from "react-icons/fi";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  // API trả về original_price, file local dùng originalPrice
  const originalPrice = product.original_price || product.originalPrice || 0;
  const price = product.price || 0;

  const discount = originalPrice > 0
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
      <Link to={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover object-top hover:scale-105 transition duration-300"
        />
      </Link>

      <div className="p-3">
        <span className={`text-xs px-2 py-0.5 rounded-full ${
          product.category === "Bé gái"
            ? "bg-pink-100 text-pink-500"
            : "bg-blue-100 text-blue-500"
        }`}>
          {product.category}
        </span>

        <Link to={`/products/${product.id}`}>
          <h3 className="font-semibold mt-1 text-sm line-clamp-2 hover:text-pink-500 transition">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mt-1">
          <FiStar className="text-yellow-400 fill-yellow-400 text-xs" />
          <span className="text-xs text-gray-500">
            {product.rating} ({product.sold} đã bán)
          </span>
        </div>

        <div className="flex items-center gap-2 mt-1 flex-wrap">
          <span className="text-pink-500 font-bold text-sm">
            {price.toLocaleString()}đ
          </span>
          <span className="text-gray-400 text-xs line-through">
            {originalPrice.toLocaleString()}đ
          </span>
          {discount > 0 && (
            <span className="text-xs bg-red-100 text-red-500 px-1 rounded">
              -{discount}%
            </span>
          )}
        </div>

        <button
          onClick={() => addToCart(product, product.sizes?.[0])}
          className="mt-2 w-full bg-pink-500 text-white text-sm py-1.5 rounded-full hover:bg-pink-600 transition"
        >
          🛒 Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}