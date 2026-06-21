import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Edit2, Save, X, Package, Search, Star } from "lucide-react";
import { useProducts, addProduct, updateProduct, deleteProduct } from "@/hooks/useFirestore";
import { formatNPR } from "@/lib/utils";
import type { Product } from "@/types";

const CATS = ["Sunglasses", "EyeGlasses", "ReadingGlasses", "SportsGlasses", "ContactLens", "Accessories"];

const EMPTY: Omit<Product, "id"> = {
  name: "",
  description: "",
  price: 0,
  originalPrice: 0,
  images: [""],
  category: "Sunglasses",
  tags: [],
  inStock: true,
  featured: false,
  rating: 4.5,
  reviews: 0,
  createdAt: Date.now(),
};

export default function AdminProducts() {
  const { products, loading } = useProducts();
  const [form, setForm] = useState<Omit<Product, "id">>(EMPTY);
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [tagInput, setTagInput] = useState("");

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm({ ...EMPTY, createdAt: Date.now() }); setEditing(null); setShowForm(true); setTagInput(""); };
  const openEdit = (p: Product) => { setForm({ ...p }); setEditing(p.id); setShowForm(true); setTagInput(""); };

  const handleSave = async () => {
    if (!form.name || !form.price) { alert("नाम र मूल्य आवश्यक छ!"); return; }
    setSaving(true);
    try {
      const data = {
        ...form,
        images: form.images.filter(Boolean),
        tags: tagInput ? tagInput.split(",").map(t => t.trim()).filter(Boolean) : form.tags,
      };
      if (editing) {
        await updateProduct(editing, data);
      } else {
        await addProduct(data);
      }
      setShowForm(false);
    } catch (e) {
      alert("Error: " + e);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("यो product delete गर्ने?")) return;
    await deleteProduct(id);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-xl md:text-2xl font-bold">Products</h1>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus size={16} /> थप्नुहोस्
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Product खोज्नुहोस्..."
          className="w-full pl-9 pr-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
        />
      </div>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl p-6 w-full max-w-xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-lg">{editing ? "Product सम्पादन" : "नयाँ Product"}</h2>
                <button onClick={() => setShowForm(false)} className="p-1.5 hover:bg-muted rounded-full"><X size={18} /></button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">नाम *</label>
                  <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Product नाम" className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">विवरण</label>
                  <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                    placeholder="Product विवरण..." rows={3}
                    className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">मूल्य (रू) *</label>
                    <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: Number(e.target.value) }))}
                      placeholder="1499" className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">मूल मूल्य (रू)</label>
                    <input type="number" value={form.originalPrice || ""} onChange={e => setForm(f => ({ ...f, originalPrice: Number(e.target.value) }))}
                      placeholder="2500" className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">वर्ग</label>
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                    className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white">
                    {CATS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Images (URLs)</label>
                  {form.images.map((img, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <input value={img} onChange={e => {
                        const imgs = [...form.images]; imgs[idx] = e.target.value;
                        setForm(f => ({ ...f, images: imgs }));
                      }} placeholder={`Image ${idx + 1} URL`}
                        className="flex-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                      {form.images.length > 1 && (
                        <button onClick={() => setForm(f => ({ ...f, images: f.images.filter((_, i) => i !== idx) }))}
                          className="p-2 text-red-400 hover:bg-red-50 rounded-lg"><X size={14} /></button>
                      )}
                    </div>
                  ))}
                  <button onClick={() => setForm(f => ({ ...f, images: [...f.images, ""] }))}
                    className="text-xs text-primary hover:underline flex items-center gap-1">
                    <Plus size={12} /> Image थप्नुहोस्
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Tags (comma separated)</label>
                  <input value={tagInput || form.tags.join(", ")}
                    onChange={e => setTagInput(e.target.value)}
                    placeholder="aviator, UV400, classic"
                    className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">Rating</label>
                    <input type="number" min={0} max={5} step={0.1} value={form.rating}
                      onChange={e => setForm(f => ({ ...f, rating: Number(e.target.value) }))}
                      className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Reviews Count</label>
                    <input type="number" value={form.reviews}
                      onChange={e => setForm(f => ({ ...f, reviews: Number(e.target.value) }))}
                      className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                </div>

                <div className="flex gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.inStock} onChange={e => setForm(f => ({ ...f, inStock: e.target.checked }))}
                      className="accent-primary w-4 h-4" />
                    <span className="text-sm font-medium">Stock मा छ</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.featured} onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))}
                      className="accent-primary w-4 h-4" />
                    <span className="text-sm font-medium">Featured</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={handleSave} disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2 bg-primary text-white py-2.5 rounded-xl font-medium text-sm hover:bg-primary/90 disabled:opacity-70">
                  <Save size={16} />
                  {saving ? "Save हुँदैछ..." : "Save गर्नुहोस्"}
                </button>
                <button onClick={() => setShowForm(false)} className="px-4 py-2.5 border rounded-xl text-sm hover:bg-muted">रद्द</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1,2,3,4].map(i => <div key={i} className="h-28 bg-white rounded-2xl border skeleton" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border">
          <Package size={48} className="text-gray-200 mx-auto mb-3" />
          <p className="text-muted-foreground">{search ? "कुनै product फेला परेन" : "कुनै product छैन"}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              className="bg-white rounded-2xl border p-4 flex gap-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                {p.images?.[0] ? (
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300"><Package size={24} /></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.category}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-bold text-primary text-sm">{formatNPR(p.price)}</span>
                  {p.originalPrice && p.originalPrice > 0 && (
                    <span className="text-xs text-muted-foreground line-through">{formatNPR(p.originalPrice)}</span>
                  )}
                </div>
                <div className="flex gap-1.5 mt-1 flex-wrap">
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${p.inStock ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                    {p.inStock ? "In Stock" : "Out"}
                  </span>
                  {p.featured && <span className="text-xs px-1.5 py-0.5 rounded-full bg-yellow-100 text-yellow-700"><Star size={10} className="inline" /> Featured</span>}
                </div>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                <button onClick={() => openEdit(p)} className="p-2 hover:bg-blue-50 rounded-lg transition-colors">
                  <Edit2 size={15} className="text-blue-500" />
                </button>
                <button onClick={() => handleDelete(p.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 size={15} className="text-red-500" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
