import { Link } from "wouter";
import { Eye, Facebook, Instagram, Youtube, Phone, Mail, MapPin, MessageCircle, Lock } from "lucide-react";
import { useSiteSettings } from "@/hooks/useFirestore";
import { useAdmin } from "@/contexts/AdminContext";
import { useState } from "react";
import { useLocation } from "wouter";

export default function Footer() {
  const { settings } = useSiteSettings();
  const { isAdmin } = useAdmin();
  const [, setLocation] = useLocation();
  const [clicks, setClicks] = useState(0);

  const handleSecretClick = () => {
    const next = clicks + 1;
    setClicks(next);
    if (next >= 5) {
      setClicks(0);
      setLocation("/admin");
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              {settings.logoUrl ? (
                <img src={settings.logoUrl} alt={settings.siteName} className="h-10 w-auto" />
              ) : (
                <div className="flex items-center gap-2">
                  <div className="bg-primary text-white rounded-full p-2">
                    <Eye size={18} />
                  </div>
                  <span className="font-serif text-xl font-bold text-white">
                    {settings.siteName || "Vision Nepal"}
                  </span>
                </div>
              )}
            </div>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              {settings.aboutText || "नेपालको सर्वश्रेष्ठ eyewear store"}
            </p>
            <div className="flex gap-3 flex-wrap">
              {settings.facebook && (
                <a href={settings.facebook} target="_blank" rel="noopener noreferrer"
                   className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                  <Facebook size={16} />
                </a>
              )}
              {settings.instagram && (
                <a href={settings.instagram} target="_blank" rel="noopener noreferrer"
                   className="w-9 h-9 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors">
                  <Instagram size={16} />
                </a>
              )}
              {settings.tiktok && (
                <a href={settings.tiktok} target="_blank" rel="noopener noreferrer"
                   className="w-9 h-9 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors text-xs font-bold">
                  TT
                </a>
              )}
              {settings.youtube && (
                <a href={settings.youtube} target="_blank" rel="noopener noreferrer"
                   className="w-9 h-9 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors">
                  <Youtube size={16} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">द्रुत लिङ्क</h3>
            <ul className="space-y-2">
              {[
                { label: "होम", href: "/" },
                { label: "पसल", href: "/shop" },
                { label: "ग्यालरी", href: "/gallery" },
                { label: "अर्डर ट्र्याक", href: "/orders" },
                { label: "सम्पर्क", href: "/contact" },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-1">
                    <span className="text-primary">›</span> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policy */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">जानकारी</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <div>
                <p className="text-gray-300 font-medium mb-1">डेलिभरी</p>
                <p>{settings.deliveryNote || "काठमाडौं: १-२ दिन, बाहिर: ३-५ दिन"}</p>
              </div>
              <div>
                <p className="text-gray-300 font-medium mb-1">रिटर्न पोलिसी</p>
                <p>{settings.returnPolicy || "७ दिन भित्र return"}</p>
              </div>
              <div>
                <p className="text-gray-300 font-medium mb-1">भुक्तानी</p>
                <p>Cash on Delivery (COD)</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">सम्पर्क</h3>
            <div className="space-y-3 text-sm">
              {settings.phone && (
                <a href={`tel:${settings.phone}`} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <Phone size={16} className="text-primary shrink-0" />
                  {settings.phone}
                </a>
              )}
              {settings.email && (
                <a href={`mailto:${settings.email}`} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                  <Mail size={16} className="text-primary shrink-0" />
                  {settings.email}
                </a>
              )}
              {settings.address && (
                <div className="flex items-start gap-2 text-gray-400">
                  <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                  {settings.address}
                </div>
              )}
              {settings.whatsapp && (
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-500 transition-colors w-fit"
                >
                  <MessageCircle size={16} />
                  WhatsApp मा सम्पर्क
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <button
            onClick={handleSecretClick}
            className="hover:text-gray-400 transition-colors cursor-default select-none text-center sm:text-left"
          >
            © 2025 {settings.siteName || "Vision Nepal"}. सबै अधिकार सुरक्षित।
          </button>

          {/* Admin Panel Link - always visible */}
          <Link
            href="/admin"
            className="flex items-center gap-1.5 text-gray-500 hover:text-primary transition-colors text-xs border border-gray-700 hover:border-primary/50 px-3 py-1.5 rounded-full"
          >
            <Lock size={12} />
            Admin Panel
          </Link>

          {isAdmin && (
            <Link href="/admin/dashboard" className="text-primary font-medium hover:underline text-xs">
              ● Admin Active
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}
