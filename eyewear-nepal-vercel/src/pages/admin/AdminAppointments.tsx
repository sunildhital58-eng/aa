import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, Check, X, Loader2, Search } from "lucide-react";

interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  appointmentDate: string;
  appointmentTime: string;
  serviceName: string;
  dentistName: string;
  notes: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
}

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "1",
      patientName: "राज कुमार",
      patientPhone: "9800000001",
      patientEmail: "raj@example.com",
      appointmentDate: "2025-06-26",
      appointmentTime: "10:00 AM",
      serviceName: "नियमित सफाई",
      dentistName: "डॉ. सन्तोष शर्मा",
      notes: "दाढ़ी में दर्द",
      status: "pending",
    },
    {
      id: "2",
      patientName: "प्रिया शर्मा",
      patientPhone: "9800000002",
      patientEmail: "priya@example.com",
      appointmentDate: "2025-06-27",
      appointmentTime: "02:00 PM",
      serviceName: "दंत भराई",
      dentistName: "डॉ. राज शाह",
      notes: "दांत की सड़न",
      status: "confirmed",
    },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "confirmed" | "completed" | "cancelled">("all");

  const filteredAppointments = appointments.filter(apt => {
    const matchesSearch = apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.patientPhone.includes(searchTerm) ||
      apt.serviceName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || apt.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const updateStatus = (id: string, newStatus: Appointment["status"]) => {
    setAppointments(appointments.map(apt =>
      apt.id === id ? { ...apt, status: newStatus } : apt
    ));
  };

  const deleteAppointment = (id: string) => {
    setAppointments(appointments.filter(apt => apt.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-700";
      case "confirmed": return "bg-green-100 text-green-700";
      case "completed": return "bg-blue-100 text-blue-700";
      case "cancelled": return "bg-red-100 text-red-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending": return "अपेक्षा मा";
      case "confirmed": return "पुष्टि गरिएको";
      case "completed": return "पूर्ण";
      case "cancelled": return "रद्द";
      default: return status;
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-bold">अपॉइंटमेंट व्यवस्थापन</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all">
          <Plus size={18} />
          नयाँ अपॉइंटमेंट
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="रोगी नाम, फोन वा सेवा खोज्नुहोस्..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value as any)}
          className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
        >
          <option value="all">सबै स्थिति</option>
          <option value="pending">अपेक्षा मा</option>
          <option value="confirmed">पुष्टि गरिएको</option>
          <option value="completed">पूर्ण</option>
          <option value="cancelled">रद्द</option>
        </select>
      </div>

      {/* Appointments Table */}
      <div className="bg-white rounded-2xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted-foreground border-b bg-gray-50">
                <th className="px-6 py-4 font-medium">रोगी</th>
                <th className="px-6 py-4 font-medium">तारीख र समय</th>
                <th className="px-6 py-4 font-medium">सेवा</th>
                <th className="px-6 py-4 font-medium">दंत चिकित्सक</th>
                <th className="px-6 py-4 font-medium">स्थिति</th>
                <th className="px-6 py-4 font-medium">कार्य</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map(apt => (
                <motion.tr
                  key={apt.id}
                  className="border-b last:border-0 hover:bg-gray-50/50 transition-colors"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <td className="px-6 py-4">
                    <p className="font-medium">{apt.patientName}</p>
                    <p className="text-xs text-muted-foreground">{apt.patientPhone}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium">{apt.appointmentDate}</p>
                    <p className="text-xs text-muted-foreground">{apt.appointmentTime}</p>
                  </td>
                  <td className="px-6 py-4">{apt.serviceName}</td>
                  <td className="px-6 py-4">{apt.dentistName}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(apt.status)}`}>
                      {getStatusLabel(apt.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {apt.status === "pending" && (
                        <>
                          <button
                            onClick={() => updateStatus(apt.id, "confirmed")}
                            className="p-2 hover:bg-green-100 rounded-lg transition-colors text-green-600"
                            title="पुष्टि गर्नुहोस्"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            onClick={() => updateStatus(apt.id, "cancelled")}
                            className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
                            title="रद्द गर्नुहोस्"
                          >
                            <X size={16} />
                          </button>
                        </>
                      )}
                      <button
                        className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                        title="सम्पादन गर्नुहोस्"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => deleteAppointment(apt.id)}
                        className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
                        title="हटाउनुहोस्"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredAppointments.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">कुनै अपॉइंटमेंट फेला परेन</p>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[
          { label: "कुल अपॉइंटमेंट", value: appointments.length, color: "bg-blue-100 text-blue-700" },
          { label: "अपेक्षा मा", value: appointments.filter(a => a.status === "pending").length, color: "bg-yellow-100 text-yellow-700" },
          { label: "पुष्टि गरिएको", value: appointments.filter(a => a.status === "confirmed").length, color: "bg-green-100 text-green-700" },
          { label: "रद्द", value: appointments.filter(a => a.status === "cancelled").length, color: "bg-red-100 text-red-700" },
        ].map(stat => (
          <div key={stat.label} className={`${stat.color} rounded-xl p-4 text-center`}>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-xs mt-1 opacity-75">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
