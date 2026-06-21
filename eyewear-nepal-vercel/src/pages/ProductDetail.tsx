import { useState } from "react";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { ShoppingCart, Star, Shield, Truck, RefreshCw, ChevronLeft, Plus, Minus, Check } from "lucide-react";
import { useProduct } from "@/hooks/useFirestore";
import { useCart } from "@/contexts/CartContext";
import { formatNPR } from "@/lib/utils";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const { product, loading } = useProduct(params?.id || "");
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      productName: product.name,
      productImage: product.images?.[0] || "",
      price: product.price,
      quantity: qty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!product) {
    const demo = {
      id: params?.id || "",
      name: "Classic Aviator Sunglasses",
      description: "उच्च गुणस्तरको aviator sunglasses। UV400 सुरक्षा, हल्का frame, आरामदायक fit। दिनभर लगाउँदा पनि थकान नहुने विशेष डिजाइन।",
      price: 1499,
      originalPrice: 2500,
      images: [
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80",
        "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80",
        "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=80",
      ],
      category: "Sunglasses",
      tags: ["aviator", "UV400", "classic"],
      inStock: true,
      featured: true,
      rating: 4.5,
      reviews: 128,
      createdAt: Date.now(),
    };

    return <ProductDetailView product={demo} qty={qty} setQty={setQty} activeImg={activeImg} setActiveImg={setActiveImg} added={added} handleAddToCart={handleAddToCart} />;
  }

  return <ProductDetailView product={product} qty={qty} setQty={setQty} activeImg={activeImg} setActiveImg={setActiveImg} added={added} handleAddToCart={handleAddToCart} />;
}

function ProductDetailView({ product, qty, setQty, activeImg, setActiveImg, added, handleAddToCart }: any) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen pt-16 md:pt-20 pb-12">
      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-primary">होम</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-primary">पसल</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Images */}
          <div>
            <motion.div
              key={activeImg}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-square rounded-2xl overflow-hidden bg-gray-50 mb-3"
            >
              {product.images?.[activeImg] ? (
                <img
                  src={product.images[activeImg]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-200">
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                  </svg>
                </div>
              )}
            </motion.div>
            {product.images && product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((img: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                      activeImg === i ? "border-primary" : "border-border"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <span className="inline-block bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full mb-3">
                {product.category}
              </span>
              <h1 className="font-serif text-2xl md:text-3xl font-bold mb-2">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={16} className={s <= Math.round(product.rating || 4) ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">({product.reviews || 0} समीक्षा)</span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-bold text-primary">{formatNPR(product.price)}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">{formatNPR(product.originalPrice)}</span>
                    <span className="bg-red-100 text-red-600 text-sm font-bold px-2 py-0.5 rounded-full">-{discount}%</span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{product.description}</p>

              {/* Tags */}
              {product.tags && product.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.tags.map((tag: string) => (
                    <span key={tag} className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Stock */}
              <div className={`inline-flex items-center gap-2 text-sm font-medium mb-6 px-3 py-1.5 rounded-full ${
                product.inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
              }`}>
                <span className={`w-2 h-2 rounded-full ${product.inStock ? "bg-green-500" : "bg-red-500"}`} />
                {product.inStock ? "Stock मा छ" : "Stock छैन"}
              </div>

              {/* Quantity */}
              {product.inStock && (
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-sm font-medium">मात्रा:</span>
                  <div className="flex items-center gap-2 border rounded-full px-3 py-1">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="w-7 h-7 flex items-center justify-center hover:bg-muted rounded-full transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-semibold">{qty}</span>
                    <button
                      onClick={() => setQty(qty + 1)}
                      className="w-7 h-7 flex items-center justify-center hover:bg-muted rounded-full transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-3 mb-8">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all ${
                    product.inStock
                      ? added
                        ? "bg-green-500 text-white"
                        : "bg-primary text-white hover:bg-primary/90 hover:scale-[1.02]"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {added ? <Check size={20} /> : <ShoppingCart size={20} />}
                  {added ? "Cart मा थपियो!" : product.inStock ? "Cart मा थप्नुहोस्" : "Stock छैन"}
                </button>
                <Link
                  href="/cart"
                  className="px-6 py-3 border-2 border-primary text-primary rounded-xl font-semibold hover:bg-primary/5 transition-colors whitespace-nowrap"
                >
                  Cart हेर्नुहोस्
                </Link>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-3 border-t pt-6">
                {[
                  { icon: Truck, label: "छिटो डेलिभरी" },
                  { icon: Shield, label: "असली प्रोडक्ट" },
                  { icon: RefreshCw, label: "७ दिन Return" },
                ].map(f => (
                  <div key={f.label} className="text-center">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-1.5">
                      <f.icon size={18} className="text-primary" />
                    </div>
                    <p className="text-xs text-muted-foreground">{f.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mt-8"
        >
          <ChevronLeft size={16} /> पसलमा फर्कनुहोस्
        </Link>
      </div>
    </div>
  );
}
