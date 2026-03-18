import { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import { FiPlus, FiEdit2, FiTrash2, FiX, FiCheck, FiPhone, FiMail, FiMapPin } from "react-icons/fi";

const emptyForm = {
  name: "", phone: "", email: "", address: "", contact_person: "", note: ""
};

export default function AdminSuppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  const fetchSuppliers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/suppliers");
      const data = await res.json();
      if (data.success) setSuppliers(data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSuppliers(); }, []);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setShowForm(true); };

  const openEdit = (s) => {
    setForm({
      name: s.name || "", phone: s.phone || "", email: s.email || "",
      address: s.address || "", contact_person: s.contact_person || "", note: s.note || ""
    });
    setEditId(s.id);
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.name) { alert("Vui lòng nhập tên nhà cung cấp!"); return; }
    setSaving(true);
    try {
      const url = editId
        ? `http://localhost:5000/api/suppliers/${editId}`
        : "http://localhost:5000/api/suppliers";
      const res = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) { fetchSuppliers(); setShowForm(false); }
      else alert("Lỗi: " + data.message);
    } catch { alert("Lỗi kết nối!"); }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm("Xóa nhà cung cấp này?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/suppliers/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) fetchSuppliers();
      else alert("Lỗi xóa!");
    } catch { alert("Lỗi kết nối!"); }
  };

  const filtered = suppliers.filter(s =>
    s.name?.toLowerCase().includes(search.toLowerCase()) ||
    s.phone?.includes(search)
  );

  const fields = [
    { label: "Tên nhà cung cấp *", key: "name", placeholder: "Công ty TNHH ABC", type: "text" },
    { label: "Người liên hệ", key: "contact_person", placeholder: "Nguyễn Văn A", type: "text" },
    { label: "Số điện thoại", key: "phone", placeholder: "0901 234 567", type: "tel" },
    { label: "Email", key: "email", placeholder: "contact@abc.com", type: "email" },
    { label: "Địa chỉ", key: "address", placeholder: "123 Nguyễn Huệ, Q.1, TP.HCM", type: "text" },
  ];

  return (
    <AdminLayout title="Nhà cung cấp">
      <div className="space-y-4">

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4">
          <input type="text" placeholder="🔍 Tìm nhà cung cấp..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="flex-1 max-w-xs bg-white border border-gray-200 rounded-xl
              px-4 py-2 text-sm focus:outline-none focus:border-rose-300"
          />
          <button onClick={openAdd}
            className="flex items-center gap-2 bg-rose-400 text-white px-5 py-2
              rounded-xl text-sm font-medium hover:bg-rose-500 transition shadow-sm">
            <FiPlus size={16} /> Thêm nhà cung cấp
          </button>
        </div>

        {/* Grid cards */}
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="w-7 h-7 border-4 border-rose-400 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(s => (
              <div key={s.id}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-50
                  hover:shadow-md transition space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center
                      justify-center text-rose-500 font-bold text-lg shrink-0">
                      {s.name?.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{s.name}</p>
                      {s.contact_person && (
                        <p className="text-xs text-gray-400">👤 {s.contact_person}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(s)}
                      className="w-7 h-7 flex items-center justify-center text-gray-400
                        hover:text-blue-500 hover:bg-blue-50 rounded-lg transition">
                      <FiEdit2 size={13} />
                    </button>
                    <button onClick={() => handleDelete(s.id)}
                      className="w-7 h-7 flex items-center justify-center text-gray-400
                        hover:text-red-500 hover:bg-red-50 rounded-lg transition">
                      <FiTrash2 size={13} />
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {s.phone && (
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <FiPhone size={12} className="text-rose-300" /> {s.phone}
                    </div>
                  )}
                  {s.email && (
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <FiMail size={12} className="text-rose-300" /> {s.email}
                    </div>
                  )}
                  {s.address && (
                    <div className="flex items-start gap-2 text-xs text-gray-500">
                      <FiMapPin size={12} className="text-rose-300 mt-0.5 shrink-0" /> {s.address}
                    </div>
                  )}
                  {s.note && (
                    <p className="text-xs text-gray-400 italic border-t border-gray-50 pt-2 mt-2">
                      {s.note}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-3 text-center py-16 text-gray-400 text-sm">
                Chưa có nhà cung cấp nào
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md flex flex-col shadow-xl">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="font-bold text-gray-800">
                {editId ? "✏️ Sửa nhà cung cấp" : "➕ Thêm nhà cung cấp"}
              </h3>
              <button onClick={() => setShowForm(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400
                  hover:bg-gray-100 rounded-lg transition">
                <FiX size={16} />
              </button>
            </div>
            <div className="p-5 space-y-3">
              {fields.map(({ label, key, placeholder, type }) => (
                <div key={key}>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                    {label}
                  </label>
                  <input type={type} placeholder={placeholder}
                    value={form[key]}
                    onChange={e => setForm({ ...form, [key]: e.target.value })}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm
                      focus:outline-none focus:border-rose-300"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
                  Ghi chú
                </label>
                <textarea rows={2} placeholder="Ghi chú thêm..."
                  value={form.note}
                  onChange={e => setForm({ ...form, note: e.target.value })}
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
                {saving
                  ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  : <><FiCheck size={16} /> {editId ? "Cập nhật" : "Thêm mới"}</>
                }
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}