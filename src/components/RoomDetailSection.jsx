import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Sun,
  BedDouble,
  Sofa,
  Building2,
  Wind,
  Tv,
  Wifi,
  Coffee,
  Refrigerator,
  Armchair,
  Sparkles,
  Bath,
  Check,
  Ruler,
} from 'lucide-react';
import { ROOMS } from '../data/hotelData';

const FEATURE_ICON_MAP = {
  'Private Balcony': Sun,
  '1 Extra-Large King Bed': BedDouble,
  '1 Sofa Bed': Sofa,
  'City View': Building2,
  AC: Wind,
  'Smart TV': Tv,
  'Free High-Speed WiFi': Wifi,
  'Electric Kettle': Coffee,
  'Mini Refrigerator': Refrigerator,
  'Seating Area': Armchair,
  'Wardrobe & Full-Size Mirror': Sparkles,
  'Private Bathroom': Bath,
};

function RoomDetailCard({ room, onOpenLightbox, onBookRoom }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPaused, setIsAutoPaused] = useState(false);
  const touchStartX = useRef(null);

  const slides = room.slides;
  const currentSlide = slides[activeIndex];

  useEffect(() => {
    if (isAutoPaused) {
      const resumeTimer = setTimeout(() => setIsAutoPaused(false), 6000);
      return () => clearTimeout(resumeTimer);
    }

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [isAutoPaused, slides.length]);

  const goPrev = (e) => {
    e?.stopPropagation();
    setIsAutoPaused(true);
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = (e) => {
    e?.stopPropagation();
    setIsAutoPaused(true);
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      touchStartX.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - endX;
    touchStartX.current = null;

    if (Math.abs(diff) > 40) {
      setIsAutoPaused(true);
      if (diff > 0) {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    }
  };

  return (
    <motion.article
      id={room.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="scroll-mt-20 bg-[#F2ECE4]/60 border border-[#E2D8CC] rounded-3xl p-4 sm:p-6 lg:p-8 overflow-hidden"
    >
      <div className="lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
        {/* Left on PC / Top on Mobile: Clean Image Slideshow */}
        <div className="lg:col-span-6">
          <div
            className="aspect-[4/3] rounded-2xl overflow-hidden relative bg-[#231F1D] cursor-pointer select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={() => onOpenLightbox(room, activeIndex)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenLightbox(room, activeIndex);
              }
            }}
            aria-label={`Open ${room.name} photo ${activeIndex + 1} in fullscreen`}
          >
            <AnimatePresence mode="sync" initial={false}>
              <motion.img
                key={currentSlide.image}
                src={currentSlide.image}
                alt={`${room.name} — ${currentSlide.feature}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#231F1D]/45 to-transparent pointer-events-none" />

            <div className="absolute top-3 right-3 bg-[#231F1D]/55 backdrop-blur-xs text-[#FAF8F5] rounded-full p-2 pointer-events-none">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={goPrev}
              aria-label="Previous photo"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FAF8F5]/85 backdrop-blur-xs text-[#231F1D] flex items-center justify-center shadow-sm cursor-pointer hover:bg-[#FAF8F5] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={goNext}
              aria-label="Next photo"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#FAF8F5]/85 backdrop-blur-xs text-[#231F1D] flex items-center justify-center shadow-sm cursor-pointer hover:bg-[#FAF8F5] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>

            <div
              className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5"
              onClick={(e) => e.stopPropagation()}
            >
              {slides.map((slide, idx) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsAutoPaused(true);
                    setActiveIndex(idx);
                  }}
                  aria-label={`Go to photo ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-5 bg-[#C5A267]'
                      : 'w-1.5 bg-[#FAF8F5]/65 hover:bg-[#FAF8F5]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right on PC / Vertical Stack on Mobile: Room Name -> Description -> Size -> Feature Bubbles -> Book CTA */}
        <div className="lg:col-span-6 mt-5 lg:mt-0 flex flex-col">
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231F1D] leading-snug">
            {room.name}
          </h3>

          <p className="text-sm sm:text-base text-[#6B625A] mt-2.5 leading-relaxed">
            {room.description}
          </p>

          <p className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8C6239]">
            <Ruler className="w-3.5 h-3.5 text-[#C5A267] shrink-0" />
            <span>{room.size}</span>
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            {room.features.map((feature) => {
              const Icon = FEATURE_ICON_MAP[feature] || Check;
              return (
                <span
                  key={feature}
                  className="bg-[#FAF8F5] border border-[#E2D8CC] text-[#231F1D] text-xs font-medium px-3 py-1.5 rounded-full inline-flex items-center gap-1.5"
                >
                  <Icon className="w-3.5 h-3.5 text-[#8C6239] shrink-0" />
                  <span>{feature}</span>
                </span>
              );
            })}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => onBookRoom(room.name)}
            className="w-full lg:w-auto lg:self-start lg:px-10 bg-[#8C6239] text-[#FAF8F5] rounded-full py-3.5 mt-6 font-medium text-sm shadow-sm hover:bg-[#7A5430] transition-colors cursor-pointer"
          >
            Book This Room
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export default function RoomDetailSection({ onOpenLightbox, onBookRoom }) {
  return (
    <section aria-label="Room Details" className="bg-[#FAF8F5] py-12">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 lg:space-y-12">
        {ROOMS.map((room) => (
          <RoomDetailCard
            key={room.id}
            room={room}
            onOpenLightbox={onOpenLightbox}
            onBookRoom={onBookRoom}
          />
        ))}
      </div>
    </section>
  );
}
