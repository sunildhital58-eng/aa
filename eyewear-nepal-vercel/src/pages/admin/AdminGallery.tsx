import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Edit2, Save, X, Grid, Eye } from "lucide-react";
import { useGallery, addGalleryItem, updateGalleryItem, deleteGalleryItem } from "@/hooks/useFirestore";
import type { GalleryItem } from "@/types";

const EMPTY: Omit<GalleryItem, "id"> = {
  imageUrl: "",
  caption: "",
  category: "General",
  order: 0,
};

export default function AdminGallery() {
  const { items, loading } = useGallery();
  const [form, setForm] = useState<Omit<GalleryItem, "id">>(EMPTY);
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);

  const openAdd = () => { setForm({ ...EMPTY, order: items.length }); setEditing(null); setShowForm(true); setPreview(false); };
  const openEdit = (item: GalleryItem) => { setForm({ ...item }); setEditing(item.id); setShowForm(true); setPreview(false); };

  const handleSave = async () => {
    if (!form.imageUrl) { alert("Image URL आवश्यक छ!"); return; }
    setSaving(true);
    try {
      if (editing) {
        await updateGalleryItem(editing, form);
      } else {
        await addGalleryItem(form);
      }
      setShowForm(false);
    } catch (e) {
      alert("Error: " + e);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("यो gallery item delete गर्ने?")) return;
    await deleteGalleryItem(id);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-xl md:text-2xl font-bold">Gallery</h1>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus size={16} /> थप्नुहोस्
        </button>
      </div>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-lg">{editing ? "Gallery Item सम्पादन" : "नयाँ Gallery Item"}</h2>
                <button onClick={() => setShowForm(false)} className="p-1.5 hover:bg-muted rounded-full"><X size={18} /></button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Image URL *</label>
                  <input
                    value={form.imageUrl}
                    onChange={e => { setForm(f => ({ ...f, imageUrl: e.target.value })); setPreview(false); }}
                    placeholder="https://example.com/image.jpg"
                    className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                  {form.imageUrl && (
                    <button type="button" onClick={() => setPreview(!preview)}
                      className="mt-1.5 text-xs text-primary hover:underline flex items-center gap-1">
                      <Eye size={12} /> {preview ? "Hide" : "Preview"} हेर्नुहोस्
                    </button>
                  )}
                </div>

                {preview && form.imageUrl && (
                  <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 border">
                    <img src={form.imageUrl} alt="preview" className="w-full h-full object-cover" onError={() => setPreview(false)} />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium mb-1">Caption</label>
                  <input
                    value={form.caption}
                    onChange={e => setForm(f => ({ ...f, caption: e.target.value }))}
                    placeholder="तस्बिर विवरण"
                    className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">Category</label>
                    <input
                      value={form.category}
                      onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                      placeholder="Sunglasses"
                      className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Order</label>
                    <input
                      type="number"
                      value={form.order}
                      onChange={e => setForm(f => ({ ...f, order: Number(e.target.value) }))}
                      className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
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

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map(i => <div key={i} className="aspect-square skeleton rounded-2xl" />)}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border">
          <Grid size={48} className="text-gray-200 mx-auto mb-3" />
          <p className="text-muted-foreground">कुनै gallery item छैन</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((item, i) => (
            <motion.div key={item.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
              className="relative group overflow-hidden rounded-2xl aspect-square bg-gray-100">
              <img src={item.imageUrl} alt={item.caption} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                  <button onClick={() => openEdit(item)} className="p-2 bg-white rounded-full hover:bg-blue-50">
                    <Edit2 size={16} className="text-blue-500" />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 bg-white rounded-full hover:bg-red-50">
                    <Trash2 size={16} className="text-red-500" />
                  </button>
                </div>
              </div>
              {item.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 p-2 translate-y-full group-hover:translate-y-0 transition-transform">
                  <p className="text-white text-xs">{item.caption}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
