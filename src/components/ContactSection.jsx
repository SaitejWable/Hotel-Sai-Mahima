import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Copy, Check } from 'lucide-react';
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  EMAIL_ADDRESS,
  HOTEL_ADDRESS,
} from '../data/hotelData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(HOTEL_ADDRESS);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = HOTEL_ADDRESS;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="bg-[#F2ECE4] py-14 scroll-mt-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <p className="text-[#8C6239] text-sm sm:text-base font-semibold tracking-widest uppercase">
            GET IN TOUCH
          </p>
          <h2 className="font-serif text-[#231F1D] text-2xl sm:text-3xl font-semibold mt-1">
            Contact Us
          </h2>
        </motion.div>

        <div className="mt-6 space-y-3 md:grid md:grid-cols-3 md:gap-4 md:space-y-0">
          {/* 1. Call Us */}
          <motion.a
            href={PHONE_HREF}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0 }}
            whileTap={{ scale: 0.97 }}
            className="bg-[#FAF8F5] border border-[#E2D8CC] rounded-2xl p-4 flex items-center gap-4 shadow-2xs hover:border-[#C5A267] transition-colors"
          >
            <div className="w-11 h-11 rounded-full bg-[#F2ECE4] border border-[#E2D8CC] flex items-center justify-center shrink-0 text-[#8C6239]">
              <Phone className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#6B625A] uppercase tracking-wider">
                Call Us
              </p>
              <p className="text-sm sm:text-base font-semibold text-[#231F1D] mt-0.5">
                {PHONE_DISPLAY}
              </p>
            </div>
          </motion.a>

          {/* 2. Email Us */}
          <motion.a
            href={`mailto:${EMAIL_ADDRESS}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.08 }}
            whileTap={{ scale: 0.97 }}
            className="bg-[#FAF8F5] border border-[#E2D8CC] rounded-2xl p-4 flex items-center gap-4 shadow-2xs hover:border-[#C5A267] transition-colors"
          >
            <div className="w-11 h-11 rounded-full bg-[#F2ECE4] border border-[#E2D8CC] flex items-center justify-center shrink-0 text-[#8C6239]">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#6B625A] uppercase tracking-wider">
                Email Us
              </p>
              <p className="text-sm sm:text-base font-semibold text-[#231F1D] mt-0.5 truncate">
                {EMAIL_ADDRESS}
              </p>
            </div>
          </motion.a>

          {/* 3. Visit Us + Compact Copy Button */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: 'easeOut', delay: 0.16 }}
            className="bg-[#FAF8F5] border border-[#E2D8CC] rounded-2xl p-4 flex items-center gap-3.5 shadow-2xs"
          >
            <div className="w-11 h-11 rounded-full bg-[#F2ECE4] border border-[#E2D8CC] flex items-center justify-center shrink-0 text-[#8C6239]">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-[#6B625A] uppercase tracking-wider">
                Visit Us
              </p>
              <p className="text-xs sm:text-sm font-medium text-[#231F1D] mt-0.5 leading-relaxed">
                {HOTEL_ADDRESS}
              </p>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyAddress}
              aria-label="Copy hotel address"
              className="shrink-0 bg-[#F2ECE4] border border-[#E2D8CC] text-[#231F1D] text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1 hover:border-[#C5A267] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#8C6239]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#8C6239]" />
                  <span>Copy</span>
                </>
              )}
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Brief Toast Notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#231F1D] text-[#FAF8F5] text-xs font-medium px-4 py-2 rounded-full shadow-lg border border-[#C5A267]/40 flex items-center gap-1.5"
          >
            <Check className="w-3.5 h-3.5 text-[#C5A267]" />
            <span>Address copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
