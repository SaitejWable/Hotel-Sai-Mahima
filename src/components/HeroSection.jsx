import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';
import { HERO_SLIDES } from '../data/hotelData';

const DESKTOP_SLIDE_DURATION_SECONDS = 6.5;
const MOBILE_SLIDE_DURATION_SECONDS = 13;

function TrustStatsStrip({ className = '' }) {
  return (
    <div
      className={`bg-[#FAF8F5] border border-[#E2D8CC] rounded-2xl py-2 px-3 grid grid-cols-3 divide-x divide-[#E2D8CC] text-center ${className}`}
    >
      <div className="px-1.5">
        <div className="font-serif text-base sm:text-lg font-semibold text-[#231F1D] leading-tight">
          50+
        </div>
        <div className="text-[10px] sm:text-xs text-[#6B625A] mt-0.5 leading-tight">
          Happy Guests Daily
        </div>
      </div>

      <div className="px-1.5">
        <div className="font-serif text-base sm:text-lg font-semibold text-[#231F1D] leading-tight flex items-center justify-center gap-1">
          <span>5</span>
          <Star className="w-3.5 h-3.5 fill-[#C5A267] text-[#C5A267]" />
        </div>
        <div className="text-[10px] sm:text-xs text-[#6B625A] mt-0.5 leading-tight">
          Guest Rating
        </div>
      </div>

      <div className="px-1.5">
        <div className="font-serif text-base sm:text-lg font-semibold text-[#231F1D] leading-tight">
          2 min
        </div>
        <div className="text-[10px] sm:text-xs text-[#6B625A] mt-0.5 leading-tight">
          Walk from Temple
        </div>
      </div>
    </div>
  );
}

export default function HeroSection({ isIntroComplete, onIntroComplete, onOpenBooking }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(min-width: 768px)').matches;
    }
    return false;
  });

  const [introPhase, setIntroPhase] = useState(() => {
    if (typeof window !== 'undefined') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || window.scrollY > 40) return 'complete';
    }
    return 'intro'; // 'intro' (0-1.6s) -> 'docking' (1.6-2.4s) -> 'complete' (2.4s+)
  });

  const [dockDeltaY, setDockDeltaY] = useState(180);
  const headlineRef = useRef(null);
  const centerAnchorRef = useRef(null);
  const isFirstSlideMount = useRef(true);

  const slideDurationSeconds = isDesktop
    ? DESKTOP_SLIDE_DURATION_SECONDS
    : MOBILE_SLIDE_DURATION_SECONDS;

  useEffect(() => {
    isFirstSlideMount.current = false;
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const handleChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (introPhase === 'complete' && !isIntroComplete) {
      onIntroComplete();
    }
  }, [introPhase, isIntroComplete, onIntroComplete]);

  useEffect(() => {
    if (!isIntroComplete) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isIntroComplete]);

  useEffect(() => {
    const computeDockDelta = () => {
      if (!headlineRef.current || !centerAnchorRef.current) return;
      const targetRect = headlineRef.current.getBoundingClientRect();
      const centerRect = centerAnchorRef.current.getBoundingClientRect();
      const targetCenterY = targetRect.top + targetRect.height / 2;
      const startCenterY = centerRect.top + centerRect.height / 2;
      setDockDeltaY(targetCenterY - startCenterY);
    };

    computeDockDelta();
    window.addEventListener('resize', computeDockDelta);
    return () => window.removeEventListener('resize', computeDockDelta);
  }, []);

  useEffect(() => {
    if (introPhase === 'complete') return;

    const dockTimer = setTimeout(() => {
      if (headlineRef.current && centerAnchorRef.current) {
        const targetRect = headlineRef.current.getBoundingClientRect();
        const centerRect = centerAnchorRef.current.getBoundingClientRect();
        setDockDeltaY(
          targetRect.top + targetRect.height / 2 - (centerRect.top + centerRect.height / 2)
        );
      }
      setIntroPhase('docking');
    }, 1600);

    const completeTimer = setTimeout(() => {
      setIntroPhase('complete');
      onIntroComplete();
    }, 2400);

    return () => {
      clearTimeout(dockTimer);
      clearTimeout(completeTimer);
    };
  }, [introPhase, onIntroComplete]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, slideDurationSeconds * 1000);
    return () => clearInterval(timer);
  }, [slideDurationSeconds]);

  const heroContentVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.1,
        staggerChildren: 0.1,
      },
    },
  };

  const heroItemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section id="top" className="bg-[#FAF8F5]">
      {/* Hero Image Showcase (Compact 72vh on mobile, 90vh on desktop) */}
      <div className="relative min-h-[72vh] md:min-h-[90vh] w-full overflow-hidden flex flex-col justify-end bg-[#231F1D]">
        {/* Mobile: Slow 13s Left-to-Right Pan | Desktop: Subtle 6.5s Scale */}
        <div className="absolute inset-0">
          <AnimatePresence mode="sync">
            <motion.img
              key={activeSlide}
              src={currentSlide.src}
              alt={currentSlide.alt}
              initial={
                isDesktop
                  ? {
                      opacity: isFirstSlideMount.current ? 1 : 0,
                      scale: 1.0,
                      objectPosition: '50% 50%',
                    }
                  : {
                      opacity: isFirstSlideMount.current ? 1 : 0,
                      scale: 1.0,
                      objectPosition: '0% 50%',
                    }
              }
              animate={
                isDesktop
                  ? { opacity: 1, scale: 1.03, objectPosition: '50% 50%' }
                  : { opacity: 1, scale: 1.0, objectPosition: '100% 50%' }
              }
              exit={{ opacity: 0 }}
              transition={
                isDesktop
                  ? {
                      opacity: { duration: 1.0, ease: 'easeInOut' },
                      scale: { duration: slideDurationSeconds, ease: 'linear' },
                    }
                  : {
                      opacity: { duration: 1.0, ease: 'easeInOut' },
                      objectPosition: { duration: slideDurationSeconds, ease: 'linear' },
                    }
              }
              className="absolute inset-0 w-full h-full object-cover md:object-center will-change-transform"
            />
          </AnimatePresence>

          {/* Bottom dark-to-warm gradient overlay for crisp cream/white text */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#231F1D]/85 via-[#231F1D]/35 to-transparent pointer-events-none" />
        </div>

        {/* Minimal Thin Progress-Bar Indicators (13s mobile / 6.5s desktop) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isIntroComplete ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="absolute top-20 left-0 right-0 z-20 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto flex gap-1.5">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeSlide;
              const isPast = idx < activeSlide;
              return (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`View slide ${idx + 1}`}
                  className="relative flex-1 h-[3px] rounded-full bg-[#FAF8F5]/40 overflow-hidden cursor-pointer"
                >
                  {isPast && <span className="absolute inset-0 bg-[#C5A267] rounded-full" />}
                  {isActive && (
                    <motion.span
                      key={`progress-${activeSlide}-${slideDurationSeconds}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: slideDurationSeconds, ease: 'linear' }}
                      style={{ transformOrigin: 'left' }}
                      className="absolute inset-0 bg-[#C5A267] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Premium Brand-Load Intro Typography Overlay (Urbanist + Title Case) */}
        <AnimatePresence>
          {!isIntroComplete && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
            >
              {/* Darker Soft Backdrop over Hero Slideshow */}
              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: introPhase === 'intro' ? 1 : 0 }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                className="absolute inset-0 bg-[#231F1D]/70 backdrop-blur-sm"
              />

              <div
                ref={centerAnchorRef}
                className="relative z-10 flex flex-col items-center justify-center text-center"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={
                    introPhase === 'intro'
                      ? { opacity: 1, scale: 1.04, y: 0 }
                      : {
                          opacity: 0,
                          scale: 0.78,
                          y: dockDeltaY,
                        }
                  }
                  transition={
                    introPhase === 'intro'
                      ? { duration: 1.05, ease: [0.22, 1, 0.36, 1] }
                      : { duration: 0.78, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="font-hero font-bold text-[46px] sm:text-[76px] md:text-[92px] leading-tight tracking-tight text-[#FAF8F5] will-change-transform"
                >
                  Hotel Sai Mahima
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={
                    introPhase === 'intro'
                      ? { opacity: 0.95, y: 0 }
                      : { opacity: 0, y: -10 }
                  }
                  transition={
                    introPhase === 'intro'
                      ? { duration: 0.85, delay: 0.25, ease: 'easeOut' }
                      : { duration: 0.4, ease: 'easeOut' }
                  }
                  className="font-hero font-semibold text-[23px] sm:text-[31px] tracking-[0.22em] text-[#C5A267] mt-3"
                >
                  <motion.span
                    animate={{ opacity: [0.78, 1, 0.78] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    Om Sai Ram
                  </motion.span>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Content Overlay */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-6 md:pb-7">
          {/* Commanding Hero Brand Title in Urbanist */}
          <motion.h1
            ref={headlineRef}
            initial={false}
            animate={{ opacity: isIntroComplete || introPhase === 'docking' ? 1 : 0 }}
            transition={{
              duration: 0.45,
              delay: introPhase === 'docking' ? 0.45 : 0,
              ease: 'easeOut',
            }}
            className="font-hero font-semibold tracking-tight text-4xl sm:text-5xl md:text-6xl text-[#FAF8F5] leading-[1.12]"
          >
            Hotel Sai Mahima, Shirdi
          </motion.h1>

          <motion.div
            variants={heroContentVariants}
            initial="hidden"
            animate={isIntroComplete ? 'visible' : 'hidden'}
          >
            <motion.p
              variants={heroItemVariants}
              className="font-serif italic text-[#C5A267] text-base sm:text-xl mt-2"
            >
              Where Modern Luxury Meets Heartfelt Hospitality.
            </motion.p>

            <motion.p
              variants={heroItemVariants}
              className="text-[#FAF8F5]/90 text-sm sm:text-base mt-2 leading-relaxed max-w-xl"
            >
              Experience spotless elegance, peaceful comfort, and warm personal care—just a 2-minute
              walk from Shri Saibaba Samadhi Mandir.
            </motion.p>

            <motion.div variants={heroItemVariants} className="mt-5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenBooking()}
                className="w-full sm:w-auto bg-[#8C6239] text-[#FAF8F5] rounded-full px-7 py-3.5 font-medium text-sm shadow-md hover:bg-[#7A5430] transition-colors cursor-pointer"
              >
                Book Your Room
              </motion.button>
            </motion.div>

            {/* Desktop Trust Stats Strip (Inside Hero Overlay) */}
            <motion.div variants={heroItemVariants} className="hidden md:block mt-10 max-w-lg">
              <TrustStatsStrip className="shadow-md" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Mobile Trust Stats Strip (Detached cleanly below hero image on #FAF8F5) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={isIntroComplete ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="md:hidden"
      >
        <TrustStatsStrip className="mt-4 mx-4 mb-2 shadow-sm" />
      </motion.div>
    </section>
  );
}
