import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Calendar, Users, Send } from 'lucide-react';
import { ROOMS, WHATSAPP_NUMBER } from '../data/hotelData';

function formatLocalDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(dateStr, days) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return formatLocalDate(dt);
}

function calcNights(checkInStr, checkOutStr) {
  if (!checkInStr || !checkOutStr) return 0;
  const [y1, m1, d1] = checkInStr.split('-').map(Number);
  const [y2, m2, d2] = checkOutStr.split('-').map(Number);
  const start = new Date(y1, m1 - 1, d1);
  const end = new Date(y2, m2 - 1, d2);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export default function BookingModal({ isOpen, initialRoom, onClose }) {
  const todayStr = formatLocalDate(new Date());
  const defaultRoom = ROOMS[0].name;

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [checkIn, setCheckIn] = useState(todayStr);
  const [checkOut, setCheckOut] = useState(addDays(todayStr, 1));
  const [roomType, setRoomType] = useState(initialRoom || defaultRoom);
  const [guests, setGuests] = useState(2);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setRoomType(initialRoom || defaultRoom);
      setErrors({});
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialRoom, defaultRoom]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const nights = calcNights(checkIn, checkOut);
  const minCheckOut = addDays(checkIn || todayStr, 1);

  const handleCheckInChange = (val) => {
    setCheckIn(val);
    if (val && (!checkOut || calcNights(val, checkOut) < 1)) {
      setCheckOut(addDays(val, 1));
    }
    setErrors((prev) => ({ ...prev, checkIn: undefined, checkOut: undefined }));
  };

  const handleMobileChange = (val) => {
    // Allow digits only up to 10 characters while typing naturally
    const digitsOnly = val.replace(/\D/g, '').slice(0, 10);
    setMobile(digitsOnly);
    if (errors.mobile) {
      setErrors((prev) => ({ ...prev, mobile: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    const trimmedName = fullName.trim();
    if (!trimmedName) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!/^\d{10}$/.test(mobile)) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }

    if (!checkIn || checkIn < todayStr) {
      nextErrors.checkIn = 'Please choose a valid check-in date.';
    }

    if (!checkOut || nights < 1) {
      nextErrors.checkOut = 'Check-out must be at least 1 night after check-in.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const nightLabel = nights === 1 ? '1 Night' : `${nights} Nights`;
    const message = [
      'Hello Hotel Sai Mahima! I would like to enquire about a room booking:',
      '',
      `• Name: ${trimmedName}`,
      `• Mobile: ${mobile}`,
      `• Room Type: ${roomType}`,
      `• Check-in: ${checkIn}`,
      `• Check-out: ${checkOut} (${nightLabel})`,
      `• Guests: ${guests}`,
      '',
      'Please share availability and price details.',
    ].join('\n');

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#231F1D]/60 backdrop-blur-sm"
          />

          {/* Bottom-Anchored Sheet on Mobile, Centered Card on Tablet/Desktop */}
          <motion.div
            initial={{ y: '100%', opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="relative z-10 w-full sm:max-w-lg bg-[#FAF8F5] rounded-t-3xl sm:rounded-3xl p-6 max-h-[90vh] overflow-y-auto shadow-2xl border-t sm:border border-[#E2D8CC]"
          >
            {/* Mobile Drag Handle Visual */}
            <div className="w-10 h-1 rounded-full bg-[#E2D8CC] mx-auto mb-4 sm:hidden" />

            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[#8C6239] text-[11px] font-medium tracking-widest uppercase">
                  DIRECT RESERVATION ENQUIRY
                </p>
                <h2
                  id="booking-modal-title"
                  className="font-serif text-2xl font-semibold text-[#231F1D] mt-0.5"
                >
                  Book Your Stay
                </h2>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                aria-label="Close booking modal"
                className="p-2 -mr-2 rounded-full bg-[#F2ECE4] text-[#231F1D] hover:bg-[#E2D8CC] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {/* 1. Full Name */}
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs font-medium text-[#231F1D] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                  }}
                  className="w-full bg-[#F2ECE4] border border-[#E2D8CC] rounded-xl px-3.5 py-3 text-sm text-[#231F1D] placeholder:text-[#6B625A]/70 focus:outline-none focus:border-[#C5A267]"
                />
                {errors.fullName && (
                  <p className="text-xs text-[#9E3B33] mt-1">{errors.fullName}</p>
                )}
              </div>

              {/* 2. Mobile Number */}
              <div>
                <label
                  htmlFor="booking-mobile"
                  className="block text-xs font-medium text-[#231F1D] mb-1.5"
                >
                  Mobile Number (10 digits) *
                </label>
                <input
                  id="booking-mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  placeholder="10-digit mobile number"
                  value={mobile}
                  onChange={(e) => handleMobileChange(e.target.value)}
                  className="w-full bg-[#F2ECE4] border border-[#E2D8CC] rounded-xl px-3.5 py-3 text-sm text-[#231F1D] placeholder:text-[#6B625A]/70 focus:outline-none focus:border-[#C5A267]"
                />
                {errors.mobile && (
                  <p className="text-xs text-[#9E3B33] mt-1">{errors.mobile}</p>
                )}
              </div>

              {/* 3 & 4. Check-in & Check-out Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="booking-checkin"
                    className="flex items-center gap-1.5 text-xs font-medium text-[#231F1D] mb-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#8C6239]" />
                    <span>Check-in Date *</span>
                  </label>
                  <input
                    id="booking-checkin"
                    type="date"
                    min={todayStr}
                    required
                    value={checkIn}
                    onChange={(e) => handleCheckInChange(e.target.value)}
                    className="w-full bg-[#F2ECE4] border border-[#E2D8CC] rounded-xl px-3.5 py-3 text-sm text-[#231F1D] focus:outline-none focus:border-[#C5A267]"
                  />
                  {errors.checkIn && (
                    <p className="text-xs text-[#9E3B33] mt-1">{errors.checkIn}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label
                      htmlFor="booking-checkout"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#231F1D]"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#8C6239]" />
                      <span>Check-out Date *</span>
                    </label>
                    {nights > 0 && (
                      <span className="bg-[#C5A267]/20 text-[#8C6239] border border-[#C5A267]/40 text-[11px] font-semibold px-2 py-0.5 rounded-full">
                        {nights} {nights === 1 ? 'Night' : 'Nights'}
                      </span>
                    )}
                  </div>
                  <input
                    id="booking-checkout"
                    type="date"
                    min={minCheckOut}
                    required
                    value={checkOut}
                    onChange={(e) => {
                      setCheckOut(e.target.value);
                      if (errors.checkOut) {
                        setErrors((prev) => ({ ...prev, checkOut: undefined }));
                      }
                    }}
                    className="w-full bg-[#F2ECE4] border border-[#E2D8CC] rounded-xl px-3.5 py-3 text-sm text-[#231F1D] focus:outline-none focus:border-[#C5A267]"
                  />
                  {errors.checkOut && (
                    <p className="text-xs text-[#9E3B33] mt-1">{errors.checkOut}</p>
                  )}
                </div>
              </div>

              {/* 5. Room Type */}
              <div>
                <label
                  htmlFor="booking-room"
                  className="block text-xs font-medium text-[#231F1D] mb-1.5"
                >
                  Room Type
                </label>
                <select
                  id="booking-room"
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full bg-[#F2ECE4] border border-[#E2D8CC] rounded-xl px-3.5 py-3 text-sm text-[#231F1D] focus:outline-none focus:border-[#C5A267]"
                >
                  {ROOMS.map((room) => (
                    <option key={room.id} value={room.name}>
                      {room.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* 6. Number of Guests Stepper */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-medium text-[#231F1D] mb-1.5">
                  <Users className="w-3.5 h-3.5 text-[#8C6239]" />
                  <span>Number of Guests</span>
                </label>
                <div className="bg-[#F2ECE4] border border-[#E2D8CC] rounded-xl px-3.5 py-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#231F1D]">
                    {guests} {guests === 1 ? 'Guest' : 'Guests'}
                  </span>
                  <div className="flex items-center gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      disabled={guests <= 1}
                      aria-label="Decrease guests"
                      className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E2D8CC] flex items-center justify-center text-[#231F1D] disabled:opacity-40 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => setGuests((g) => Math.min(10, g + 1))}
                      disabled={guests >= 10}
                      aria-label="Increase guests"
                      className="w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E2D8CC] flex items-center justify-center text-[#231F1D] disabled:opacity-40 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                className="w-full bg-[#8C6239] text-[#FAF8F5] rounded-full py-3.5 font-medium text-sm mt-4 shadow-md hover:bg-[#7A5430] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Enquiry on WhatsApp</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
