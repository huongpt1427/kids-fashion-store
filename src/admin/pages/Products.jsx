import { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck } from "react-icons/fi";

const SIZES = ["0-6 tháng", "6-12 tháng", "12-24 tháng", "24-36 tháng", "4-6 tuổi"];
const CATEGORIES = ["Bé gái", "Bé trai"];

const emptyForm = {
  name: "", price: "", original_price: "", cost_price: "",
  image: "", category: "Bé gái", description: "",
  sizes: { "0-6 tháng": 0, "6-12 tháng": 0, "12-24 tháng": 0, "24-36 tháng": 0, "4-6 tuổi": 0 },
};

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      if (data.success) setProducts(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const openAdd = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(true);
  };

  const openEdit = (p) => {
    const sizeMap = { ...emptyForm.sizes };
    if (p.size_details) {
      p.size_details.forEach(s => { sizeMap[s.size] = s.stock; });
    }
    setForm({
      name: p.name, price: p.price, original_price: p.original_price || "",
      cost_price: p.cost_price || "", image: p.image || "",
      category: p.category, description: p.description || "", sizes: sizeMap,
    });
    setEditId(p.id);
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.price || !form.category) {
      alert("Vui lòng điền tên, giá và danh mục!"); return;
    }
    setSaving(true);
    try {
      const body = {
        name: form.name,
        price: Number(form.price),
        original_price: Number(form.original_price) || Number(form.price),
        cost_price: Number(form.cost_price) || 0,
        image: form.image,
        category: form.category,
        description: form.description,
        sizes: Object.entries(form.sizes).map(([size, stock]) => ({ size, stock: Number(stock) })),
      };
      const url = editId
        ? `http://localhost:5000/api/products/${editId}`
        : "http://localhost:5000/api/products";
      const res = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success) { fetchProducts(); setShowForm(false); }
      else alert("Lỗi: " + data.message);
    } catch {
      alert("Lỗi kết nối server!");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Xóa sản phẩm này?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/products/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) fetchProducts();
      else alert("Lỗi xóa sản phẩm!");
    } catch { alert("Lỗi kết nối!"); }
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminLayout title="Quản lý sản phẩm">
      <div className="space-y-4">

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4">
          <input type="text" placeholder="🔍 Tìm sản phẩm..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="flex-1 max-w-xs bg-white border border-gray-200 rounded-xl
              px-4 py-2 text-sm focus:outline-none focus:border-rose-300"
          />
          <button onClick={openAdd}
            className="flex items-center gap-2 bg-rose-400 text-white px-5 py-2
              rounded-xl text-sm font-medium hover:bg-rose-500 transition shadow-sm">
            <FiPlus size={16} /> Thêm sản phẩm
          </button>
        </div>

        {/* Bảng sản phẩm */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-48">
              <div className="w-7 h-7 border-4 border-rose-400 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-gray-400 uppercase border-b border-gray-100">
                    <th className="text-left px-5 py-3 font-medium">Sản phẩm</th>
                    <th className="text-left px-5 py-3 font-medium">Danh mục</th>
                    <th className="text-left px-5 py-3 font-medium">Giá bán</th>
                    <th className="text-left px-5 py-3 font-medium">Giá gốc</th>
                    <th className="text-left px-5 py-3 font-medium">Đã bán</th>
                    <th className="text-left px-5 py-3 font-medium">Trạng thái</th>
                    <th className="text-left px-5 py-3 font-medium">Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.image} alt={p.name}
                            className="w-10 h-10 rounded-xl object-cover bg-gray-100"
                            onError={e => e.target.src = "https://via.placeholder.com/40"}
                          />
                          <div>
                            <p className="text-sm font-semibold text-gray-700">{p.name}</p>
                            <p className="text-xs text-gray-400">#{p.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          p.category === "Bé gái"
                            ? "bg-pink-100 text-pink-500"
                            : "bg-blue-100 text-blue-500"
                        }`}>
                          {p.category}
                        </span>
                      </td>
                      <td className="px-5 py-3 text-sm font-semibold text-rose-500">
                        {Number(p.price).toLocaleString()}đ
                      </td>
                      <td className="px-5 py-3 text-sm text-gray-400 line-through">
                        {Number(p.original_price).toLocaleString()}đ
                      </td>
                      <td className="px-5 py-3 text-sm text-gray-600">{p.sold}</td>
                      <td className="px-5 py-3">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          p.is_active ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
                        }`}>
                          {p.is_active ? "Đang bán" : "Ẩn"}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <button onClick={() => openEdit(p)}
                            className="w-8 h-8 flex items-center justify-center text-gray-400
                              hover:text-blue-500 hover:bg-blue-50 rounded-lg transition">
                            <FiEdit2 size={14} />
                          </button>
                          <button onClick={() => handleDelete(p.id)}
                            className="w-8 h-8 flex items-center justify-center text-gray-400
                              hover:text-red-500 hover:bg-red-50 rounded-lg transition">
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div className="text-center py-12 text-gray-400 text-sm">
                  Không tìm thấy sản phẩm nào
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── MODAL THÊM / SỬA ── */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] flex flex-col shadow-xl">

            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="font-bold text-gray-800">
                {editId ? "✏️ Sửa sản phẩm" : "➕ Thêm sản phẩm mới"}
              </h3>
              <button onClick={() => setShowForm(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400
                  hover:bg-gray-100 rounded-lg transition">
                <FiX size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                  Tên sản phẩm *
                </label>
                <input type="text" placeholder="VD: Váy hoa bé gái"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm
                    focus:outline-none focus:border-rose-300"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                  Danh mục *
                </label>
                <div className="flex gap-2">
                  {CATEGORIES.map(cat => (
                    <button key={cat} onClick={() => setForm({ ...form, category: cat })}
                      className={`flex-1 py-2 rounded-xl text-sm font-medium border transition ${
                        form.category === cat
                          ? "bg-rose-400 text-white border-rose-400"
                          : "bg-white text-gray-500 border-gray-200 hover:border-rose-300"
                      }`}>
                      {cat === "Bé gái" ? "👧 Bé gái" : "👦 Bé trai"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Giá bán *", key: "price", placeholder: "185000" },
                  { label: "Giá gốc", key: "original_price", placeholder: "250000" },
                  { label: "Giá vốn", key: "cost_price", placeholder: "100000" },
                ].map(({ label, key, placeholder }) => (
                  <div key={key}>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                      {label}
                    </label>
                    <input type="number" placeholder={placeholder}
                      value={form[key]}
                      onChange={e => setForm({ ...form, [key]: e.target.value })}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm
                        focus:outline-none focus:border-rose-300"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                  Link ảnh (URL)
                </label>
                <input type="text" placeholder="https://images.unsplash.com/..."
                  value={form.image}
                  onChange={e => setForm({ ...form, image: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm
                    focus:outline-none focus:border-rose-300"
                />
                {form.image && (
                  <img src={form.image} alt="preview"
                    className="mt-2 w-20 h-20 rounded-xl object-cover border border-gray-100"
                    onError={e => e.target.style.display = "none"}
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                  Tồn kho theo size
                </label>
                <div className="space-y-2">
                  {SIZES.map(size => (
                    <div key={size} className="flex items-center gap-3">
                      <span className="text-sm text-gray-600 w-28 shrink-0">{size}</span>
                      <input type="number" min="0"
                        value={form.sizes[size]}
                        onChange={e => setForm({
                          ...form,
                          sizes: { ...form.sizes, [size]: e.target.value }
                        })}
                        className="w-24 border border-gray-200 rounded-lg px-3 py-1.5
                          text-sm focus:outline-none focus:border-rose-300 text-center"
                      />
                      <span className="text-xs text-gray-400">sản phẩm</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                  Mô tả
                </label>
                <textarea rows={3} placeholder="Mô tả sản phẩm..."
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm
                    focus:outline-none focus:border-rose-300 resize-none"
                />
              </div>
            </div>

            <div className="p-5 border-t border-gray-100 flex gap-3">
              <button onClick={() => setShowForm(false)}
                className="flex-1 py-2.5 border border-gray-200 text-gray-500 rounded-xl
                  text-sm font-medium hover:bg-gray-50 transition">
                Hủy
              </button>
              <button onClick={handleSave} disabled={saving}
                className="flex-1 py-2.5 bg-rose-400 text-white rounded-xl text-sm
                  font-medium hover:bg-rose-500 transition disabled:opacity-50
                  flex items-center justify-center gap-2">
                {saving ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <><FiCheck size={16} /> {editId ? "Cập nhật" : "Thêm mới"}</>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}