import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';

export default function LightboxModal({ lightboxState, onClose }) {
  const { isOpen, room, initialIndex } = lightboxState;
  const [currentIndex, setCurrentIndex] = useState(initialIndex || 0);
  const [scale, setScale] = useState(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });

  const lastTapTime = useRef(0);
  const pinchStartDist = useRef(null);
  const pinchStartScale = useRef(1);
  const panStart = useRef(null);
  const swipeStartX = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex || 0);
      setScale(1);
      setTranslate({ x: 0, y: 0 });
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialIndex]);

  const resetZoom = useCallback(() => {
    setScale(1);
    setTranslate({ x: 0, y: 0 });
  }, []);

  const slides = room?.slides || [];

  const handlePrev = useCallback(() => {
    if (!slides.length) return;
    resetZoom();
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length, resetZoom]);

  const handleNext = useCallback(() => {
    if (!slides.length) return;
    resetZoom();
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length, resetZoom]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  const toggleZoom = () => {
    if (scale > 1) {
      resetZoom();
    } else {
      setScale(2.2);
      setTranslate({ x: 0, y: 0 });
    }
  };

  const getDistance = (t1, t2) =>
    Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

  const handleTouchStart = (e) => {
    if (e.touches.length === 2) {
      pinchStartDist.current = getDistance(e.touches[0], e.touches[1]);
      pinchStartScale.current = scale;
      swipeStartX.current = null;
      panStart.current = null;
    } else if (e.touches.length === 1) {
      const now = Date.now();
      if (now - lastTapTime.current < 280) {
        toggleZoom();
        lastTapTime.current = 0;
        return;
      }
      lastTapTime.current = now;

      if (scale > 1) {
        panStart.current = {
          x: e.touches[0].clientX - translate.x,
          y: e.touches[0].clientY - translate.y,
        };
      } else {
        swipeStartX.current = e.touches[0].clientX;
      }
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 2 && pinchStartDist.current !== null) {
      const dist = getDistance(e.touches[0], e.touches[1]);
      const nextScale = Math.min(
        Math.max((dist / pinchStartDist.current) * pinchStartScale.current, 1),
        3.5
      );
      setScale(nextScale);
      if (nextScale <= 1.02) {
        setTranslate({ x: 0, y: 0 });
      }
    } else if (e.touches.length === 1 && scale > 1 && panStart.current) {
      const nextX = e.touches[0].clientX - panStart.current.x;
      const nextY = e.touches[0].clientY - panStart.current.y;
      const maxOffset = (scale - 1) * 140;
      setTranslate({
        x: Math.max(-maxOffset, Math.min(maxOffset, nextX)),
        y: Math.max(-maxOffset, Math.min(maxOffset, nextY)),
      });
    }
  };

  const handleTouchEnd = (e) => {
    if (pinchStartDist.current !== null && e.touches.length < 2) {
      pinchStartDist.current = null;
      if (scale <= 1.05) resetZoom();
    }
    if (swipeStartX.current !== null && e.changedTouches.length === 1 && scale <= 1.05) {
      const diff = swipeStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 45) {
        if (diff > 0) handleNext();
        else handlePrev();
      }
    }
    swipeStartX.current = null;
    panStart.current = null;
  };

  const currentSlide = slides[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && room && currentSlide && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#231F1D]/95 flex flex-col justify-between select-none"
          role="dialog"
          aria-modal="true"
          aria-label={`${room.name} gallery`}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 py-4 z-10">
            <div className="min-w-0 pr-3">
              <p className="font-serif text-sm sm:text-base font-semibold text-[#FAF8F5] truncate">
                {room.name}
              </p>
              <p className="text-xs text-[#C5A267]">
                {currentIndex + 1} / {slides.length}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={toggleZoom}
                aria-label={scale > 1 ? 'Zoom out' : 'Zoom in'}
                className="p-2.5 rounded-full bg-[#FAF8F5]/10 text-[#FAF8F5] hover:bg-[#FAF8F5]/20 transition-colors cursor-pointer"
              >
                {scale > 1 ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                aria-label="Close gallery"
                className="p-2.5 rounded-full bg-[#FAF8F5]/10 text-[#FAF8F5] hover:bg-[#FAF8F5]/20 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* Center Image Stage with Pinch & Double-Tap Zoom */}
          <div
            className="relative flex-1 flex items-center justify-center overflow-hidden px-2 touch-none"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onDoubleClick={toggleZoom}
          >
            <img
              src={currentSlide.image}
              alt={`${room.name} — ${currentSlide.feature}`}
              style={{
                transform: `translate3d(${translate.x}px, ${translate.y}px, 0) scale(${scale})`,
                transition:
                  pinchStartDist.current || panStart.current
                    ? 'none'
                    : 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="max-h-[75vh] max-w-full object-contain rounded-xl will-change-transform"
              draggable={false}
            />

            {/* Prev / Next Controls */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#231F1D]/70 border border-[#FAF8F5]/20 text-[#FAF8F5] flex items-center justify-center cursor-pointer hover:bg-[#231F1D]"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#231F1D]/70 border border-[#FAF8F5]/20 text-[#FAF8F5] flex items-center justify-center cursor-pointer hover:bg-[#231F1D]"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Bottom Caption & Zoom Hint */}
          <div className="px-5 py-4 text-center z-10">
            <p className="text-sm font-medium text-[#FAF8F5]">{currentSlide.feature}</p>
            <p className="text-[11px] text-[#E2D8CC]/70 mt-1">
              Pinch or double-tap to zoom · Swipe to browse
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
