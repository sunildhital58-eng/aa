import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Filter, X, SlidersHorizontal } from "lucide-react";
import { useProducts } from "@/hooks/useFirestore";
import ProductCard from "@/components/ProductCard";
import { useSearch } from "wouter";

const CATEGORIES = ["सबै", "Sunglasses", "EyeGlasses", "ReadingGlasses", "SportsGlasses", "ContactLens"];

const DEMO_PRODUCTS = [
  { id: "d1", name: "Classic Aviator Sunglasses", description: "UV400 सुरक्षा", price: 1499, originalPrice: 2500, images: ["https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80"], category: "Sunglasses", tags: ["aviator"], inStock: true, featured: true, rating: 4.5, reviews: 128, createdAt: Date.now() },
  { id: "d2", name: "Premium Reading Glasses", description: "आँखाको थकान कम", price: 899, originalPrice: 1500, images: ["https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&q=80"], category: "ReadingGlasses", tags: ["reading"], inStock: true, featured: false, rating: 4.8, reviews: 89, createdAt: Date.now() - 1000 },
  { id: "d3", name: "Trendy Cat Eye Frames", description: "फ्यासनेबल डिजाइन", price: 1299, originalPrice: 2000, images: ["https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&q=80"], category: "EyeGlasses", tags: ["cat-eye"], inStock: true, featured: true, rating: 4.3, reviews: 64, createdAt: Date.now() - 2000 },
  { id: "d4", name: "Sports Performance Glasses", description: "खेलकुदका लागि", price: 2199, images: ["https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=400&q=80"], category: "SportsGlasses", tags: ["sports"], inStock: true, featured: false, rating: 4.7, reviews: 43, createdAt: Date.now() - 3000 },
  { id: "d5", name: "Round Metal Frames", description: "रेट्रो स्टाइल", price: 1099, images: ["https://images.unsplash.com/photo-1529139574466-a303027614a1?w=400&q=80"], category: "EyeGlasses", tags: ["round", "metal"], inStock: true, featured: false, rating: 4.2, reviews: 31, createdAt: Date.now() - 4000 },
  { id: "d6", name: "Oversized Fashion Sunglasses", description: "ट्रेन्डी ओभरसाइज्ड", price: 1799, originalPrice: 2800, images: ["https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80"], category: "Sunglasses", tags: ["oversized", "fashion"], inStock: true, featured: false, rating: 4.6, reviews: 77, createdAt: Date.now() - 5000 },
];

export default function Shop() {
  const { products, loading } = useProducts();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const initialQ = params.get("q") || "";
  const initialCat = params.get("category") || "सबै";

  const [searchQ, setSearchQ] = useState(initialQ);
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [sortBy, setSortBy] = useState("newest");
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [filterOpen, setFilterOpen] = useState(false);

  const displayProducts = products.length > 0 ? products : DEMO_PRODUCTS;

  const filtered = useMemo(() => {
    let list = [...displayProducts] as typeof DEMO_PRODUCTS;

    if (searchQ) {
      const q = searchQ.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tags || []).some(t => t.toLowerCase().includes(q))
      );
    }

    if (activeCategory && activeCategory !== "सबै") {
      list = list.filter(p => p.category === activeCategory);
    }

    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sortBy) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break;
      default: list.sort((a, b) => b.createdAt - a.createdAt);
    }

    return list;
  }, [displayProducts, searchQ, activeCategory, sortBy, priceRange]);

  return (
    <div className="min-h-screen pt-16 md:pt-20">
      {/* Header */}
      <div className="bg-gray-900 text-white py-10 md:py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-2">हाम्रो पसल</h1>
            <p className="text-gray-300">उच्च गुणस्तरको चश्माहरू एकै ठाउँमा</p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 md:py-8">
        {/* Search + Sort + Filter */}
        <div className="flex flex-wrap gap-3 mb-6">
          <div className="flex-1 min-w-48 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQ}
              onChange={e => setSearchQ(e.target.value)}
              placeholder="चश्मा खोज्नुहोस्..."
              className="w-full pl-10 pr-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
            />
            {searchQ && (
              <button onClick={() => setSearchQ("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X size={16} />
              </button>
            )}
          </div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
          >
            <option value="newest">नयाँ पहिले</option>
            <option value="price-asc">कम मूल्य पहिले</option>
            <option value="price-desc">बढी मूल्य पहिले</option>
            <option value="rating">रेटिङ</option>
          </select>
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 px-4 py-2.5 border rounded-lg text-sm hover:bg-muted transition-colors bg-white"
          >
            <SlidersHorizontal size={16} />
            <span className="hidden sm:inline">फिल्टर</span>
          </button>
        </div>

        {/* Filter Panel */}
        {filterOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white border rounded-xl p-4 mb-6"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">फिल्टर</h3>
              <button onClick={() => { setPriceRange([0, 50000]); setActiveCategory("सबै"); }} className="text-xs text-primary">
                Reset
              </button>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">मूल्य सीमा: रू {priceRange[0]} - रू {priceRange[1]}</p>
              <input
                type="range"
                min={0}
                max={50000}
                step={100}
                value={priceRange[1]}
                onChange={e => setPriceRange([0, Number(e.target.value)])}
                className="w-full accent-primary"
              />
            </div>
          </motion.div>
        )}

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-sm"
                  : "bg-white border hover:border-primary/50 hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">
            {filtered.length} उत्पादन{searchQ ? ` "${searchQ}" को लागि` : ""}
          </p>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border">
                <div className="aspect-square skeleton" />
                <div className="p-4 space-y-2">
                  <div className="h-3 skeleton rounded w-1/3" />
                  <div className="h-4 skeleton rounded w-2/3" />
                  <div className="h-5 skeleton rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-serif text-xl font-bold mb-2">कुनै उत्पादन फेला परेन</h3>
            <p className="text-muted-foreground mb-4">अर्को खोज प्रयास गर्नुहोस्</p>
            <button
              onClick={() => { setSearchQ(""); setActiveCategory("सबै"); }}
              className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-primary/90"
            >
              Reset गर्नुहोस्
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((p, i) => (
              <ProductCard key={p.id} product={p as any} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
