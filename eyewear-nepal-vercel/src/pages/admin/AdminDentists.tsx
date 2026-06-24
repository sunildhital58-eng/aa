import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, X, Save, User } from "lucide-react";

interface Dentist {
  id: string;
  name: string;
  qualification: string;
  experience: number;
  specialization: string;
  phone: string;
  email: string;
  imageUrl: string;
  bio: string;
}

export default function AdminDentists() {
  const [dentists, setDentists] = useState<Dentist[]>([
    {
      id: "1",
      name: "डॉ. सन्तोष शर्मा",
      qualification: "BDS, MDS (Periodontics)",
      experience: 10,
      specialization: "पीरियोडोंटिक्स",
      phone: "+977 9800000001",
      email: "santosh@tarkeswor-dentist.com",
      imageUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=santosh",
      bio: "10 साल का अनुभव के साथ पेरियोडॉन्टल रोगों में विशेषज्ञ",
    },
    {
      id: "2",
      name: "डॉ. राज शाह",
      qualification: "BDS, MDS (Prosthodontics)",
      experience: 8,
      specialization: "प्रोस्थोडोंटिक्स",
      phone: "+977 9800000002",
      email: "raj@tarkeswor-dentist.com",
      imageUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=raj",
      bio: "दांत प्रत्यारोपण और नकली दांतों में विशेषज्ञ",
    },
    {
      id: "3",
      name: "डॉ. नीता पाण्डे",
      qualification: "BDS, MDS (Orthodontics)",
      experience: 7,
      specialization: "ऑर्थोडॉन्टिक्स",
      phone: "+977 9800000003",
      email: "neeta@tarkeswor-dentist.com",
      imageUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=neeta",
      bio: "ब्रेसेस और दांतों के संरेखण में विशेषज्ञ",
    },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Dentist>({
    id: "",
    name: "",
    qualification: "",
    experience: 0,
    specialization: "",
    phone: "",
    email: "",
    imageUrl: "",
    bio: "",
  });

  const handleAdd = () => {
    setFormData({
      id: Date.now().toString(),
      name: "",
      qualification: "",
      experience: 0,
      specialization: "",
      phone: "",
      email: "",
      imageUrl: "",
      bio: "",
    });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (dentist: Dentist) => {
    setFormData(dentist);
    setEditingId(dentist.id);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.qualification) {
      alert("कृपया आवश्यक फील्ड भरें");
      return;
    }

    if (editingId) {
      setDentists(dentists.map(d => d.id === editingId ? formData : d));
    } else {
      setDentists([...dentists, formData]);
    }

    setShowForm(false);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (confirm("क्या आप इस दंत चिकित्सक को हटाना चाहते हैं?")) {
      setDentists(dentists.filter(d => d.id !== id));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl font-bold">दंत चिकित्सक</h1>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all"
        >
          <Plus size={18} />
          नया दंत चिकित्सक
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
            <h2 className="font-semibold">{editingId ? "दंत चिकित्सक सम्पादन" : "नया दंत चिकित्सक जोड़ें"}</h2>
            <button
              onClick={() => setShowForm(false)}
              className="p-1 hover:bg-gray-100 rounded-lg"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1">नाम *</label>
              <input
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="डॉ. नाम"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">योग्यता *</label>
              <input
                type="text"
                value={formData.qualification}
                onChange={e => setFormData({ ...formData, qualification: e.target.value })}
                placeholder="BDS, MDS (Specialization)"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">विशेषज्ञता</label>
              <input
                type="text"
                value={formData.specialization}
                onChange={e => setFormData({ ...formData, specialization: e.target.value })}
                placeholder="जैसे: पीरियोडोंटिक्स"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">अनुभव (वर्ष)</label>
              <input
                type="number"
                value={formData.experience}
                onChange={e => setFormData({ ...formData, experience: Number(e.target.value) })}
                placeholder="10"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">फोन</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+977 9800000000"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">ईमेल</label>
              <input
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@example.com"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">छवि URL</label>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="https://example.com/image.jpg"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">परिचय</label>
              <textarea
                value={formData.bio}
                onChange={e => setFormData({ ...formData, bio: e.target.value })}
                placeholder="दंत चिकित्सक के बारे में..."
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

      {/* Dentists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {dentists.map(dentist => (
          <motion.div
            key={dentist.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border overflow-hidden hover:shadow-md transition-shadow"
          >
            {/* Avatar */}
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center relative">
              {dentist.imageUrl ? (
                <img src={dentist.imageUrl} alt={dentist.name} className="w-full h-full object-cover" />
              ) : (
                <User size={48} className="text-primary opacity-50" />
              )}
              <div className="absolute top-3 right-3 flex gap-1">
                <button
                  onClick={() => handleEdit(dentist)}
                  className="p-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors shadow-md"
                >
                  <Edit size={16} />
                </button>
                <button
                  onClick={() => handleDelete(dentist.id)}
                  className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors shadow-md"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-5">
              <h3 className="font-semibold text-lg mb-1">{dentist.name}</h3>
              <p className="text-xs text-primary bg-primary/10 inline-block px-2 py-0.5 rounded mb-3">
                {dentist.specialization}
              </p>

              <div className="space-y-2 mb-4 text-sm">
                <p><span className="text-muted-foreground">योग्यता:</span> {dentist.qualification}</p>
                <p><span className="text-muted-foreground">अनुभव:</span> {dentist.experience} वर्ष</p>
                <p><span className="text-muted-foreground">फोन:</span> <a href={`tel:${dentist.phone}`} className="text-primary hover:underline">{dentist.phone}</a></p>
              </div>

              {dentist.bio && (
                <p className="text-xs text-muted-foreground italic">{dentist.bio}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {dentists.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">कोई दंत चिकित्सक नहीं</p>
          <button
            onClick={handleAdd}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90"
          >
            <Plus size={18} />
            पहला दंत चिकित्सक जोड़ें
          </button>
        </div>
      )}
    </div>
  );
}
