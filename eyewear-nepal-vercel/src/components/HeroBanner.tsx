import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import { motion } from "framer-motion";
import { useActiveBanners } from "@/hooks/useFirestore";
import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

function BannerSlide({ banner }: { banner: { title: string; subtitle: string; mediaUrl: string; mediaType: string; ctaText: string; ctaLink: string } }) {
  return (
    <div className="relative w-full h-full overflow-hidden bg-gray-900">
      {/* Media */}
      {banner.mediaType === "video" ? (
        <video
          src={banner.mediaUrl}
          autoPlay
          muted
          loop
          playsInline
          className="banner-media absolute inset-0"
          style={{ objectFit: "cover", width: "100%", height: "100%" }}
        />
      ) : (
        <img
          src={banner.mediaUrl}
          alt={banner.title}
          className="banner-media absolute inset-0"
          style={{ objectFit: "cover", width: "100%", height: "100%" }}
          loading="eager"
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-xl"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            >
              {banner.title}
            </motion.h1>
            {banner.subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7 }}
                className="text-lg md:text-xl text-gray-200 mb-8"
              >
                {banner.subtitle}
              </motion.p>
            )}
            {banner.ctaText && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.7 }}
              >
                <Link
                  href={banner.ctaLink || "/shop"}
                  className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-semibold text-sm md:text-base hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/30"
                >
                  {banner.ctaText}
                  <ChevronRight size={18} />
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

const DEMO_BANNERS = [
  {
    id: "demo1",
    title: "नेपालकै सर्वश्रेष्ठ Eyewear",
    subtitle: "उच्च गुणस्तरको चश्मा, Sunglasses र Contact Lens",
    mediaUrl: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=1600&q=80",
    mediaType: "image",
    ctaText: "अहिले किन्नुहोस्",
    ctaLink: "/shop",
    active: true,
    order: 1,
  },
  {
    id: "demo2",
    title: "ट्रेन्डी Sunglasses Collection",
    subtitle: "गर्मीमा आफ्नो आँखा सुरक्षित राख्नुहोस्",
    mediaUrl: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1600&q=80",
    mediaType: "image",
    ctaText: "सङ्ग्रह हेर्नुहोस्",
    ctaLink: "/shop",
    active: true,
    order: 2,
  },
  {
    id: "demo3",
    title: "Prescription चश्मा",
    subtitle: "डाक्टरको सल्लाह अनुसार सर्वश्रेष्ठ लेन्स",
    mediaUrl: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=1600&q=80",
    mediaType: "image",
    ctaText: "थप जान्नुहोस्",
    ctaLink: "/shop",
    active: true,
    order: 3,
  },
];

export default function HeroBanner() {
  const { banners, loading } = useActiveBanners();
  const displayBanners = banners.length > 0 ? banners : DEMO_BANNERS;

  if (loading) {
    return (
      <div className="w-full h-[60vw] md:h-[70vh] max-h-[700px] bg-gray-200 skeleton flex items-center justify-center mt-16 md:mt-20">
        <div className="text-gray-400 text-lg">लोड हुँदैछ...</div>
      </div>
    );
  }

  return (
    <div className="mt-16 md:mt-20">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="banner-swiper w-full"
        style={{ height: "min(70vh, 700px)" }}
      >
        {displayBanners.map((banner) => (
          <SwiperSlide key={banner.id} style={{ height: "min(70vh, 700px)" }}>
            <BannerSlide banner={banner} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
