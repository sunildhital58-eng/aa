import { motion } from "framer-motion";
import { ShoppingCart, Star, Heart, Check } from "lucide-react";
import { Link } from "wouter";
import { useCart } from "@/contexts/CartContext";
import { formatNPR } from "@/lib/utils";
import type { Product } from "@/types";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();
  const [wishlisted, setWishlisted] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    addItem({
      productId: product.id,
      productName: product.name,
      productImage: product.images?.[0] || "",
      price: product.price,
      quantity: 1,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
    >
      <Link href={`/product/${product.id}`}>
        <div className="bg-white rounded-2xl overflow-hidden border border-border group cursor-pointer hover:shadow-lg transition-shadow duration-300">
          {/* Image */}
          <div className="relative aspect-square bg-gray-50 overflow-hidden">
            {product.images?.[0] ? (
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                </svg>
              </div>
            )}

            {/* Badges */}
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              {discount > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  -{discount}%
                </span>
              )}
              {product.featured && (
                <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  Featured
                </span>
              )}
              {!product.inStock && (
                <span className="bg-gray-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  Stock छैन
                </span>
              )}
            </div>

            {/* Wishlist button - desktop hover, always touchable on mobile */}
            <button
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); setWishlisted(!wishlisted); }}
              className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm
                         opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity hover:scale-110"
            >
              <Heart
                size={14}
                className={wishlisted ? "fill-red-500 text-red-500" : "text-gray-400"}
              />
            </button>

            {/* Add to Cart - visible on mobile always, slide on desktop */}
            <div className="absolute bottom-0 left-0 right-0">
              {/* Desktop: slide in on hover */}
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`w-full py-2.5 text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300
                  hidden md:flex
                  translate-y-full group-hover:translate-y-0
                  ${product.inStock
                    ? addedFeedback
                      ? "bg-green-500 text-white"
                      : "bg-primary text-white hover:bg-primary/90"
                    : "bg-gray-400 text-white cursor-not-allowed"
                  }`}
              >
                {addedFeedback ? <Check size={16} /> : <ShoppingCart size={16} />}
                {addedFeedback ? "Cart मा थपियो!" : product.inStock ? "Cart मा थप्नुहोस्" : "Stock छैन"}
              </button>
            </div>

            {/* Mobile: floating cart button always visible */}
            {product.inStock && (
              <button
                onClick={handleAddToCart}
                className={`absolute bottom-2 right-2 md:hidden w-9 h-9 rounded-full shadow-lg flex items-center justify-center transition-all
                  ${addedFeedback ? "bg-green-500 text-white scale-110" : "bg-primary text-white"}`}
                aria-label="Cart मा थप्नुहोस्"
              >
                {addedFeedback ? <Check size={16} /> : <ShoppingCart size={16} />}
              </button>
            )}
          </div>

          {/* Info */}
          <div className="p-3 md:p-4">
            <p className="text-xs text-primary font-medium mb-1 uppercase tracking-wide">
              {product.category}
            </p>
            <h3 className="font-semibold text-sm md:text-base line-clamp-2 mb-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-2">
              {[1,2,3,4,5].map(s => (
                <Star
                  key={s}
                  size={11}
                  className={s <= Math.round(product.rating || 4)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                  }
                />
              ))}
              <span className="text-xs text-muted-foreground ml-1">({product.reviews || 0})</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-primary text-sm md:text-base">
                {formatNPR(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatNPR(product.originalPrice)}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
