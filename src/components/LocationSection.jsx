import { motion } from 'framer-motion';
import { Navigation, MapPin } from 'lucide-react';
import { NEARBY_LANDMARKS } from '../data/hotelData';

const MAPS_EMBED_URL =
  'https://www.google.com/maps?q=Hotel+Sai+Mahima,+Near+2+No+Gate,+Sun+N+Sand+Road,+Shirdi,+Maharashtra+423109&output=embed';

export default function LocationSection() {
  const handleGetDirections = () => {
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    const url = isIOS
      ? 'https://maps.apple.com/?daddr=Hotel+Sai+Mahima,+Shirdi,+Maharashtra+423109'
      : 'https://www.google.com/maps/dir/?api=1&destination=Hotel+Sai+Mahima,+Shirdi,+Maharashtra+423109';
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="location" className="bg-[#FAF8F5] py-14 scroll-mt-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <p className="text-[#8C6239] text-sm sm:text-base font-semibold tracking-widest uppercase">
            LOCATION
          </p>
          <h2 className="font-serif text-[#231F1D] text-2xl sm:text-3xl font-semibold mt-1">
            Find Us in Shirdi
          </h2>
        </motion.div>

        {/* Interactive Map Container */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: 'easeOut', delay: 0.08 }}
          className="mt-6 rounded-2xl overflow-hidden border border-[#E2D8CC] h-[315px] md:h-[400px] bg-[#F2ECE4] shadow-sm"
        >
          <iframe
            title="Hotel Sai Mahima Shirdi Location Map"
            src={MAPS_EMBED_URL}
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>

        {/* Smart Get Directions Button */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={handleGetDirections}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.12 }}
          className="w-full sm:w-auto sm:px-8 bg-[#3B5266] text-[#FAF8F5] rounded-full py-3.5 mt-4 font-medium text-sm flex items-center justify-center gap-2 shadow-sm hover:bg-[#314557] transition-colors cursor-pointer"
        >
          <Navigation className="w-4 h-4" />
          <span>Get Directions</span>
        </motion.button>

        {/* Nearby Landmarks Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-6">
          {NEARBY_LANDMARKS.map((landmark, idx) => (
            <motion.div
              key={landmark.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                ease: 'easeOut',
                delay: idx * 0.07,
              }}
              className={`bg-[#F2ECE4] rounded-xl p-3 border border-[#E2D8CC] flex flex-col justify-between ${
                idx === NEARBY_LANDMARKS.length - 1 ? 'col-span-2 md:col-span-1' : ''
              }`}
            >
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#8C6239] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-semibold text-[#231F1D] leading-snug">
                  {landmark.name}
                </span>
              </div>
              <p className="text-xs text-[#6B625A] mt-1.5 pl-5.5 font-medium">
                {landmark.distance}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
