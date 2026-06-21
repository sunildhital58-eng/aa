import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { formatNPR } from "@/lib/utils";

export default function Cart() {
  const { items, removeItem, updateQuantity, total } = useCart();

  return (
    <div className="min-h-screen pt-16 md:pt-20 pb-12">
      <div className="container mx-auto px-4 py-8">
        <h1 className="font-serif text-2xl md:text-4xl font-bold mb-8 flex items-center gap-3">
          <ShoppingCart size={28} className="text-primary" />
          मेरो Cart
        </h1>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <ShoppingBag size={80} className="text-gray-200 mx-auto mb-4" />
            <h2 className="font-serif text-xl font-bold mb-2 text-gray-400">Cart खाली छ</h2>
            <p className="text-muted-foreground mb-6">हाम्रो पसलबाट मनपर्ने चश्मा छान्नुहोस्!</p>
            <Link href="/shop" className="bg-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors">
              पसलमा जानुहोस्
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-3">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.productId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    className="bg-white rounded-2xl border p-4 flex gap-4"
                  >
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-gray-50 shrink-0">
                      {item.productImage ? (
                        <img src={item.productImage} alt={item.productName} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-300 text-2xl">👓</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm md:text-base truncate mb-1">{item.productName}</h3>
                      <p className="text-primary font-bold text-base md:text-lg">{formatNPR(item.price)}</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2 border rounded-full px-2 py-1">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center hover:bg-muted rounded-full transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center hover:bg-muted rounded-full transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-sm">{formatNPR(item.price * item.quantity)}</span>
                          <button
                            onClick={() => removeItem(item.productId)}
                            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl border p-6 sticky top-24">
                <h2 className="font-semibold text-lg mb-4">अर्डर सारांश</h2>
                <div className="space-y-3 mb-4">
                  {items.map(item => (
                    <div key={item.productId} className="flex justify-between text-sm">
                      <span className="text-muted-foreground truncate pr-2">{item.productName} × {item.quantity}</span>
                      <span className="font-medium shrink-0">{formatNPR(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-4 mb-4">
                  <div className="flex justify-between font-bold text-lg">
                    <span>जम्मा</span>
                    <span className="text-primary">{formatNPR(total)}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">डेलिभरी शुल्क बाहेक</p>
                </div>
                <Link
                  href="/checkout"
                  className="w-full bg-primary text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors hover:scale-[1.02]"
                >
                  अर्डर गर्नुहोस् <ArrowRight size={18} />
                </Link>
                <Link
                  href="/shop"
                  className="w-full mt-3 border py-3 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-muted transition-colors text-sm"
                >
                  किनमेल जारी राख्नुहोस्
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
