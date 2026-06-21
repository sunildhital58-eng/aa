import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Facebook, Instagram, Youtube, Clock } from "lucide-react";
import { useSiteSettings } from "@/hooks/useFirestore";

export default function Contact() {
  const { settings } = useSiteSettings();

  return (
    <div className="min-h-screen pt-16 md:pt-20 pb-12">
      <div className="bg-gray-900 text-white py-10 md:py-16">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-2">सम्पर्क</h1>
            <p className="text-gray-300">हामीलाई सम्पर्क गर्नुहोस् - हामी सधैं तयार छौं</p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Contact Info */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-2xl font-bold mb-6">सम्पर्क जानकारी</h2>
            <div className="space-y-4">
              {settings.phone && (
                <a href={`tel:${settings.phone}`} className="flex items-center gap-4 p-4 bg-white rounded-xl border hover:border-primary/50 hover:shadow-sm transition-all group">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Phone size={20} className="text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">फोन</p>
                    <p className="font-semibold">{settings.phone}</p>
                  </div>
                </a>
              )}
              {settings.email && (
                <a href={`mailto:${settings.email}`} className="flex items-center gap-4 p-4 bg-white rounded-xl border hover:border-primary/50 hover:shadow-sm transition-all group">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    <Mail size={20} className="text-primary group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">इमेल</p>
                    <p className="font-semibold">{settings.email}</p>
                  </div>
                </a>
              )}
              {settings.address && (
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl border">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">ठेगाना</p>
                    <p className="font-semibold">{settings.address}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl border">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Clock size={20} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">खुल्ने समय</p>
                  <p className="font-semibold">आइत-शुक्र: बिहान ९ - बेलुका ७</p>
                  <p className="text-sm text-muted-foreground">शनिबार: बिहान १० - बेलुका ५</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Social + WhatsApp */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h2 className="font-serif text-2xl font-bold mb-6">Social Media</h2>

            {settings.whatsapp && (
              <a
                href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-green-50 border border-green-200 rounded-xl hover:bg-green-100 transition-colors mb-4 group"
              >
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <MessageCircle size={22} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-green-800">WhatsApp मा सम्पर्क</p>
                  <p className="text-sm text-green-600">{settings.whatsapp}</p>
                </div>
              </a>
            )}

            <div className="space-y-3">
              {settings.facebook && (
                <a href={settings.facebook} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-4 p-4 bg-blue-50 border border-blue-100 rounded-xl hover:bg-blue-100 transition-colors">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <Facebook size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-blue-800">Facebook</p>
                    <p className="text-sm text-blue-600">हाम्रो Page like गर्नुहोस्</p>
                  </div>
                </a>
              )}
              {settings.instagram && (
                <a href={settings.instagram} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-4 p-4 bg-pink-50 border border-pink-100 rounded-xl hover:bg-pink-100 transition-colors">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-400 rounded-full flex items-center justify-center">
                    <Instagram size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-pink-800">Instagram</p>
                    <p className="text-sm text-pink-600">नयाँ collection follow गर्नुहोस्</p>
                  </div>
                </a>
              )}
              {settings.youtube && (
                <a href={settings.youtube} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-4 p-4 bg-red-50 border border-red-100 rounded-xl hover:bg-red-100 transition-colors">
                  <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                    <Youtube size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-red-800">YouTube</p>
                    <p className="text-sm text-red-600">हाम्रो videos हेर्नुहोस्</p>
                  </div>
                </a>
              )}
            </div>

            {/* About */}
            {settings.aboutText && (
              <div className="mt-6 p-4 bg-primary/5 rounded-xl border border-primary/10">
                <p className="text-sm text-gray-700 leading-relaxed">{settings.aboutText}</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
