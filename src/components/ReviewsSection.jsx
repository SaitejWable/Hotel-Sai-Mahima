import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { GUEST_REVIEWS } from '../data/hotelData';

const LOOP_DURATION_SECONDS = 52;

export default function ReviewsSection() {
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isTouchingRef = useRef(false);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startOffset: 0,
    lockedHorizontal: false,
  });
  const resumeTimerRef = useRef(null);

  const duplicatedReviews = [...GUEST_REVIEWS, ...GUEST_REVIEWS];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      halfWidthRef.current = track.scrollWidth / 2;
    };

    measure();
    window.addEventListener('resize', measure);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const halfWidth = halfWidthRef.current;
      if (
        !reducedMotion &&
        halfWidth > 0 &&
        !isHoveredRef.current &&
        !isTouchingRef.current &&
        !dragStateRef.current.active
      ) {
        const speed = halfWidth / LOOP_DURATION_SECONDS;
        offsetRef.current = (offsetRef.current + speed * dt) % halfWidth;
        track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      window.removeEventListener('resize', measure);
      if (rafId) cancelAnimationFrame(rafId);
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const applyOffset = (nextOffset) => {
    const halfWidth = halfWidthRef.current;
    if (!halfWidth || !trackRef.current) return;
    const wrapped = ((nextOffset % halfWidth) + halfWidth) % halfWidth;
    offsetRef.current = wrapped;
    trackRef.current.style.transform = `translate3d(-${wrapped}px, 0, 0)`;
  };

  const handleTouchStart = (e) => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    isTouchingRef.current = true;
    if (e.touches.length === 1) {
      dragStateRef.current = {
        active: true,
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        startOffset: offsetRef.current,
        lockedHorizontal: false,
      };
    }
  };

  const handleTouchMove = (e) => {
    if (!dragStateRef.current.active || e.touches.length !== 1) return;
    const dx = dragStateRef.current.startX - e.touches[0].clientX;
    const dy = dragStateRef.current.startY - e.touches[0].clientY;

    if (!dragStateRef.current.lockedHorizontal && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
      dragStateRef.current.lockedHorizontal = true;
    }

    if (dragStateRef.current.lockedHorizontal) {
      applyOffset(dragStateRef.current.startOffset + dx);
    }
  };

  const handleTouchEnd = () => {
    dragStateRef.current.active = false;
    dragStateRef.current.lockedHorizontal = false;
    resumeTimerRef.current = setTimeout(() => {
      isTouchingRef.current = false;
    }, 900);
  };

  const handlePointerDown = (e) => {
    if (e.pointerType === 'touch') return;
    isTouchingRef.current = true;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startOffset: offsetRef.current,
      lockedHorizontal: true,
    };
  };

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch' || !dragStateRef.current.active) return;
    const dx = dragStateRef.current.startX - e.clientX;
    applyOffset(dragStateRef.current.startOffset + dx);
  };

  const handlePointerUp = (e) => {
    if (e.pointerType === 'touch') return;
    dragStateRef.current.active = false;
    isTouchingRef.current = false;
  };

  return (
    <section id="reviews" className="bg-[#F2ECE4] py-14 overflow-hidden scroll-mt-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="flex flex-wrap items-end justify-between gap-3"
        >
          <div>
            <p className="text-[#8C6239] text-sm sm:text-base font-semibold tracking-widest uppercase">
              GOOGLE REVIEWS
            </p>
            <h2 className="font-serif text-[#231F1D] text-2xl sm:text-3xl font-semibold mt-1">
              Loved by Our Guests
            </h2>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-[#FAF8F5] border border-[#E2D8CC] rounded-full px-3.5 py-1.5 shadow-2xs">
            <span className="font-semibold text-sm text-[#231F1D]">5.0</span>
            <span className="flex items-center gap-0.5 text-[#C5A267]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#C5A267] text-[#C5A267]" />
              ))}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Smooth Horizontal Marquee with Pause-on-Touch/Hover + Manual Swiping */}
      <div
        className="relative w-full overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing select-none"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          dragStateRef.current.active = false;
          isTouchingRef.current = false;
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          ref={trackRef}
          className="flex w-max gap-4 px-5 will-change-transform"
        >
          {duplicatedReviews.map((review, idx) => (
            <article
              key={`${review.name}-${idx}`}
              className="w-[300px] shrink-0 bg-[#FAF8F5] border border-[#E2D8CC] rounded-2xl p-5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#C5A267]" aria-label="5 stars">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 fill-[#C5A267] text-[#C5A267]"
                      />
                    ))}
                  </div>
                  {review.tag && (
                    <span className="bg-[#F2ECE4] text-[#3B5266] text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                      {review.tag}
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#231F1D] leading-relaxed mt-3.5">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E2D8CC]/60">
                <p className="font-semibold text-[#231F1D] text-sm">{review.name}</p>
                <p className="text-xs text-[#6B625A] mt-0.5">Verified Google Review</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
