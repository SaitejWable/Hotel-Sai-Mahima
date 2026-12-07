import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { ROOMS } from '../data/hotelData';

export default function RoomsOverviewSection() {
  const handleScrollToRoom = (roomId) => {
    const el = document.getElementById(roomId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="rooms" className="bg-[#F2ECE4] py-14 scroll-mt-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <p className="text-[#8C6239] text-sm sm:text-base font-semibold tracking-widest uppercase">
            ACCOMMODATIONS
          </p>
          <h2 className="font-serif text-[#231F1D] text-2xl sm:text-3xl font-semibold mt-1">
            Our Luxury Rooms
          </h2>
        </motion.div>

        <div className="mt-6 space-y-5 md:grid md:grid-cols-3 md:gap-5 md:space-y-0">
          {ROOMS.map((room, idx) => (
            <motion.button
              key={room.id}
              type="button"
              onClick={() => handleScrollToRoom(room.id)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                ease: 'easeOut',
                delay: idx * 0.08,
              }}
              whileTap={{ scale: 0.97 }}
              className="w-full text-left bg-[#FAF8F5] border border-[#E2D8CC] rounded-2xl overflow-hidden shadow-sm active:scale-[0.99] transition cursor-pointer flex flex-col"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#E2D8CC]">
                <img
                  src={room.coverImage}
                  alt={room.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between w-full">
                <div>
                  <h3 className="text-lg font-serif font-semibold text-[#231F1D] leading-snug">
                    {room.name}
                  </h3>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {room.overviewTags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#F2ECE4] text-[#3B5266] text-xs px-2.5 py-1 rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-1 mt-4 text-[#8C6239] text-xs font-medium">
                  <span>View Details</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
