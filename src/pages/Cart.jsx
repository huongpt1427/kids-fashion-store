import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { FiTrash2, FiMinus, FiPlus } from "react-icons/fi";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cart.length === 0) return (
    <div className="text-center py-24">
      <div className="text-6xl mb-4">🛒</div>
      <p className="text-gray-500 text-lg mb-6">Giỏ hàng trống</p>
      <Link to="/products"
        className="bg-pink-500 text-white px-6 py-3 rounded-full hover:bg-pink-600 transition">
        Mua sắm ngay
      </Link>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">🛒 Giỏ hàng</h1>

      <div className="space-y-4 mb-8">
        {cart.map(item => (
          <div key={`${item.id}-${item.size}`}
            className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm">
            <img src={item.image} alt={item.name}
              className="w-20 h-20 object-cover rounded-xl" />
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-sm text-gray-500">Size: {item.size}</p>
              <p className="text-pink-500 font-bold">
                {item.price.toLocaleString()}đ
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center hover:bg-pink-100">
                <FiMinus size={12} />
              </button>
              <span className="w-6 text-center font-medium">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center hover:bg-pink-100">
                <FiPlus size={12} />
              </button>
            </div>
            <button onClick={() => removeFromCart(item.id, item.size)}
              className="text-red-400 hover:text-red-600 ml-2">
              <FiTrash2 />
            </button>
          </div>
        ))}
      </div>

      {/* Tổng tiền */}
      <div className="bg-white rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between text-lg font-bold mb-4">
          <span>Tổng cộng:</span>
          <span className="text-pink-500">{totalPrice.toLocaleString()}đ</span>
        </div>
        <Link to="/checkout"
          className="block text-center bg-pink-500 text-white py-3 rounded-full font-semibold hover:bg-pink-600 transition">
          Đặt hàng →
        </Link>
      </div>
    </div>
  );
}