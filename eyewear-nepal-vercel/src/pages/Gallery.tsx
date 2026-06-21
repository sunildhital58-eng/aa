import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { useGallery } from "@/hooks/useFirestore";

const DEMO_GALLERY = [
  { id: "g1", imageUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80", caption: "Aviator Sunglasses", category: "Sunglasses", order: 1 },
  { id: "g2", imageUrl: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=500&q=80", caption: "Classic Eye Glasses", category: "EyeGlasses", order: 2 },
  { id: "g3", imageUrl: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=500&q=80", caption: "Reading Glasses", category: "ReadingGlasses", order: 3 },
  { id: "g4", imageUrl: "https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=500&q=80", caption: "Sports Glasses", category: "Sports", order: 4 },
  { id: "g5", imageUrl: "https://images.unsplash.com/photo-1529139574466-a303027614a1?w=500&q=80", caption: "Fashion Frames", category: "Fashion", order: 5 },
  { id: "g6", imageUrl: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&q=80", caption: "Oversized Sunglasses", category: "Sunglasses", order: 6 },
  { id: "g7", imageUrl: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=500&q=80", caption: "Summer Collection", category: "Sunglasses", order: 7 },
  { id: "g8", imageUrl: "https://images.unsplash.com/photo-1484589065579-248aad0d8b13?w=500&q=80", caption: "Luxury Frames", category: "Luxury", order: 8 },
  { id: "g9", imageUrl: "https://images.unsplash.com/photo-1545239705-1564e58b9e4a?w=500&q=80", caption: "Kids Glasses", category: "Kids", order: 9 },
];

export default function Gallery() {
  const { items, loading } = useGallery();
  const [selected, setSelected] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("सबै");

  const displayItems = items.length > 0 ? items : DEMO_GALLERY;
  const categories = ["सबै", ...Array.from(new Set(displayItems.map(i => i.category)))];
  const filtered = activeCategory === "सबै" ? displayItems : displayItems.filter(i => i.category === activeCategory);
  const selectedItem = displayItems.find(i => i.id === selected);

  return (
    <div className="min-h-screen pt-16 md:pt-20 pb-12">
      {/* Header */}
      <div className="bg-gray-900 text-white py-10 md:py-16">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-2">ग्यालरी</h1>
            <p className="text-gray-300">हाम्रा उत्पादनहरूको सुन्दर संग्रह</p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "bg-primary text-white"
                  : "bg-white border hover:border-primary/50 hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="aspect-square skeleton rounded-xl" />
            ))}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            <AnimatePresence>
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  className="relative group overflow-hidden rounded-2xl cursor-pointer aspect-square bg-gray-100"
                  onClick={() => setSelected(item.id)}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <ZoomIn size={28} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  {item.caption && (
                    <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform">
                      <p className="text-white text-sm font-medium">{item.caption}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl max-h-[90vh] w-full"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.caption}
                className="w-full h-full object-contain rounded-xl max-h-[80vh]"
              />
              {selectedItem.caption && (
                <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-4 rounded-b-xl">
                  <p className="font-medium">{selectedItem.caption}</p>
                  <p className="text-sm text-gray-300">{selectedItem.category}</p>
                </div>
              )}
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
