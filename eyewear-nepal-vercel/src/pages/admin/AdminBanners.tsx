import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, Edit2, Save, X, Eye, EyeOff, GripVertical, Image, Video } from "lucide-react";
import { useBanners, addBanner, updateBanner, deleteBanner } from "@/hooks/useFirestore";
import type { Banner } from "@/types";

const EMPTY: Omit<Banner, "id"> = {
  title: "",
  subtitle: "",
  mediaUrl: "",
  mediaType: "image",
  ctaText: "अहिले किन्नुहोस्",
  ctaLink: "/shop",
  active: true,
  order: 0,
};

export default function AdminBanners() {
  const { banners, loading } = useBanners();
  const [form, setForm] = useState<Omit<Banner, "id">>(EMPTY);
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const openAdd = () => { setForm(EMPTY); setEditing(null); setShowForm(true); };
  const openEdit = (b: Banner) => { setForm({ ...b }); setEditing(b.id); setShowForm(true); };

  const handleSave = async () => {
    if (!form.mediaUrl || !form.title) { alert("Title र Media URL आवश्यक छ!"); return; }
    setSaving(true);
    try {
      if (editing) {
        await updateBanner(editing, form);
      } else {
        await addBanner({ ...form, order: banners.length });
      }
      setShowForm(false);
      setEditing(null);
    } catch (e) {
      alert("Error भयो: " + e);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("यो banner delete गर्ने?")) return;
    await deleteBanner(id);
  };

  const toggleActive = async (b: Banner) => {
    await updateBanner(b.id, { active: !b.active });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-xl md:text-2xl font-bold">Banners</h1>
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
              className="bg-white rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-bold text-lg">{editing ? "Banner सम्पादन" : "नयाँ Banner"}</h2>
                <button onClick={() => setShowForm(false)} className="p-1.5 hover:bg-muted rounded-full">
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Title *</label>
                  <input
                    value={form.title}
                    onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                    placeholder="Banner शीर्षक"
                    className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Subtitle</label>
                  <input
                    value={form.subtitle}
                    onChange={e => setForm(f => ({ ...f, subtitle: e.target.value }))}
                    placeholder="Banner उप-शीर्षक"
                    className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Media Type</label>
                  <div className="flex gap-3">
                    {(["image", "video"] as const).map(t => (
                      <label
                        key={t}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer text-sm transition-colors ${
                          form.mediaType === t ? "border-primary bg-primary/5 text-primary" : "border-border"
                        }`}
                      >
                        <input type="radio" name="mediaType" value={t} checked={form.mediaType === t}
                          onChange={() => setForm(f => ({ ...f, mediaType: t }))} className="hidden" />
                        {t === "image" ? <Image size={15} /> : <Video size={15} />}
                        {t === "image" ? "Image" : "Video"}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    {form.mediaType === "image" ? "Image" : "Video"} URL * (Direct Link)
                  </label>
                  <input
                    value={form.mediaUrl}
                    onChange={e => setForm(f => ({ ...f, mediaUrl: e.target.value }))}
                    placeholder={form.mediaType === "image"
                      ? "https://example.com/banner.jpg"
                      : "https://example.com/video.mp4"
                    }
                    className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                  {form.mediaUrl && (
                    <button
                      type="button"
                      onClick={() => setPreview(form.mediaUrl)}
                      className="mt-1.5 text-xs text-primary hover:underline flex items-center gap-1"
                    >
                      <Eye size={12} /> Preview हेर्नुहोस्
                    </button>
                  )}
                </div>

                {/* Preview */}
                {preview === form.mediaUrl && form.mediaUrl && (
                  <div className="aspect-video rounded-lg overflow-hidden bg-gray-100 border">
                    {form.mediaType === "video" ? (
                      <video src={form.mediaUrl} controls className="w-full h-full object-cover" />
                    ) : (
                      <img src={form.mediaUrl} alt="preview" className="w-full h-full object-cover"
                        onError={() => setPreview(null)} />
                    )}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">CTA Text</label>
                    <input
                      value={form.ctaText}
                      onChange={e => setForm(f => ({ ...f, ctaText: e.target.value }))}
                      placeholder="अहिले किन्नुहोस्"
                      className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">CTA Link</label>
                    <input
                      value={form.ctaLink}
                      onChange={e => setForm(f => ({ ...f, ctaLink: e.target.value }))}
                      placeholder="/shop"
                      className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1">Order</label>
                    <input
                      type="number"
                      value={form.order}
                      onChange={e => setForm(f => ({ ...f, order: Number(e.target.value) }))}
                      className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <div
                        onClick={() => setForm(f => ({ ...f, active: !f.active }))}
                        className={`w-10 h-6 rounded-full transition-colors relative ${form.active ? "bg-primary" : "bg-gray-300"}`}
                      >
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${form.active ? "translate-x-5" : "translate-x-1"}`} />
                      </div>
                      <span className="text-sm font-medium">{form.active ? "Active" : "Inactive"}</span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex-1 flex items-center justify-center gap-2 bg-primary text-white py-2.5 rounded-xl font-medium text-sm hover:bg-primary/90 transition-colors disabled:opacity-70"
                >
                  <Save size={16} />
                  {saving ? "Save हुँदैछ..." : "Save गर्नुहोस्"}
                </button>
                <button
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2.5 border rounded-xl text-sm hover:bg-muted transition-colors"
                >
                  रद्द
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* List */}
      {loading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => <div key={i} className="h-24 bg-white rounded-2xl border skeleton" />)}
        </div>
      ) : banners.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border">
          <Image size={48} className="text-gray-200 mx-auto mb-3" />
          <p className="text-muted-foreground">कुनै banner छैन। नयाँ थप्नुहोस्!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {banners.map((banner, i) => (
            <motion.div
              key={banner.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl border p-4 flex gap-4 items-center"
            >
              <GripVertical size={18} className="text-gray-300 shrink-0" />
              <div className="w-20 h-14 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                {banner.mediaType === "video" ? (
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <Video size={20} className="text-gray-400" />
                  </div>
                ) : (
                  <img src={banner.mediaUrl} alt={banner.title} className="w-full h-full object-cover" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{banner.title}</p>
                <p className="text-xs text-muted-foreground truncate">{banner.subtitle}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${banner.mediaType === "video" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}>
                    {banner.mediaType === "video" ? "🎥 Video" : "🖼️ Image"}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${banner.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                    {banner.active ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => toggleActive(banner)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  title={banner.active ? "Deactivate" : "Activate"}
                >
                  {banner.active ? <EyeOff size={16} className="text-gray-400" /> : <Eye size={16} className="text-primary" />}
                </button>
                <button
                  onClick={() => openEdit(banner)}
                  className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit2 size={16} className="text-blue-500" />
                </button>
                <button
                  onClick={() => handleDelete(banner.id)}
                  className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={16} className="text-red-500" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
