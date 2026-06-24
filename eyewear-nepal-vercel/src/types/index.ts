// Dental Service instead of Product
export interface DentalService {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  tags: string[];
  available: boolean;
  featured: boolean;
  rating: number;
  reviews: number;
  duration: number; // in minutes
  createdAt: number;
}

// Keep Product interface for backward compatibility
export interface Product extends DentalService {
  inStock: boolean;
}

export interface Dentist {
  id: string;
  name: string;
  specialization: string;
  qualifications: string[];
  experience: number; // years
  bio: string;
  image: string;
  rating: number;
  reviews: number;
  availability: string[];
  order: number;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  serviceId: string;
  serviceName: string;
  dentistId: string;
  dentistName: string;
  appointmentDate: string; // YYYY-MM-DD
  appointmentTime: string; // HH:MM
  notes?: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: number;
}

export interface BeforeAfter {
  id: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  serviceCategory: string;
  patientName?: string;
  rating: number;
  order: number;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  ctaText: string;
  ctaLink: string;
  active: boolean;
  order: number;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
  category: string;
  order: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerCity: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: string;
  notes?: string;
  createdAt: number;
}

export interface CartItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
}

export interface SiteSettings {
  id?: string;
  siteName: string;
  logoUrl: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  facebook: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  whatsapp: string;
  aboutText: string;
  workingHours: string;
  emergencyPhone?: string;
  insuranceInfo?: string;
  videoConsultation?: boolean;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'Tarkeswor Dentist',
  logoUrl: '',
  tagline: 'आपको मुस्कुराहट हमारी प्राथमिकता',
  phone: '+977 9800000000',
  email: 'info@tarkeswor-dentist.com',
  address: 'Tarkeswor, Kathmandu, Nepal',
  facebook: 'https://facebook.com/tarkeswor-dentist',
  instagram: 'https://instagram.com/tarkeswor_dentist',
  tiktok: 'https://tiktok.com',
  youtube: 'https://youtube.com',
  whatsapp: '+977 9800000000',
  aboutText: 'Tarkeswor Dentist क्लिनिक आधुनिक दंत सेवा प्रदान गर्ने एक प्रीमियम डेंटल क्लिनिक हो। हामी उच्च गुणस्तरको दंत चिकित्सा सेवा र रोगी-केंद्रित देखभाल प्रदान गर्छौं।',
  workingHours: 'सोमबार - शुक्रबार: 9:00 AM - 6:00 PM, शनिबार: 10:00 AM - 4:00 PM, आइतबार: बंद',
  emergencyPhone: '+977 9800000001',
  insuranceInfo: 'सभी प्रमुख बीमा योजनाएं स्वीकार',
  videoConsultation: true,
};
