import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, Clock, Award, Users, Smile, Zap, Heart, Phone, MapPin, Calendar } from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import { useSiteSettings } from "@/hooks/useFirestore";

const SERVICES = [
  {
    id: "1",
    name: "नियमित सफाई",
    description: "व्यावसायिक दंत सफाई र मुँह की स्वच्छता",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1607613814075-e51df1bdc82f?w=400&q=80"
  },
  {
    id: "2",
    name: "दंत भराई",
    description: "गुहा भराई और मरम्मत उपचार",
    icon: Award,
    image: "https://images.unsplash.com/photo-1606398213895-c954eac34dba?w=400&q=80"
  },
  {
    id: "3",
    name: "रुट कनाल",
    description: "उन्नत रूट कनाल थेरेपी और दर्द राहत",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1598554416994-3d14a4f91e96?w=400&q=80"
  },
  {
    id: "4",
    name: "दंत प्रत्यारोपण",
    description: "प्रीमियम दंत इंप्लांट्स और प्रतिस्थापन",
    icon: Smile,
    image: "https://images.unsplash.com/photo-1598214886717-928e8c03e35a?w=400&q=80"
  },
];

const TEAM_MEMBERS = [
  {
    id: "1",
    name: "डॉ. राज शर्मा",
    specialization: "सामान्य दंतचिकित्सा",
    experience: 12,
    image: "https://images.unsplash.com/photo-1576091160550-112173f31c77?w=400&q=80",
  },
  {
    id: "2",
    name: "डॉ. प्रिया पटेल",
    specialization: "दंत सर्जरी",
    experience: 8,
    image: "https://images.unsplash.com/photo-1532043464475-fb3341d283a3?w=400&q=80",
  },
  {
    id: "3",
    name: "डॉ. अनिल कुमार",
    specialization: "दंत प्रत्यारोपण",
    experience: 15,
    image: "https://images.unsplash.com/photo-1559839734033-6461efaf98d6?w=400&q=80",
  },
];

const TESTIMONIALS = [
  {
    name: "विजय साहनी",
    text: "अत्यंत व्यावसायिक और सहानुभूतिपूर्ण टीम। मुझे अपने दंत कार्य के लिए बहुत सहज महसूस हुआ।",
    rating: 5,
  },
  {
    name: "सीमा शर्मा",
    text: "सर्वश्रेष्ठ दंत चिकित्सा सेवा जो मैंने कभी पाई है। आधुनिक सुविधाएं और देखभाल असाधारण है।",
    rating: 5,
  },
  {
    name: "राहुल वर्मा",
    text: "डॉ राज शर्मा ने मेरी दंत समस्या का बहुत अच्छे से इलाज किया। दर्द रहित और प्रभावी।",
    rating: 5,
  },
];

const FEATURES = [
  { icon: Clock, title: "24/7 उपलब्ध", desc: "आपातकालीन दंत सेवा" },
  { icon: Award, title: "प्रमाणित विशेषज्ञ", desc: "अनुभवी दंत चिकित्सक" },
  { icon: Users, title: "रोगी सम्मान", desc: "व्यक्तिगत देखभाल" },
  { icon: Zap, title: "आधुनिक तकनीक", desc: "नवीनतम उपकरण" },
];

export default function Home() {
  const { settings } = useSiteSettings();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <HeroBanner />

      {/* Features */}
      <section className="py-8 bg-primary/5 border-y border-primary/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <f.icon size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{f.title}</p>
                  <p className="text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Clinic */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1576091160669-112df278d93e?w=600&q=80"
                alt="क्लिनिक"
                className="rounded-2xl shadow-lg"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                {settings.siteName || "Tarkeswor Dentist"}
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {settings.aboutText || "Tarkeswor Dentist क्लिनिक आधुनिक दंत सेवा प्रदान गर्ने एक प्रीमियम डेंटल क्लिनिक हो। हामी उच्च गुणस्तरको दंत चिकित्सा सेवा र रोगी-केंद्रित देखभाल प्रदान गर्छौं।"}
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-primary/10 p-4 rounded-lg">
                  <p className="text-2xl font-bold text-primary">15+</p>
                  <p className="text-sm text-muted-foreground">वर्षको अनुभव</p>
                </div>
                <div className="bg-primary/10 p-4 rounded-lg">
                  <p className="text-2xl font-bold text-primary">5000+</p>
                  <p className="text-sm text-muted-foreground">संतुष्ट रोगी</p>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-all hover:scale-105"
              >
                अधिक जानकारी <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">हाम्रा सेवाहरु</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              व्यापक दंत चिकित्सा सेवाहरु जो आपको मुस्कुराहट को लागि डिजाइन गरिएको छ
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="p-5">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                    <service.icon size={24} className="text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{service.name}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-lg"
            >
              सभी सेवाहरु हेर्नुहोस् <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">हाम्रो टिम</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              अनुभवी र योग्य दंत चिकित्सकहरु जो आपकी सेवामा नियुक्त छन्
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
              >
                <div className="relative overflow-hidden h-64 bg-gradient-to-b from-primary/20 to-primary/5">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-semibold text-xl mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-2">{member.specialization}</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    {member.experience} वर्षको अनुभव
                  </p>
                  <div className="flex gap-1 justify-center">
                    {[1, 2, 3, 4, 5].map(s => (
                      <Star key={s} size={16} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">रोगीहरुको अनुभव</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              हाम्रा खुशी रोगीहरुले कस्तो भन्छन्
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-primary/10"
              >
                <div className="flex gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <span className="font-semibold text-sm">{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-20 bg-gradient-to-r from-gray-900 via-primary/20 to-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">
              आज नै अपॉइंटमेंट लिनुहोस्!
            </h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto text-lg">
              आपको दंत स्वास्थ्य हाम्रो प्राथमिकता। हमारे अनुभवी दंत चिकित्सकों से मिलें।
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/appointment"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/30"
              >
                <Calendar size={20} />
                अपॉइंटमेंट लिनुहोस्
              </Link>
              {settings.phone && (
                <a
                  href={`tel:${settings.phone}`}
                  className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all"
                >
                  <Phone size={20} />
                  {settings.phone}
                </a>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
