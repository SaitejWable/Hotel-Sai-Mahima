import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/hotelData';

export default function Navbar({ isIntroComplete, onOpenBooking }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else if (isIntroComplete) {
      document.body.style.overflow = '';
    }
    return () => {
      if (isIntroComplete) document.body.style.overflow = '';
    };
  }, [isDrawerOpen, isIntroComplete]);

  const handleScrollTop = () => {
    setIsDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsDrawerOpen(false);
    const target = document.querySelector(href);
    if (target) {
      // Wait slightly for drawer exit animation so scroll feels silky on mobile
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -64, opacity: 0 }}
        animate={
          isIntroComplete
            ? { y: 0, opacity: 1 }
            : { y: -64, opacity: 0 }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#FAF8F5]/85 backdrop-blur-md border-b border-[#E2D8CC]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleScrollTop}
            className="font-navbrand text-[#231F1D] font-bold tracking-tight text-[22px] md:text-[26px] text-left cursor-pointer active:scale-95 transition-transform whitespace-nowrap"
            aria-label="Hotel Sai Mahima - Scroll to top"
          >
            Hotel Sai Mahima
          </button>

          {/* Desktop Navigation + Book Now */}
          <div className="flex items-center gap-3 md:gap-7">
            <nav aria-label="Primary desktop navigation" className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-[15px] md:text-base font-medium text-[#231F1D] hover:text-[#8C6239] transition-colors relative py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setIsDrawerOpen(false);
                onOpenBooking();
              }}
              className="bg-[#8C6239] text-[#FAF8F5] text-xs md:text-sm font-medium px-4 md:px-5 py-2 md:py-2.5 rounded-full shadow-xs cursor-pointer hover:bg-[#7A5430] transition-colors whitespace-nowrap"
            >
              Book Now
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsDrawerOpen((prev) => !prev)}
              aria-label={isDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isDrawerOpen}
              className="md:hidden p-2 -mr-1.5 text-[#231F1D] rounded-full hover:bg-[#F2ECE4] transition-colors cursor-pointer"
            >
              {isDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsDrawerOpen(false)}
              className="md:hidden fixed inset-0 top-16 z-40 bg-[#231F1D]/45 backdrop-blur-[2px]"
            />

            {/* Slide-Down Luxury Drawer */}
            <motion.nav
              aria-label="Main navigation"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden fixed top-16 left-0 right-0 z-50 bg-[#FAF8F5] border-b border-[#E2D8CC] shadow-lg"
            >
              <div className="max-w-5xl mx-auto px-5 py-2 divide-y divide-[#E2D8CC]">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.25 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-between py-4 text-base font-medium text-[#231F1D] hover:text-[#8C6239] transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs text-[#C5A267] font-serif">→</span>
                  </motion.a>
                ))}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
