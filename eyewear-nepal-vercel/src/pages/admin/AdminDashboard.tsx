import { motion } from "framer-motion";
import { Tooth, Calendar, Users, Image, Grid, Eye, Phone, Settings } from "lucide-react";
import { Link } from "wouter";
import { useBanners, useGallery } from "@/hooks/useFirestore";
import { timeAgo } from "@/lib/utils";

export default function AdminDashboard() {
  const { banners } = useBanners();
  const { items: gallery } = useGallery();

  // Demo appointments data - in real app would come from Firebase
  const recentAppointments = [
    { id: "1", patientName: "राज कुमार", patientPhone: "9800000001", appointmentDate: "2025-06-26", appointmentTime: "10:00 AM", serviceName: "नियमित सफाई", status: "pending", createdAt: Date.now() - 3600000 },
    { id: "2", patientName: "प्रिया शर्मा", patientPhone: "9800000002", appointmentDate: "2025-06-27", appointmentTime: "02:00 PM", serviceName: "दंत भराई", status: "confirmed", createdAt: Date.now() - 7200000 },
  ];

  const STATS = [
    { label: "अपॉइंटमेंट", value: "12", icon: Calendar, color: "bg-blue-500", href: "/admin/appointments" },
    { label: "सेवाहरु", value: "6", icon: Tooth, color: "bg-green-500", href: "/admin/services" },
    { label: "दंत चिकित्सकहरु", value: "3", icon: Users, color: "bg-yellow-500", href: "/admin/dentists" },
    { label: "होम बैनरहरु", value: banners.length, icon: Image, color: "bg-primary", href: "/admin/banners" },
    { label: "पहिले र पछिले", value: gallery.length, icon: Grid, color: "bg-pink-500", href: "/admin/gallery" },
    { label: "क्लिनिक Settings", value: "सेटिङ्स", icon: Settings, color: "bg-purple-500", href: "/admin/settings" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-bold">Tarkeswor Dentist - Admin Dashboard</h1>
        <Link href="/" className="flex items-center gap-1.5 text-sm text-primary hover:underline">
          <Eye size={15} /> क्लिनिक हेर्नुहोस्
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

      {/* Recent Appointments */}
      <div className="bg-white rounded-2xl border p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold flex items-center gap-2">
            <Calendar size={18} className="text-primary" />
            आसन्न अपॉइंटमेंटहरू
          </h2>
          <Link href="/admin/appointments" className="text-sm text-primary hover:underline">
            सबै हेर्नुहोस्
          </Link>
        </div>

        {recentAppointments.length === 0 ? (
          <p className="text-center text-muted-foreground py-8 text-sm">कुनै अपॉइंटमेंट छैन</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground border-b">
                  <th className="pb-3 pr-4 font-medium">रोगी नाम</th>
                  <th className="pb-3 pr-4 font-medium">सेवा</th>
                  <th className="pb-3 pr-4 font-medium">तारीख र समय</th>
                  <th className="pb-3 pr-4 font-medium">स्थिति</th>
                  <th className="pb-3 font-medium">समय</th>
                </tr>
              </thead>
              <tbody>
                {recentAppointments.map(appt => {
                  const statusColor = appt.status === "pending" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700";
                  return (
                    <tr key={appt.id} className="border-b last:border-0 hover:bg-gray-50/50">
                      <td className="py-3 pr-4">
                        <p className="font-medium">{appt.patientName}</p>
                        <p className="text-xs text-muted-foreground">{appt.patientPhone}</p>
                      </td>
                      <td className="py-3 pr-4">{appt.serviceName}</td>
                      <td className="py-3 pr-4">
                        <p className="font-medium">{appt.appointmentDate}</p>
                        <p className="text-xs text-muted-foreground">{appt.appointmentTime}</p>
                      </td>
                      <td className="py-3 pr-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor}`}>
                          {appt.status === "pending" ? "अपेक्षा मा" : "पुष्टि गरिएको"}
                        </span>
                      </td>
                      <td className="py-3 text-xs text-muted-foreground">{timeAgo(appt.createdAt)}</td>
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
