import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, User, Phone, Mail, FileText, ChevronRight, CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import { useSiteSettings } from "@/hooks/useFirestore";

const DENTAL_SERVICES = [
  { id: "cleaning", name: "नियमित सफाई", duration: 30 },
  { id: "filling", name: "दंत भराई", duration: 45 },
  { id: "root-canal", name: "रुट कनाल", duration: 90 },
  { id: "implant", name: "दंत प्रत्यारोपण", duration: 120 },
  { id: "orthodontics", name: "दंत संरेखण", duration: 60 },
  { id: "whitening", name: "दंत श्वेतकरण", duration: 45 },
];

const TIME_SLOTS = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM"
];

interface AppointmentForm {
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  serviceId: string;
  appointmentDate: string;
  appointmentTime: string;
  notes: string;
}

export default function Appointment() {
  const { settings } = useSiteSettings();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<AppointmentForm>({
    patientName: "",
    patientPhone: "",
    patientEmail: "",
    serviceId: "cleaning",
    appointmentDate: "",
    appointmentTime: "",
    notes: "",
  });

  // Set minimum date to today
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setForm(prev => ({ ...prev, appointmentDate: today }));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!form.patientName || !form.patientPhone || !form.patientEmail || !form.appointmentDate || !form.appointmentTime) {
      alert("कृपया सभी आवश्यक फील्ड भरनुहोस्");
      return;
    }

    setLoading(true);
    
    try {
      // Simulate API call - in real app, send to Firebase/backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show success message
      setSubmitted(true);
      
      // Reset form
      setTimeout(() => {
        setForm({
          patientName: "",
          patientPhone: "",
          patientEmail: "",
          serviceId: "cleaning",
          appointmentDate: new Date().toISOString().split('T')[0],
          appointmentTime: "",
          notes: "",
        });
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error("Error:", error);
      alert("अपॉइंटमेंट बुकिंग में त्रुटि हुई। कृपया पुनः प्रयास करें।");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-24 pb-12">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center border border-green-200 bg-green-50">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="mb-6"
              >
                <CheckCircle2 size={64} className="text-green-600 mx-auto" />
              </motion.div>
              <h2 className="font-serif text-3xl font-bold text-green-800 mb-3">
                सफलतापूर्वक नियुक्त हुनुभयो!
              </h2>
              <p className="text-green-700 mb-4 text-lg">
                आपकी अपॉइंटमेंट सफलतापूर्वक बुक हो गई है।
              </p>
              <div className="bg-white rounded-lg p-4 mb-6 text-left">
                <p className="text-sm text-gray-600 mb-2">
                  <strong>नाम:</strong> {form.patientName}
                </p>
                <p className="text-sm text-gray-600 mb-2">
                  <strong>तारीख:</strong> {form.appointmentDate}
                </p>
                <p className="text-sm text-gray-600">
                  <strong>समय:</strong> {form.appointmentTime}
                </p>
              </div>
              <p className="text-green-700 mb-6">
                हम आपको एक कन्फर्मेशन मैसेज भेजेंगे।
              </p>
              <a
                href="/"
                className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-500 transition-all"
              >
                होम मा फर्कनुहोस्
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto mb-12"
        >
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-center">
            अपॉइंटमेंट बुक करें
          </h1>
          <p className="text-center text-muted-foreground text-lg">
            अपनी सुविधाजनक तारीख और समय चुनें। हम आपके लिए तैयार हैं।
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-sm border p-8"
            >
              <div className="space-y-6">
                {/* Personal Info */}
                <div>
                  <label className="block text-sm font-semibold mb-3 text-gray-700">
                    व्यक्तिगत जानकारी
                  </label>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">नाम *</label>
                      <input
                        type="text"
                        name="patientName"
                        value={form.patientName}
                        onChange={handleChange}
                        placeholder="आपका पूरा नाम"
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1.5">फोन नंबर *</label>
                        <input
                          type="tel"
                          name="patientPhone"
                          value={form.patientPhone}
                          onChange={handleChange}
                          placeholder="9800000000"
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5">ईमेल *</label>
                        <input
                          type="email"
                          name="patientEmail"
                          value={form.patientEmail}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label className="block text-sm font-semibold mb-3 text-gray-700">
                    सेवा का चयन करें *
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {DENTAL_SERVICES.map(service => (
                      <label key={service.id} className="flex items-center cursor-pointer">
                        <input
                          type="radio"
                          name="serviceId"
                          value={service.id}
                          checked={form.serviceId === service.id}
                          onChange={handleChange}
                          className="w-4 h-4 text-primary"
                        />
                        <span className="ml-3 text-sm">
                          {service.name}
                          <span className="text-xs text-muted-foreground ml-1">
                            ({service.duration} मिनट)
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-3 text-gray-700 flex items-center gap-2">
                      <Calendar size={18} className="text-primary" />
                      तारीख *
                    </label>
                    <input
                      type="date"
                      name="appointmentDate"
                      value={form.appointmentDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-3 text-gray-700 flex items-center gap-2">
                      <Clock size={18} className="text-primary" />
                      समय *
                    </label>
                    <select
                      name="appointmentTime"
                      value={form.appointmentTime}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      required
                    >
                      <option value="">समय चुनें</option>
                      {TIME_SLOTS.map(slot => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-semibold mb-3 text-gray-700">
                    अतिरिक्त नोट्स (वैकल्पिक)
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="यदि कोई विशेष आवश्यकता है तो बताएं..."
                    rows={4}
                    className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-4 rounded-lg font-semibold hover:bg-primary/90 transition-all disabled:opacity-50 flex items-center justify-center gap-2 text-lg"
                >
                  {loading ? "बुक किया जा रहा है..." : "अपॉइंटमेंट बुक करें"}
                  {!loading && <ChevronRight size={20} />}
                </button>
              </div>
            </motion.form>
          </div>

          {/* Info Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Contact Info */}
            <div className="bg-white rounded-2xl shadow-sm border p-6">
              <h3 className="font-semibold text-lg mb-4">संपर्क जानकारी</h3>
              <div className="space-y-4">
                {settings.phone && (
                  <div className="flex items-start gap-3">
                    <Phone size={20} className="text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">फोन</p>
                      <a href={`tel:${settings.phone}`} className="font-semibold text-primary hover:underline">
                        {settings.phone}
                      </a>
                    </div>
                  </div>
                )}
                {settings.email && (
                  <div className="flex items-start gap-3">
                    <Mail size={20} className="text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">ईमेल</p>
                      <a href={`mailto:${settings.email}`} className="font-semibold text-primary hover:underline break-all">
                        {settings.email}
                      </a>
                    </div>
                  </div>
                )}
                {settings.address && (
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="text-primary mt-1" />
                    <div>
                      <p className="text-sm text-muted-foreground">पता</p>
                      <p className="font-semibold">{settings.address}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Working Hours */}
            <div className="bg-primary/10 rounded-2xl p-6 border border-primary/20">
              <h3 className="font-semibold text-lg mb-4">कार्य समय</h3>
              <p className="text-sm text-gray-700">
                {settings.workingHours || "सोमबार - शुक्रबार: 9:00 AM - 6:00 PM"}
              </p>
            </div>

            {/* WhatsApp */}
            {settings.whatsapp && (
              <a
                href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-500 transition-all flex items-center justify-center gap-2 text-center"
              >
                <MessageCircle size={20} />
                WhatsApp पर संपर्क करें
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
