import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle, Package, Loader2, Truck } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { placeOrder } from "@/hooks/useFirestore";
import { formatNPR } from "@/lib/utils";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [form, setForm] = useState({
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    customerCity: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.customerName.trim()) errs.customerName = "नाम आवश्यक छ";
    if (!form.customerPhone.trim()) errs.customerPhone = "फोन नम्बर आवश्यक छ";
    if (!/^[0-9]{10}$/.test(form.customerPhone.replace(/\s/g, ""))) errs.customerPhone = "सही फोन नम्बर लेख्नुहोस् (१० अंक)";
    if (!form.customerAddress.trim()) errs.customerAddress = "ठेगाना आवश्यक छ";
    if (!form.customerCity.trim()) errs.customerCity = "सहर आवश्यक छ";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    if (items.length === 0) return;

    setLoading(true);
    try {
      const orderData = {
        ...form,
        paymentMethod: "cod",
        items,
        totalAmount: total,
        status: "pending" as const,
        createdAt: Date.now(),
      };
      const ref = await placeOrder(orderData);
      setOrderId(ref.id);
      setSuccess(true);
      clearCart();
    } catch (err) {
      console.error(err);
      alert("अर्डर गर्न समस्या भयो। इन्टरनेट जडान जाँच गर्नुहोस् र फेरि प्रयास गर्नुहोस्।");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && !success) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-4">
        <div className="text-center">
          <Package size={60} className="text-gray-200 mx-auto mb-4" />
          <h2 className="font-serif text-xl font-bold mb-2">Cart खाली छ</h2>
          <p className="text-muted-foreground text-sm mb-4">पहिले पसलबाट उत्पादन छान्नुहोस्</p>
          <button onClick={() => setLocation("/shop")} className="bg-primary text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors">
            पसलमा जानुहोस्
          </button>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md mx-auto"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-green-500" />
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3">अर्डर सफल भयो! 🎉</h2>
          <p className="text-muted-foreground mb-2">
            Order ID: <span className="font-mono font-bold text-primary">{orderId.slice(0, 8).toUpperCase()}</span>
          </p>
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6 text-left">
            <div className="flex items-center gap-2 text-orange-700 font-semibold mb-1">
              <Truck size={18} />
              Cash on Delivery
            </div>
            <p className="text-sm text-orange-600">
              प्रोडक्ट पाएपछि मात्र भुक्तानी गर्नुहोस्। हामी छिट्टै सम्पर्क गर्नेछौं।
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setLocation("/orders")}
              className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors"
            >
              अर्डर ट्र्याक गर्नुहोस्
            </button>
            <button
              onClick={() => setLocation("/")}
              className="border px-8 py-3 rounded-full font-medium hover:bg-muted transition-colors text-sm"
            >
              होममा जानुहोस्
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 md:pt-20 pb-12">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <h1 className="font-serif text-2xl md:text-4xl font-bold mb-6 md:mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-4">
            {/* Personal Info */}
            <div className="bg-white rounded-2xl border p-5 md:p-6">
              <h2 className="font-semibold text-lg mb-4">व्यक्तिगत जानकारी</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">पूरा नाम *</label>
                  <input
                    type="text"
                    value={form.customerName}
                    onChange={e => setForm(f => ({ ...f, customerName: e.target.value }))}
                    placeholder="राम बहादुर श्रेष्ठ"
                    className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 ${errors.customerName ? "border-red-400 bg-red-50" : "border-border"}`}
                  />
                  {errors.customerName && <p className="text-red-500 text-xs mt-1">{errors.customerName}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">फोन नम्बर *</label>
                  <input
                    type="tel"
                    value={form.customerPhone}
                    onChange={e => setForm(f => ({ ...f, customerPhone: e.target.value }))}
                    placeholder="98XXXXXXXX"
                    className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 ${errors.customerPhone ? "border-red-400 bg-red-50" : "border-border"}`}
                  />
                  {errors.customerPhone && <p className="text-red-500 text-xs mt-1">{errors.customerPhone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">सहर / जिल्ला *</label>
                  <input
                    type="text"
                    value={form.customerCity}
                    onChange={e => setForm(f => ({ ...f, customerCity: e.target.value }))}
                    placeholder="काठमाडौं"
                    className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 ${errors.customerCity ? "border-red-400 bg-red-50" : "border-border"}`}
                  />
                  {errors.customerCity && <p className="text-red-500 text-xs mt-1">{errors.customerCity}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">ठेगाना *</label>
                  <input
                    type="text"
                    value={form.customerAddress}
                    onChange={e => setForm(f => ({ ...f, customerAddress: e.target.value }))}
                    placeholder="वार्ड नं., टोल, सडक"
                    className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 ${errors.customerAddress ? "border-red-400 bg-red-50" : "border-border"}`}
                  />
                  {errors.customerAddress && <p className="text-red-500 text-xs mt-1">{errors.customerAddress}</p>}
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium mb-1.5">थप नोट (ऐच्छिक)</label>
                <textarea
                  value={form.notes}
                  onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
                  placeholder="कुनै विशेष निर्देशन..."
                  rows={3}
                  className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none border-border"
                />
              </div>
            </div>

            {/* Payment Method - COD Only */}
            <div className="bg-white rounded-2xl border p-5 md:p-6">
              <h2 className="font-semibold text-lg mb-4">भुक्तानी विधि</h2>
              <div className="flex items-start gap-3 p-4 border-2 border-primary bg-primary/5 rounded-xl">
                <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center mt-0.5 shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Truck size={18} className="text-primary" />
                    <p className="font-semibold text-base">Cash on Delivery (COD)</p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    प्रोडक्ट घरमा आएपछि मात्र भुक्तानी गर्नुहोस्। कुनै अग्रिम भुक्तानी आवश्यक छैन।
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">✓ सुरक्षित</span>
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">✓ कुनै जोखिम छैन</span>
                    <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">✓ देखेपछि भुक्तानी</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl font-semibold text-base flex items-center justify-center gap-2 hover:bg-primary/90 transition-all hover:scale-[1.01] disabled:opacity-70 disabled:scale-100 shadow-lg shadow-primary/20"
            >
              {loading ? (
                <><Loader2 size={20} className="animate-spin" /> प्रक्रिया हुँदैछ...</>
              ) : (
                <><Truck size={20} /> अर्डर दिनुहोस् (COD)</>
              )}
            </button>
          </form>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl border p-5 md:p-6 sticky top-24">
              <h2 className="font-semibold text-lg mb-4">अर्डर सारांश</h2>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map(item => (
                  <div key={item.productId} className="flex gap-3">
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-50 shrink-0 border">
                      {item.productImage ? (
                        <img src={item.productImage} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300 text-xl">👓</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.productName}</p>
                      <p className="text-xs text-muted-foreground">× {item.quantity}</p>
                      <p className="text-sm font-bold text-primary">{formatNPR(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">उपजम्मा ({items.length} वटा)</span>
                  <span className="font-medium">{formatNPR(total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">डेलिभरी शुल्क</span>
                  <span className="text-green-600 font-medium">सम्पर्क पछि</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-3 mt-2">
                  <span>जम्मा</span>
                  <span className="text-primary">{formatNPR(total)}</span>
                </div>
              </div>
              <div className="mt-4 bg-orange-50 border border-orange-200 rounded-lg p-3">
                <p className="text-xs text-orange-700 font-medium">💡 Cash on Delivery</p>
                <p className="text-xs text-orange-600 mt-0.5">सामान पाएपछि मात्र पैसा दिनुहोस्</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
