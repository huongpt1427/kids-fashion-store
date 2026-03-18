import { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { FiPlus, FiX, FiCheck } from "react-icons/fi";

const SIZES = ["0-6 tháng", "6-12 tháng", "12-24 tháng", "24-36 tháng", "4-6 tuổi"];

export default function AdminImports() {
  const [imports, setImports] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    supplier_id: "", staff_name: "", note: "",
    items: [{ product_id: "", size: SIZES[0], quantity: 1, cost_price: 0 }]
  });

  const fetchAll = async () => {
    try {
      const [impRes, supRes, proRes] = await Promise.all([
        fetch("http://localhost:5000/api/imports"),
        fetch("http://localhost:5000/api/suppliers"),
        fetch("http://localhost:5000/api/products"),
      ]);
      const [imp, sup, pro] = await Promise.all([
        impRes.json(), supRes.json(), proRes.json()
      ]);
      if (imp.success) setImports(imp.data);
      if (sup.success) setSuppliers(sup.data);
      if (pro.success) setProducts(pro.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const addItem = () => setForm({
    ...form,
    items: [...form.items, { product_id: "", size: SIZES[0], quantity: 1, cost_price: 0 }]
  });

  const removeItem = (i) => setForm({
    ...form,
    items: form.items.filter((_, idx) => idx !== i)
  });

  const updateItem = (i, key, value) => {
    const items = [...form.items];
    items[i] = { ...items[i], [key]: value };
    if (key === "product_id") {
      const p = products.find(p => p.id === Number(value));
      if (p) items[i].cost_price = p.cost_price || 0;
    }
    setForm({ ...form, items });
  };

  const totalAmount = form.items.reduce(
    (sum, item) => sum + Number(item.quantity) * Number(item.cost_price), 0
  );

  const resetForm = () => setForm({
    supplier_id: "", staff_name: "", note: "",
    items: [{ product_id: "", size: SIZES[0], quantity: 1, cost_price: 0 }]
  });

  const handleSave = async () => {
    if (!form.supplier_id) { alert("Vui lòng chọn nhà cung cấp!"); return; }
    if (!form.staff_name) { alert("Vui lòng nhập tên nhân viên!"); return; }
    if (form.items.some(i => !i.product_id)) { alert("Vui lòng chọn sản phẩm cho tất cả dòng!"); return; }

    setSaving(true);
    try {
      const res = await fetch("http://localhost:5000/api/imports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          supplier_id: Number(form.supplier_id),
          staff_name: form.staff_name,
          note: form.note,
          total_amount: totalAmount,
          items: form.items.map(i => ({
            product_id: Number(i.product_id),
            size: i.size,
            quantity: Number(i.quantity),
            cost_price: Number(i.cost_price),
          })),
        }),
      });
      const data = await res.json();
      if (data.success) {
        fetchAll();
        setShowForm(false);
        resetForm();
      } else {
        alert("Lỗi: " + data.message);
      }
    } catch {
      alert("Lỗi kết nối!");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title="Nhập hàng">
      <div className="flex gap-5">

        {/* ── DANH SÁCH PHIẾU NHẬP ── */}
        <div className={`flex-1 flex flex-col gap-4 ${selected ? "hidden md:flex" : ""}`}>

          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">
              Tổng <span className="font-semibold text-gray-700">{imports.length}</span> phiếu nhập
            </p>
            <button onClick={() => setShowForm(true)}
              className="flex items-center gap-2 bg-rose-400 text-white px-5 py-2
                rounded-xl text-sm font-medium hover:bg-rose-500 transition shadow-sm">
              <FiPlus size={16} /> Tạo phiếu nhập
            </button>
          </div>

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
                      <th className="text-left px-5 py-3 font-medium">Mã phiếu</th>
                      <th className="text-left px-5 py-3 font-medium">Nhà cung cấp</th>
                      <th className="text-left px-5 py-3 font-medium">Nhân viên</th>
                      <th className="text-left px-5 py-3 font-medium">Tổng tiền</th>
                      <th className="text-left px-5 py-3 font-medium">Ngày nhập</th>
                    </tr>
                  </thead>
                  <tbody>
                    {imports.map(imp => (
                      <tr key={imp.id}
                        onClick={() => setSelected(imp)}
                        className={`border-b border-gray-50 hover:bg-rose-50/30
                          transition cursor-pointer ${selected?.id === imp.id ? "bg-rose-50/50" : ""}`}>
                        <td className="px-5 py-3 text-sm font-bold text-gray-700">#{imp.id}</td>
                        <td className="px-5 py-3 text-sm text-gray-600">
                          {suppliers.find(s => s.id === imp.supplier_id)?.name || `NCC #${imp.supplier_id}`}
                        </td>
                        <td className="px-5 py-3 text-sm text-gray-600">{imp.staff_name}</td>
                        <td className="px-5 py-3 text-sm font-semibold text-rose-500">
                          {Number(imp.total_amount).toLocaleString()}đ
                        </td>
                        <td className="px-5 py-3 text-sm text-gray-400">
                          {new Date(imp.import_date || imp.created_at).toLocaleDateString("vi-VN")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {imports.length === 0 && (
                  <div className="text-center py-12 text-gray-400 text-sm">
                    Chưa có phiếu nhập nào
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ── CHI TIẾT PHIẾU ── */}
        {selected && (
          <div className="w-full md:w-80 bg-white rounded-2xl shadow-sm border border-gray-50
            flex flex-col shrink-0">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="font-bold text-gray-800">Phiếu nhập #{selected.id}</h3>
              <button onClick={() => setSelected(null)}
                className="w-7 h-7 flex items-center justify-center text-gray-400
                  hover:bg-gray-100 rounded-lg transition">
                <FiX size={15} />
              </button>
            </div>
            <div className="p-5 space-y-3 overflow-y-auto flex-1">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Nhà cung cấp</span>
                  <span className="font-medium text-gray-700">
                    {suppliers.find(s => s.id === selected.supplier_id)?.name || "—"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Nhân viên</span>
                  <span className="font-medium text-gray-700">{selected.staff_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Ngày nhập</span>
                  <span className="text-gray-600">
                    {new Date(selected.import_date || selected.created_at).toLocaleDateString("vi-VN")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Tổng tiền</span>
                  <span className="font-bold text-rose-500">
                    {Number(selected.total_amount).toLocaleString()}đ
                  </span>
                </div>
                {selected.note && (
                  <div className="bg-gray-50 rounded-xl p-3 text-xs text-gray-500 italic">
                    {selected.note}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── MODAL TẠO PHIẾU NHẬP ── */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-xl">

            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="font-bold text-gray-800">📦 Tạo phiếu nhập hàng</h3>
              <button onClick={() => { setShowForm(false); resetForm(); }}
                className="w-8 h-8 flex items-center justify-center text-gray-400
                  hover:bg-gray-100 rounded-lg transition">
                <FiX size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">

              {/* Thông tin phiếu */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                    Nhà cung cấp *
                  </label>
                  <select value={form.supplier_id}
                    onChange={e => setForm({ ...form, supplier_id: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm
                      focus:outline-none focus:border-rose-300 bg-white">
                    <option value="">-- Chọn NCC --</option>
                    {suppliers.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                    Nhân viên nhập *
                  </label>
                  <input type="text" placeholder="Tên nhân viên"
                    value={form.staff_name}
                    onChange={e => setForm({ ...form, staff_name: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm
                      focus:outline-none focus:border-rose-300"
                  />
                </div>
              </div>

              {/* Danh sách sản phẩm */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Sản phẩm nhập
                  </label>
                  <button onClick={addItem}
                    className="flex items-center gap-1.5 text-xs text-rose-400
                      hover:text-rose-500 font-medium">
                    <FiPlus size={13} /> Thêm dòng
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="grid grid-cols-12 gap-2 text-xs text-gray-400 font-medium px-1">
                    <div className="col-span-4">Sản phẩm</div>
                    <div className="col-span-3">Size</div>
                    <div className="col-span-2">SL</div>
                    <div className="col-span-2">Giá vốn</div>
                    <div className="col-span-1"></div>
                  </div>

                  {form.items.map((item, i) => (
                    <div key={i} className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-4">
                        <select value={item.product_id}
                          onChange={e => updateItem(i, "product_id", e.target.value)}
                          className="w-full border border-gray-200 rounded-lg px-2 py-2
                            text-xs focus:outline-none focus:border-rose-300 bg-white">
                          <option value="">-- Chọn SP --</option>
                          {products.map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="col-span-3">
                        <select value={item.size}
                          onChange={e => updateItem(i, "size", e.target.value)}
                          className="w-full border border-gray-200 rounded-lg px-2 py-2
                            text-xs focus:outline-none focus:border-rose-300 bg-white">
                          {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                      <div className="col-span-2">
                        <input type="number" min="1" value={item.quantity}
                          onChange={e => updateItem(i, "quantity", e.target.value)}
                          className="w-full border border-gray-200 rounded-lg px-2 py-2
                            text-xs focus:outline-none focus:border-rose-300 text-center"
                        />
                      </div>
                      <div className="col-span-2">
                        <input type="number" min="0" value={item.cost_price}
                          onChange={e => updateItem(i, "cost_price", e.target.value)}
                          className="w-full border border-gray-200 rounded-lg px-2 py-2
                            text-xs focus:outline-none focus:border-rose-300 text-center"
                        />
                      </div>
                      <div className="col-span-1 flex justify-center">
                        {form.items.length > 1 && (
                          <button onClick={() => removeItem(i)}
                            className="w-6 h-6 flex items-center justify-center
                              text-gray-300 hover:text-red-400 transition">
                            <FiX size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tổng tiền */}
                <div className="flex justify-end mt-3 pt-3 border-t border-gray-100">
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Tổng giá trị nhập</p>
                    <p className="text-lg font-bold text-rose-500">
                      {totalAmount.toLocaleString()}đ
                    </p>
                  </div>
                </div>
              </div>

              {/* Ghi chú */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                  Ghi chú
                </label>
                <textarea rows={2} placeholder="Ghi chú phiếu nhập..."
                  value={form.note}
                  onChange={e => setForm({ ...form, note: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm
                    focus:outline-none focus:border-rose-300 resize-none"
                />
              </div>
            </div>

            <div className="p-5 border-t border-gray-100 flex gap-3">
              <button onClick={() => { setShowForm(false); resetForm(); }}
                className="flex-1 py-2.5 border border-gray-200 text-gray-500 rounded-xl
                  text-sm font-medium hover:bg-gray-50 transition">
                Hủy
              </button>
              <button onClick={handleSave} disabled={saving}
                className="flex-1 py-2.5 bg-rose-400 text-white rounded-xl text-sm
                  font-medium hover:bg-rose-500 transition disabled:opacity-50
                  flex items-center justify-center gap-2">
                {saving
                  ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  : <><FiCheck size={16} /> Tạo phiếu nhập</>
                }
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}