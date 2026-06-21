import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Search } from "lucide-react";
import { useOrders } from "@/hooks/useFirestore";
import { formatNPR, ORDER_STATUS_MAP, timeAgo } from "@/lib/utils";

export default function Orders() {
  const { orders, loading } = useOrders();
  const [searchPhone, setSearchPhone] = useState("");
  const [searchId, setSearchId] = useState("");

  const filtered = orders.filter(o => {
    if (!searchPhone && !searchId) return true;
    const phoneMatch = searchPhone ? o.customerPhone.includes(searchPhone) : true;
    const idMatch = searchId ? o.id.toLowerCase().startsWith(searchId.toLowerCase()) : true;
    return phoneMatch && idMatch;
  });

  return (
    <div className="min-h-screen pt-16 md:pt-20 pb-12">
      <div className="bg-gray-900 text-white py-10 md:py-16">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-serif text-3xl md:text-5xl font-bold mb-2">अर्डर ट्र्याक</h1>
            <p className="text-gray-300">आफ्नो अर्डरको स्थिति जान्नुहोस्</p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search */}
        <div className="bg-white rounded-2xl border p-6 mb-6 max-w-xl mx-auto">
          <h2 className="font-semibold mb-4">अर्डर खोज्नुहोस्</h2>
          <div className="space-y-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="tel"
                value={searchPhone}
                onChange={e => setSearchPhone(e.target.value)}
                placeholder="फोन नम्बरले खोज्नुहोस्"
                className="w-full pl-9 pr-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={searchId}
                onChange={e => setSearchId(e.target.value)}
                placeholder="Order ID ले खोज्नुहोस्"
                className="w-full pl-9 pr-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1,2,3].map(i => (
              <div key={i} className="bg-white rounded-2xl border p-6 skeleton h-32" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <Package size={60} className="text-gray-200 mx-auto mb-4" />
            <h3 className="font-serif text-xl font-bold mb-2 text-gray-400">
              {searchPhone || searchId ? "कुनै अर्डर फेला परेन" : "कुनै अर्डर छैन"}
            </h3>
            <p className="text-muted-foreground text-sm">
              {searchPhone || searchId ? "सही फोन नम्बर वा Order ID हाल्नुहोस्" : "अर्डर गरेपछि यहाँ देखिनेछ"}
            </p>
          </div>
        ) : (
          <div className="space-y-4 max-w-2xl mx-auto">
            {filtered.map((order, i) => {
              const status = ORDER_STATUS_MAP[order.status] || { label: order.status, color: "bg-gray-100 text-gray-600" };
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-white rounded-2xl border p-5 md:p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="font-semibold">{order.customerName}</p>
                      <p className="text-sm text-muted-foreground">{order.customerPhone}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        ID: <span className="font-mono">{order.id.slice(0, 10).toUpperCase()}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${status.color}`}>
                        {status.label}
                      </span>
                      <p className="text-xs text-muted-foreground mt-1">{timeAgo(order.createdAt)}</p>
                    </div>
                  </div>

                  <div className="border-t pt-3 mb-3">
                    {order.items?.map((item, j) => (
                      <div key={j} className="flex justify-between text-sm py-1">
                        <span className="text-muted-foreground">{item.productName} × {item.quantity}</span>
                        <span className="font-medium">{formatNPR(item.price * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t pt-3">
                    <div>
                      <p className="text-xs text-muted-foreground">{order.customerCity}, {order.customerAddress}</p>
                      <p className="text-xs text-muted-foreground">{order.paymentMethod}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">जम्मा</p>
                      <p className="font-bold text-primary">{formatNPR(order.totalAmount)}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
