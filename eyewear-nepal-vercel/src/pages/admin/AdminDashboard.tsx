import { motion } from "framer-motion";
import { Package, ShoppingBag, Image, Grid, TrendingUp, Clock, Eye } from "lucide-react";
import { Link } from "wouter";
import { useProducts, useOrders, useBanners, useGallery } from "@/hooks/useFirestore";
import { formatNPR, ORDER_STATUS_MAP, timeAgo } from "@/lib/utils";

export default function AdminDashboard() {
  const { products } = useProducts();
  const { orders } = useOrders();
  const { banners } = useBanners();
  const { items: gallery } = useGallery();

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = orders.filter(o => o.status === "pending").length;
  const recentOrders = orders.slice(0, 5);

  const STATS = [
    { label: "कुल Products", value: products.length, icon: Package, color: "bg-blue-500", href: "/admin/products" },
    { label: "कुल Orders", value: orders.length, icon: ShoppingBag, color: "bg-green-500", href: "/admin/orders" },
    { label: "Pending Orders", value: pendingOrders, icon: Clock, color: "bg-yellow-500", href: "/admin/orders" },
    { label: "कुल Revenue", value: formatNPR(totalRevenue), icon: TrendingUp, color: "bg-primary", href: "/admin/orders" },
    { label: "Banners", value: banners.length, icon: Image, color: "bg-purple-500", href: "/admin/banners" },
    { label: "Gallery", value: gallery.length, icon: Grid, color: "bg-pink-500", href: "/admin/gallery" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-bold">Dashboard</h1>
        <Link href="/" className="flex items-center gap-1.5 text-sm text-primary hover:underline">
          <Eye size={15} /> Website हेर्नुहोस्
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <Link href={stat.href}>
              <div className="bg-white rounded-2xl p-4 md:p-5 border hover:shadow-md transition-shadow cursor-pointer group">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center`}>
                    <stat.icon size={20} className="text-white" />
                  </div>
                  <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors">हेर्नुहोस् →</span>
                </div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold">पछिल्ला अर्डरहरू</h2>
          <Link href="/admin/orders" className="text-sm text-primary hover:underline">
            सबै हेर्नुहोस्
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <p className="text-center text-muted-foreground py-8 text-sm">कुनै अर्डर छैन</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground border-b">
                  <th className="pb-3 pr-4 font-medium">ग्राहक</th>
                  <th className="pb-3 pr-4 font-medium">रकम</th>
                  <th className="pb-3 pr-4 font-medium">स्थिति</th>
                  <th className="pb-3 font-medium">समय</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => {
                  const status = ORDER_STATUS_MAP[order.status] || { label: order.status, color: "bg-gray-100 text-gray-600" };
                  return (
                    <tr key={order.id} className="border-b last:border-0 hover:bg-gray-50/50">
                      <td className="py-3 pr-4">
                        <p className="font-medium">{order.customerName}</p>
                        <p className="text-xs text-muted-foreground">{order.customerPhone}</p>
                      </td>
                      <td className="py-3 pr-4 font-semibold text-primary">{formatNPR(order.totalAmount)}</td>
                      <td className="py-3 pr-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                          {status.label}
                        </span>
                      </td>
                      <td className="py-3 text-xs text-muted-foreground">{timeAgo(order.createdAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
