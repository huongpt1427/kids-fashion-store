import { Link, useSearchParams } from "react-router-dom";

export default function OrderSuccess() {
  const [params] = useSearchParams();
  const orderId = params.get("id");

  return (
    <div className="min-h-screen bg-pink-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-lg p-10 text-center max-w-md w-full">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-2xl font-bold text-green-500 mb-2">
          Đặt hàng thành công!
        </h1>
        <p className="text-gray-500 mb-2">
          Mã đơn hàng của bạn: <span className="font-bold text-pink-500">#{orderId}</span>
        </p>
        <p className="text-gray-400 text-sm mb-8">
          Chúng tôi sẽ liên hệ xác nhận và giao hàng sớm nhất có thể 🚚
        </p>
        <div className="flex gap-3 justify-center">
          <Link to="/"
            className="bg-pink-500 text-white px-6 py-2 rounded-full hover:bg-pink-600 transition font-medium">
            Về trang chủ
          </Link>
          <Link to="/products"
            className="bg-gray-100 text-gray-600 px-6 py-2 rounded-full hover:bg-gray-200 transition font-medium">
            Tiếp tục mua
          </Link>
        </div>
      </div>
    </div>
  );
}