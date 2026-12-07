import { motion } from 'framer-motion';
import { Wind, Wifi, ShieldCheck, Zap } from 'lucide-react';
import { AMENITY_CARDS, ESSENTIAL_UTILITIES } from '../data/hotelData';

const UTILITY_ICONS = {
  wind: Wind,
  wifi: Wifi,
  shield: ShieldCheck,
  zap: Zap,
};

export default function AmenitiesSection() {
  return (
    <section id="amenities" className="bg-[#FAF8F5] py-14 scroll-mt-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <p className="text-[#8C6239] text-sm sm:text-base font-semibold tracking-widest uppercase">
            AMENITIES
          </p>
          <h2 className="font-serif text-[#231F1D] text-2xl sm:text-3xl font-semibold mt-1">
            Designed for Your Comfort
          </h2>
        </motion.div>

        {/* Part A: 8 Photo Cards (Full-width vertical stack on mobile, 2/4-col grid on tablet/desktop) */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AMENITY_CARDS.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                ease: 'easeOut',
                delay: Math.min(idx * 0.06, 0.3),
              }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-[#F2ECE4] border border-[#E2D8CC] rounded-2xl overflow-hidden shadow-sm flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E2D8CC]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-4 flex-1">
                <h3 className="text-sm sm:text-base font-semibold text-[#231F1D] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6B625A] mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Part B: Essential Utility Pills (Easily Expandable) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mt-8"
        >
          <p className="text-[#6B625A] text-[11px] font-medium tracking-wider uppercase mb-3">
            ESSENTIAL COMFORTS
          </p>
          <div className="flex flex-wrap gap-2.5">
            {ESSENTIAL_UTILITIES.map((utility, idx) => {
              const Icon = UTILITY_ICONS[utility.icon] || Wind;
              return (
                <motion.div
                  key={utility.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    ease: 'easeOut',
                    delay: idx * 0.08,
                  }}
                  className="bg-[#F2ECE4] border border-[#E2D8CC] rounded-full px-4 py-2.5 flex items-center gap-2 text-xs font-medium text-[#231F1D]"
                >
                  <Icon className="w-3.5 h-3.5 text-[#8C6239] shrink-0" />
                  <span>{utility.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
