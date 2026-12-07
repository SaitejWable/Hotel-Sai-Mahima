import { motion } from 'framer-motion';
import { QUICK_WHATSAPP_URL } from '../data/hotelData';

export default function FloatingWhatsApp({ isIntroComplete }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={isIntroComplete ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.45, delay: 0.15, ease: 'easeOut' }}
      className="fixed bottom-5 right-5 z-40"
    >
      {/* Subtle Pulse Ring */}
      <motion.span
        aria-hidden="true"
        animate={{ scale: [1, 1.38], opacity: [0.5, 0] }}
        transition={{ duration: 2.3, repeat: Infinity, ease: 'easeOut' }}
        className="absolute inset-0 rounded-full bg-[#25D366] pointer-events-none"
      />

      <motion.a
        href={QUICK_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        whileTap={{ scale: 0.92 }}
        aria-label="Quick WhatsApp Enquiry"
        className="relative w-[52px] h-[52px] rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:brightness-95 transition"
      >
        <svg
          viewBox="0 0 32 32"
          className="w-6 h-6 fill-current"
          aria-hidden="true"
        >
          <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29l6.77-1.78a12.74 12.74 0 0 0 6.14 1.57h.01c7.06 0 12.79-5.73 12.79-12.8S23.08 3.2 16.01 3.2zm7.45 18.21c-.31.88-1.82 1.69-2.51 1.79-.65.1-1.48.14-2.38-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.48-6.47-5.74-.19-.25-1.55-2.06-1.55-3.93 0-1.87.98-2.79 1.33-3.17.35-.38.76-.48 1.01-.48.25 0 .51 0 .73.01.23.01.55-.09.86.66.31.76 1.08 2.63 1.17 2.82.1.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.39-.17.77.22.38.98 1.62 2.11 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.25-.38.51-.32.86-.19.35.13 2.22 1.05 2.6 1.24.38.19.63.29.73.44.1.16.1.92-.21 1.8z" />
        </svg>
      </motion.a>
    </motion.div>
  );
}
