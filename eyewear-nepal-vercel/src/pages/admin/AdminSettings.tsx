import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, Eye, Loader2 } from "lucide-react";
import { useSiteSettings, saveSiteSettings } from "@/hooks/useFirestore";
import type { SiteSettings } from "@/types";

export default function AdminSettings() {
  const { settings, loading } = useSiteSettings();
  const [form, setForm] = useState<SiteSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveSiteSettings(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) {
      alert("Error: " + e);
    } finally {
      setSaving(false);
    }
  };

  const Field = ({ label, field, type = "text", placeholder = "" }: {
    label: string; field: keyof SiteSettings; type?: string; placeholder?: string;
  }) => (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input
        type={type}
        value={String(form[field] ?? "")}
        onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
      />
    </div>
  );

  const TextArea = ({ label, field, placeholder = "" }: {
    label: string; field: keyof SiteSettings; placeholder?: string;
  }) => (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <textarea
        value={String(form[field] ?? "")}
        onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
        placeholder={placeholder}
        rows={3}
        className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white resize-none"
      />
    </div>
  );

  if (loading) {
    return <div className="flex items-center justify-center py-20"><Loader2 size={32} className="animate-spin text-primary" /></div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-xl md:text-2xl font-bold">Site Settings</h1>
        <button
          onClick={handleSave}
          disabled={saving}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            saved ? "bg-green-500 text-white" : "bg-primary text-white hover:bg-primary/90"
          } disabled:opacity-70`}
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {saved ? "Saved!" : saving ? "Save हुँदैछ..." : "Save गर्नुहोस्"}
        </button>
      </div>

      <div className="space-y-6">
        {/* Brand */}
        <section className="bg-white rounded-2xl border p-5">
          <h2 className="font-semibold mb-4 text-primary">🏪 Brand जानकारी</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Website नाम" field="siteName" placeholder="Vision Nepal" />
            <Field label="Tagline" field="tagline" placeholder="तपाईंको दृष्टिको लागि" />
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">Logo URL</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.logoUrl}
                  onChange={e => setForm(f => ({ ...f, logoUrl: e.target.value }))}
                  placeholder="https://example.com/logo.png"
                  className="flex-1 px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                {form.logoUrl && (
                  <div className="w-12 h-12 border rounded-lg overflow-hidden bg-gray-50 shrink-0">
                    <img src={form.logoUrl} alt="logo" className="w-full h-full object-contain" />
                  </div>
                )}
              </div>
            </div>
            <div className="md:col-span-2">
              <TextArea label="हाम्रो बारेमा" field="aboutText" placeholder="हामीले बारेमा..." />
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="bg-white rounded-2xl border p-5">
          <h2 className="font-semibold mb-4 text-primary">📞 सम्पर्क जानकारी</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="फोन" field="phone" placeholder="+977 9800000000" />
            <Field label="WhatsApp" field="whatsapp" placeholder="+977 9800000000" />
            <Field label="Email" field="email" type="email" placeholder="info@visionnepal.com" />
            <Field label="ठेगाना" field="address" placeholder="काठमाडौं, नेपाल" />
          </div>
        </section>

        {/* Social */}
        <section className="bg-white rounded-2xl border p-5">
          <h2 className="font-semibold mb-4 text-primary">📱 Social Media</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Facebook URL" field="facebook" placeholder="https://facebook.com/yourpage" />
            <Field label="Instagram URL" field="instagram" placeholder="https://instagram.com/yourpage" />
            <Field label="TikTok URL" field="tiktok" placeholder="https://tiktok.com/@yourpage" />
            <Field label="YouTube URL" field="youtube" placeholder="https://youtube.com/yourchannel" />
          </div>
        </section>

        {/* Policy */}
        <section className="bg-white rounded-2xl border p-5">
          <h2 className="font-semibold mb-4 text-primary">📋 नीति जानकारी</h2>
          <div className="space-y-4">
            <TextArea label="डेलिभरी जानकारी" field="deliveryNote" placeholder="काठमाडौं उपत्यका: १-२ दिन..." />
            <TextArea label="Return Policy" field="returnPolicy" placeholder="७ दिन भित्र return गर्न मिल्छ..." />
            <TextArea label="बैंक/भुक्तानी विवरण" field="bankDetails" placeholder="Khalti: 9800000000 | eSewa: 9800000000" />
          </div>
        </section>

        {/* Preview */}
        {form.logoUrl && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl border p-5"
          >
            <h2 className="font-semibold mb-4 flex items-center gap-2">
              <Eye size={16} /> Logo Preview
            </h2>
            <div className="p-4 bg-gray-50 rounded-xl inline-block">
              <img src={form.logoUrl} alt="preview" className="h-16 w-auto object-contain" />
            </div>
          </motion.section>
        )}
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-all disabled:opacity-70 flex items-center gap-2 mx-auto"
        >
          {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
          {saved ? "✓ सफलतापूर्वक Save भयो!" : saving ? "Save हुँदैछ..." : "सबै Settings Save गर्नुहोस्"}
        </button>
      </div>
    </div>
  );
}
