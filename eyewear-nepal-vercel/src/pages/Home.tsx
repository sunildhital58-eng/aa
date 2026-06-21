import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, Truck, Shield, RefreshCw, Headphones, ChevronRight } from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import ProductCard from "@/components/ProductCard";
import { useFeaturedProducts, useGallery } from "@/hooks/useFirestore";

const CATEGORIES = [
  { name: "Sunglasses", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80", href: "/shop?category=Sunglasses" },
  { name: "Eye Glasses", image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&q=80", href: "/shop?category=EyeGlasses" },
  { name: "Reading Glasses", image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&q=80", href: "/shop?category=ReadingGlasses" },
  { name: "Sports Glasses", image: "https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=400&q=80", href: "/shop?category=SportsGlasses" },
];

const FEATURES = [
  { icon: Truck, title: "छिटो डेलिभरी", desc: "काठमाडौंमा १-२ दिन" },
  { icon: Shield, title: "१०० % असली", desc: "ब्रान्डेड र गुणस्तरीय" },
  { icon: RefreshCw, title: "७ दिन Return", desc: "सन्तुष्ट नभए फिर्ता" },
  { icon: Headphones, title: "२४/७ सपोर्ट", desc: "सधैं मद्दत गर्छौं" },
];

const DEMO_PRODUCTS = [
  {
    id: "demo1",
    name: "Classic Aviator Sunglasses",
    description: "टाइमलेस aviator स्टाइल, UV400 सुरक्षा",
    price: 1499,
    originalPrice: 2500,
    images: ["https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80"],
    category: "Sunglasses",
    tags: ["aviator", "classic"],
    inStock: true,
    featured: true,
    rating: 4.5,
    reviews: 128,
    createdAt: Date.now(),
  },
  {
    id: "demo2",
    name: "Premium Reading Glasses",
    description: "आँखाको थकान कम गर्ने premium lens",
    price: 899,
    originalPrice: 1500,
    images: ["https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&q=80"],
    category: "ReadingGlasses",
    tags: ["reading", "premium"],
    inStock: true,
    featured: true,
    rating: 4.8,
    reviews: 89,
    createdAt: Date.now() - 1000,
  },
  {
    id: "demo3",
    name: "Trendy Cat Eye Frames",
    description: "फ्यासनेबल cat-eye डिजाइन",
    price: 1299,
    originalPrice: 2000,
    images: ["https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&q=80"],
    category: "EyeGlasses",
    tags: ["cat-eye", "trendy"],
    inStock: true,
    featured: true,
    rating: 4.3,
    reviews: 64,
    createdAt: Date.now() - 2000,
  },
  {
    id: "demo4",
    name: "Sports Performance Glasses",
    description: "खेलकुदका लागि विशेष डिजाइन",
    price: 2199,
    images: ["https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=400&q=80"],
    category: "SportsGlasses",
    tags: ["sports", "performance"],
    inStock: true,
    featured: true,
    rating: 4.7,
    reviews: 43,
    createdAt: Date.now() - 3000,
  },
];

export default function Home() {
  const { products, loading } = useFeaturedProducts();
  const { items: galleryItems } = useGallery();
  const displayProducts = products.length > 0 ? products : DEMO_PRODUCTS;
  const displayGallery = galleryItems.slice(0, 6);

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

      {/* Categories */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8 md:mb-12"
          >
            <h2 className="font-serif text-2xl md:text-4xl font-bold mb-2">वर्गीकरण</h2>
            <p className="text-muted-foreground">आफ्नो मनपर्ने चश्मा छान्नुहोस्</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={cat.href} className="group block relative rounded-2xl overflow-hidden aspect-square shadow-sm hover:shadow-lg transition-shadow">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                    <h3 className="text-white font-semibold text-sm md:text-base">{cat.name}</h3>
                    <p className="text-white/70 text-xs flex items-center gap-1 mt-1 group-hover:text-white transition-colors">
                      हेर्नुहोस् <ChevronRight size={12} />
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-8 md:mb-12"
          >
            <div>
              <h2 className="font-serif text-2xl md:text-4xl font-bold mb-2">विशेष उत्पादन</h2>
              <p className="text-muted-foreground">हाम्रा सबैभन्दा लोकप्रिय चश्माहरू</p>
            </div>
            <Link href="/shop" className="flex items-center gap-1 text-primary font-medium text-sm hover:gap-2 transition-all whitespace-nowrap">
              सबै हेर्नुहोस् <ArrowRight size={16} />
            </Link>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {[1,2,3,4].map(i => (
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
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {displayProducts.map((p, i) => (
                <ProductCard key={p.id} product={p as any} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Gallery Preview */}
      {displayGallery.length > 0 && (
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-end justify-between mb-8"
            >
              <div>
                <h2 className="font-serif text-2xl md:text-4xl font-bold mb-2">ग्यालरी</h2>
                <p className="text-muted-foreground">हाम्रा उत्पादनहरूको झलक</p>
              </div>
              <Link href="/gallery" className="flex items-center gap-1 text-primary font-medium text-sm hover:gap-2 transition-all">
                सबै हेर्नुहोस् <ArrowRight size={16} />
              </Link>
            </motion.div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {displayGallery.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="relative group overflow-hidden rounded-xl aspect-square bg-gray-100"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  {item.caption && (
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                      <p className="text-white text-sm font-medium">{item.caption}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-serif text-2xl md:text-4xl font-bold mb-2">ग्राहकहरूको अनुभव</h2>
            <p className="text-muted-foreground">हाम्रा खुसी ग्राहकहरूले के भन्छन्</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "राम बहादुर श्रेष्ठ", review: "धेरै राम्रो सेवा! छिटो डेलिभरी र उत्कृष्ट गुणस्तर। मैले sunglasses लिएको थिएँ - पूर्णतः सन्तुष्ट।", rating: 5 },
              { name: "सुमन थापा", review: "Admin panel बाट order track गर्न मिल्यो। सबै कुरा transparent छ। निकै राम्रो अनुभव!", rating: 5 },
              { name: "कमला गुरुङ", review: "Reading glasses को quality एकदमै राम्रो छ। आँखाको थकान पनि कम भयो। धन्यवाद!", rating: 4 },
            ].map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border"
              >
                <div className="flex gap-1 mb-3">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={16} className={s <= t.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                  ))}
                </div>
                <p className="text-sm text-gray-600 mb-4 italic">"{t.review}"</p>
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
      <section className="py-12 md:py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-2xl md:text-5xl font-bold mb-4">
              अहिले नै आफ्नो मनपर्ने चश्मा छान्नुहोस्!
            </h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto">
              सयौं प्रकारका चश्माहरू उपलब्ध छन्। छिटो डेलिभरी र उत्कृष्ट सेवाको ग्यारेन्टी।
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/30"
            >
              पसल हेर्नुहोस् <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
