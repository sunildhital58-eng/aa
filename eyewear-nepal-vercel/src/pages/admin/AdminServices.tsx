import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, X, Save, Loader2 } from "lucide-react";

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  category: string;
}

export default function AdminServices() {
  const [services, setServices] = useState<Service[]>([
    {
      id: "1",
      name: "नियमित सफाई",
      description: "दांतों की नियमित सफाई और टार्टर हटाना",
      price: 500,
      duration: 30,
      category: "मूल सेवाएं",
    },
    {
      id: "2",
      name: "दंत भराई",
      description: "कैविटी भराई और दांतों की मरम्मत",
      price: 1500,
      duration: 45,
      category: "उपचार",
    },
    {
      id: "3",
      name: "रुट कैनाल ट्रीटमेंट",
      description: "संक्रमित दांत का उपचार",
      price: 5000,
      duration: 90,
      category: "उन्नत उपचार",
    },
    {
      id: "4",
      name: "दांत सफेद करना",
      description: "पेशेवर दांत सफेद करने की सेवा",
      price: 3000,
      duration: 60,
      category: "कॉस्मेटिक",
    },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Service>({
    id: "",
    name: "",
    description: "",
    price: 0,
    duration: 30,
    category: "मूल सेवाएं",
  });

  const categories = ["मूल सेवाएं", "उपचार", "उन्नत उपचार", "कॉस्मेटिक"];

  const handleAdd = () => {
    setFormData({
      id: Date.now().toString(),
      name: "",
      description: "",
      price: 0,
      duration: 30,
      category: "मूल सेवाएं",
    });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (service: Service) => {
    setFormData(service);
    setEditingId(service.id);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.description) {
      alert("कृपया सभी फील्ड भरें");
      return;
    }

    if (editingId) {
      setServices(services.map(s => s.id === editingId ? formData : s));
    } else {
      setServices([...services, formData]);
    }

    setShowForm(false);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("क्या आप यह सेवा हटाना चाहते हैं?")) {
      setServices(services.filter(s => s.id !== id));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-bold">दंत सेवाएं</h1>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all"
        >
          <Plus size={18} />
          नयाँ सेवा
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">{editingId ? "सेवा सम्पादन" : "नयाँ सेवा जोड़ें"}</h2>
            <button
              onClick={() => setShowForm(false)}
              className="p-1 hover:bg-gray-100 rounded-lg"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1">सेवा नाम</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="जैसे: नियमित सफाई"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">श्रेणी</label>
              <select
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">मूल्य (NPR)</label>
              <input
                type="number"
                value={formData.price}
                onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                placeholder="500"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">अवधि (मिनट)</label>
              <input
                type="number"
                value={formData.duration}
                onChange={e => setFormData({ ...formData, duration: Number(e.target.value) })}
                placeholder="30"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">विवरण</label>
              <textarea
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="इस सेवा का विवरण..."
                rows={3}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              />
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <button
              onClick={() => setShowForm(false)}
              className="px-4 py-2 border rounded-lg hover:bg-gray-50 transition-all"
            >
              रद्द करें
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all"
            >
              <Save size={16} />
              सहेजें
            </button>
          </div>
        </motion.div>
      )}

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map(service => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border p-5 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold text-lg">{service.name}</h3>
                <p className="text-xs text-primary bg-primary/10 inline-block px-2 py-1 rounded mt-1">
                  {service.category}
                </p>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => handleEdit(service)}
                  className="p-2 hover:bg-blue-100 rounded-lg transition-colors text-blue-600"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => handleDelete(service.id)}
                  className="p-2 hover:bg-red-100 rounded-lg transition-colors text-red-600"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-4">{service.description}</p>

            <div className="flex items-center justify-between pt-4 border-t">
              <div className="flex gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">मूल्य</p>
                  <p className="font-semibold text-primary">Rs. {service.price}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">अवधि</p>
                  <p className="font-semibold">{service.duration} मिनट</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {services.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">कोई सेवा नहीं</p>
          <button
            onClick={handleAdd}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90"
          >
            <Plus size={18} />
            पहली सेवा जोड़ें
          </button>
        </div>
      )}
    </div>
  );
}
