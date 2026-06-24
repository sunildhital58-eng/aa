import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Search, Menu, X, Tooth, Calendar, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSiteSettings } from "@/hooks/useFirestore";

const NAV_LINKS = [
  { label: "होम", href: "/" },
  { label: "सेवाहरु", href: "/services" },
  { label: "हाम्रो टिम", href: "/team" },
  { label: "पहिले र पछिले", href: "/before-after" },
  { label: "सम्पर्क", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const { settings } = useSiteSettings();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location]);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-md"
            : "bg-white/90 backdrop-blur-sm"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group shrink-0">
              {settings.logoUrl ? (
                <img
                  src={settings.logoUrl}
                  alt={settings.siteName}
                  className="h-9 md:h-12 w-auto object-contain"
                />
              ) : (
                <div className="flex items-center gap-2">
                  <div className="bg-primary text-white rounded-full p-1.5 md:p-2">
                    <Tooth size={18} />
                  </div>
                  <div>
                    <div className="font-serif text-base md:text-xl font-bold text-primary leading-tight">
                      {settings.siteName || "Tarkeswor Dentist"}
                    </div>
                    <div className="text-xs text-muted-foreground hidden md:block">
                      {settings.tagline || "आपको मुस्कुराहट हमारी प्राथमिकता"}
                    </div>
                  </div>
                </div>
              )}
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-primary relative group ${
                    location === link.href ? "text-primary" : "text-foreground"
                  }`}
                >
                  {link.label}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                    location === link.href ? "w-full" : "w-0 group-hover:w-full"
                  }`} />
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 md:gap-2">
              <Link
                href="/appointment"
                className="hidden md:flex items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                <Calendar size={16} />
                अपॉइंटमेंट
              </Link>

              {settings.phone && (
                <a
                  href={`tel:${settings.phone}`}
                  className="hidden md:flex items-center gap-1.5 text-primary px-3 py-2 rounded-full hover:bg-primary/10 transition-colors text-sm font-medium"
                >
                  <Phone size={16} />
                </a>
              )}

              <button
                className="md:hidden p-2 rounded-full hover:bg-muted transition-colors"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Menu"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>


      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              className="fixed top-0 right-0 bottom-0 w-72 bg-white z-50 shadow-2xl md:hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b shrink-0">
                <div className="flex items-center gap-2">
                  <div className="bg-primary text-white rounded-full p-1.5">
                    <Tooth size={16} />
                  </div>
                  <span className="font-serif text-base font-bold text-primary">
                    {settings.siteName || "Tarkeswor Dentist"}
                  </span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 hover:bg-muted rounded-full transition-colors"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex-1 p-4 overflow-y-auto">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center py-3 px-4 rounded-xl mb-1 font-medium transition-colors text-base ${
                        location === link.href
                          ? "bg-primary/10 text-primary"
                          : "hover:bg-muted text-foreground"
                      }`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Bottom section */}
              <div className="p-4 border-t shrink-0 space-y-3">
                <Link
                  href="/appointment"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 w-full bg-primary text-white px-4 py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Calendar size={18} />
                  अपॉइंटमेंट लिनुहोस्
                </Link>
                {settings.phone && (
                  <a
                    href={`tel:${settings.phone}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 w-full border px-4 py-3 rounded-xl font-medium text-sm hover:bg-muted transition-colors"
                  >
                    <Phone size={16} className="text-primary" />
                    <span>{settings.phone}</span>
                  </a>
                )}
                {settings.whatsapp && (
                  <a
                    href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                    target="_blank" rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 w-full bg-green-600 text-white px-4 py-2.5 rounded-xl font-medium text-sm hover:bg-green-500 transition-colors"
                  >
                    <span>WhatsApp सम्पर्क</span>
                  </a>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
