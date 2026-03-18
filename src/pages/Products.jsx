import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const [selected, setSelected] = useState(categoryParam || "Tất cả");

  const categories = ["Tất cả", "Bé gái", "Bé trai"];

  const filtered = selected === "Tất cả"
    ? products
    : products.filter(p => p.category === selected);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">🛍️ Tất cả sản phẩm</h1>

      {/* Filter */}
      <div className="flex gap-3 mb-6">
        {categories.map(c => (
          <button key={c}
            onClick={() => setSelected(c)}
            className={`px-4 py-2 rounded-full font-medium transition ${
              selected === c
                ? "bg-pink-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-pink-100"
            }`}>
            {c}
          </button>
        ))}
      </div>

      {/* Grid sản phẩm */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          Không có sản phẩm nào 😢
        </div>
      )}
    </div>
  );
}