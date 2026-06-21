import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Search, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { useOrders, updateOrderStatus, deleteOrder } from "@/hooks/useFirestore";
import { formatNPR, ORDER_STATUS_MAP, timeAgo } from "@/lib/utils";
import type { Order } from "@/types";

const STATUS_OPTIONS = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"] as const;

export default function AdminOrders() {
  const { orders, loading } = useOrders();
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = orders.filter(o => {
    const matchSearch = !search ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerPhone.includes(search) ||
      o.id.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleStatusChange = async (order: Order, newStatus: Order["status"]) => {
    await updateOrderStatus(order.id, newStatus);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("यो order delete गर्ने?")) return;
    await deleteOrder(id);
  };

  const counts = STATUS_OPTIONS.reduce((acc, s) => ({
    ...acc,
    [s]: orders.filter(o => o.status === s).length,
  }), {} as Record<string, number>);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-xl md:text-2xl font-bold">Orders</h1>
        <span className="text-sm text-muted-foreground bg-white border rounded-full px-3 py-1">
          जम्मा: {orders.length}
        </span>
      </div>

      {/* Status pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        <button
          onClick={() => setFilterStatus("all")}
          className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${filterStatus === "all" ? "bg-gray-900 text-white" : "bg-white border"}`}
        >
          सबै ({orders.length})
        </button>
        {STATUS_OPTIONS.map(s => {
          const st = ORDER_STATUS_MAP[s];
          return (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                filterStatus === s ? "bg-gray-900 text-white" : "bg-white border"
              }`}
            >
              {st.label} ({counts[s] || 0})
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="नाम, फोन वा Order ID खोज्नुहोस्..."
          className="w-full pl-9 pr-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
        />
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => <div key={i} className="h-24 bg-white rounded-2xl border skeleton" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border">
          <ShoppingBag size={48} className="text-gray-200 mx-auto mb-3" />
          <p className="text-muted-foreground">कुनै order फेला परेन</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order, i) => {
            const status = ORDER_STATUS_MAP[order.status] || { label: order.status, color: "bg-gray-100 text-gray-600" };
            const isExpanded = expanded === order.id;
            return (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="bg-white rounded-2xl border overflow-hidden"
              >
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-semibold text-sm">{order.customerName}</p>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                          {status.label}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">{order.customerPhone} · {order.customerCity}</p>
                      <p className="text-xs text-muted-foreground font-mono mt-0.5">#{order.id.slice(0, 8).toUpperCase()}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-bold text-primary">{formatNPR(order.totalAmount)}</p>
                      <p className="text-xs text-muted-foreground">{timeAgo(order.createdAt)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3">
                    <select
                      value={order.status}
                      onChange={e => handleStatusChange(order, e.target.value as Order["status"])}
                      className="flex-1 text-xs border rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary bg-white"
                    >
                      {STATUS_OPTIONS.map(s => (
                        <option key={s} value={s}>{ORDER_STATUS_MAP[s].label}</option>
                      ))}
                    </select>
                    <button
                      onClick={() => setExpanded(isExpanded ? null : order.id)}
                      className="p-1.5 hover:bg-muted rounded-lg transition-colors"
                    >
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                    <button
                      onClick={() => handleDelete(order.id)}
                      className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={15} className="text-red-400" />
                    </button>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="border-t bg-gray-50 px-4 py-3"
                  >
                    <div className="space-y-2 mb-3">
                      {order.items?.map((item, j) => (
                        <div key={j} className="flex justify-between text-sm">
                          <span className="text-muted-foreground">{item.productName} × {item.quantity}</span>
                          <span className="font-medium">{formatNPR(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="text-xs text-muted-foreground space-y-1 border-t pt-2">
                      <p><strong>ठेगाना:</strong> {order.customerAddress}, {order.customerCity}</p>
                      <p><strong>भुक्तानी:</strong> {order.paymentMethod}</p>
                      {order.notes && <p><strong>नोट:</strong> {order.notes}</p>}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
