export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  tags: string[];
  inStock: boolean;
  featured: boolean;
  rating: number;
  reviews: number;
  createdAt: number;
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
  deliveryNote: string;
  returnPolicy: string;
  bankDetails: string;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'Vision Nepal',
  logoUrl: '',
  tagline: 'तपाईंको दृष्टिको लागि सर्वश्रेष्ठ',
  phone: '+977 9800000000',
  email: 'info@visionnepal.com',
  address: 'काठमाडौं, नेपाल',
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  tiktok: 'https://tiktok.com',
  youtube: 'https://youtube.com',
  whatsapp: '+977 9800000000',
  aboutText: 'हामी नेपालको सर्वश्रेष्ठ eyewear store हौं। उच्च गुणस्तरको चश्मा, sunglasses र contact lenses।',
  deliveryNote: 'काठमाडौं उपत्यकामा १-२ दिन, बाहिर ३-५ दिन',
  returnPolicy: '७ दिन भित्र return गर्न मिल्छ',
  bankDetails: 'Khalti / eSewa: 9800000000',
};
