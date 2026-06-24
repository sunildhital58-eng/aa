import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Star, Filter } from "lucide-react";
import { Link } from "wouter";

const BEFORE_AFTER_CASES = [
  {
    id: "1",
    title: "दंत भराई",
    category: "filling",
    description: "कैविटी रिपेयर और दंत संरक्षण",
    before: "https://images.unsplash.com/photo-1598213895917-a5cc6c2ae67e?w=400&q=80",
    after: "https://images.unsplash.com/photo-1607613814075-e51df1bdc82f?w=400&q=80",
    rating: 5,
    patientName: "राज कुमार",
  },
  {
    id: "2",
    title: "दंत श्वेतकरण",
    category: "whitening",
    description: "प्राकृतिक श्वेत और चमकदार दांत",
    before: "https://images.unsplash.com/photo-1598214886717-928e8c03e35a?w=400&q=80",
    after: "https://images.unsplash.com/photo-1606398213895-c954eac34dba?w=400&q=80",
    rating: 5,
    patientName: "प्रिया शर्मा",
  },
  {
    id: "3",
    title: "दंत संरेखण",
    category: "orthodontics",
    description: "ब्रेसेस के साथ दांत संरेखण",
    before: "https://images.unsplash.com/photo-1598554416994-3d14a4f91e96?w=400&q=80",
    after: "https://images.unsplash.com/photo-1576091160669-112df278d93e?w=400&q=80",
    rating: 5,
    patientName: "अंजलि वर्मा",
  },
  {
    id: "4",
    title: "कंपोजिट बॉन्डिंग",
    category: "cosmetic",
    description: "दांत की चिप्स और खरोंच की मरम्मत",
    before: "https://images.unsplash.com/photo-1576091160550-112173f31c77?w=400&q=80",
    after: "https://images.unsplash.com/photo-1532043464475-fb3341d283a3?w=400&q=80",
    rating: 5,
    patientName: "विक्रम सिंह",
  },
  {
    id: "5",
    title: "दंत प्रत्यारोपण",
    category: "implant",
    description: "पूर्ण दांत प्रतिस्थापन प्रत्यारोपण",
    before: "https://images.unsplash.com/photo-1559839734033-6461efaf98d6?w=400&q=80",
    after: "https://images.unsplash.com/photo-1598214886717-928e8c03e35a?w=400&q=80",
    rating: 5,
    patientName: "मीरा गुप्ता",
  },
  {
    id: "6",
    title: "मसूड़ा उपचार",
    category: "periodontics",
    description: "मसूड़े की बीमारी का इलाज और पुनर्निर्माण",
    before: "https://images.unsplash.com/photo-1606398213895-c954eac34dba?w=400&q=80",
    after: "https://images.unsplash.com/photo-1607613814075-e51df1bdc82f?w=400&q=80",
    rating: 5,
    patientName: "संजय पटेल",
  },
];

const CATEGORIES = [
  { id: "all", label: "सभी" },
  { id: "filling", label: "दंत भराई" },
  { id: "whitening", label: "श्वेतकरण" },
  { id: "orthodontics", label: "संरेखण" },
  { id: "cosmetic", label: "सौंदर्य" },
  { id: "implant", label: "प्रत्यारोपण" },
  { id: "periodontics", label: "मसूड़ा" },
];

export default function BeforeAfter() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCase, setSelectedCase] = useState<typeof BEFORE_AFTER_CASES[0] | null>(null);

  const filteredCases = selectedCategory === "all"
    ? BEFORE_AFTER_CASES
    : BEFORE_AFTER_CASES.filter(c => c.category === selectedCategory);

  return (
    <div className="min-h-screen pt-24 pb-12 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            पहिले र पछिले परिणाम
          </h1>
          <p className="text-muted-foreground text-lg">
            हाम्रा रोगीहरुको दांत परिवर्तनको यात्रा हेर्नुहोस्
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                selectedCategory === cat.id
                  ? "bg-primary text-white"
                  : "bg-white border border-gray-200 text-gray-700 hover:border-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredCases.map((caseItem, i) => (
            <motion.div
              key={caseItem.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedCase(caseItem)}
              className="cursor-pointer group"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all">
                {/* Before/After Comparison */}
                <div className="relative h-64 overflow-hidden bg-gray-100">
                  <img
                    src={caseItem.before}
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-end justify-center">
                    <div className="w-full h-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  </div>
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-1/2 h-full flex items-end justify-center pb-2">
                      <span className="bg-black/60 text-white text-xs font-semibold px-2 py-1 rounded">
                        पहिले
                      </span>
                    </div>
                    <div className="w-1/2 h-full flex items-end justify-center pb-2">
                      <span className="bg-primary text-white text-xs font-semibold px-2 py-1 rounded">
                        पछिले
                      </span>
                    </div>
                  </div>
                  {/* Hover overlay with after image */}
                  <img
                    src={caseItem.after}
                    alt="After"
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>

                {/* Info */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{caseItem.title}</h3>
                      <p className="text-sm text-primary">{caseItem.category}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{caseItem.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[...Array(caseItem.rating)].map((_, i) => (
                        <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <ArrowRight size={18} className="text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal/Lightbox */}
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedCase(null)}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={e => e.stopPropagation()}
              className="bg-white rounded-2xl overflow-hidden max-w-4xl w-full max-h-96 md:max-h-full"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                {/* Before */}
                <div className="relative h-96 md:h-auto bg-gray-100">
                  <img
                    src={selectedCase.before}
                    alt="Before"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    पहिले
                  </div>
                </div>

                {/* After */}
                <div className="relative h-96 md:h-auto bg-gray-100 flex flex-col justify-between">
                  <img
                    src={selectedCase.after}
                    alt="After"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                    पछिले
                  </div>
                  
                  {/* Case Info */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 text-white">
                    <h3 className="font-semibold text-xl mb-2">{selectedCase.title}</h3>
                    <p className="text-sm text-gray-200 mb-3">{selectedCase.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">
                          {selectedCase.patientName[0]}
                        </div>
                        <span className="text-sm">{selectedCase.patientName}</span>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(selectedCase.rating)].map((_, i) => (
                          <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Close Button */}
                  <button
                    onClick={() => setSelectedCase(null)}
                    className="absolute top-4 left-4 md:left-auto md:right-4 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-900 via-primary/20 to-gray-900 text-white rounded-2xl p-8 md:p-12 text-center"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            अपनी हँसी को परिवर्तन शुरु करें
          </h2>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            ये सभी सफल परिणाम हमारे रोगीहरु के विश्वास और हमारी टीम की कोशिश का फल है।
          </p>
          <Link
            href="/appointment"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary/90 transition-all hover:scale-105"
          >
            अपॉइंटमेंट बुक करें
            <ArrowRight size={20} />
          </Link>
        </motion.section>
      </div>
    </div>
  );
}
