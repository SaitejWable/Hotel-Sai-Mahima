import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AmenitiesSection from './components/AmenitiesSection';
import RoomsOverviewSection from './components/RoomsOverviewSection';
import RoomDetailSection from './components/RoomDetailSection';
import ReviewsSection from './components/ReviewsSection';
import LocationSection from './components/LocationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import LightboxModal from './components/LightboxModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [isIntroComplete, setIsIntroComplete] = useState(false);
  const [bookingModal, setBookingModal] = useState({
    isOpen: false,
    roomType: null,
  });
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    room: null,
    initialIndex: 0,
  });

  const handleIntroComplete = useCallback(() => {
    setIsIntroComplete(true);
  }, []);

  const handleOpenBooking = useCallback((roomType = null) => {
    setBookingModal({ isOpen: true, roomType });
  }, []);

  const handleCloseBooking = useCallback(() => {
    setBookingModal((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleOpenLightbox = useCallback((room, initialIndex = 0) => {
    setLightboxState({ isOpen: true, room, initialIndex });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#231F1D] font-sans">
      <Navbar
        isIntroComplete={isIntroComplete}
        onOpenBooking={() => handleOpenBooking(null)}
      />

      <main>
        <HeroSection
          isIntroComplete={isIntroComplete}
          onIntroComplete={handleIntroComplete}
          onOpenBooking={() => handleOpenBooking(null)}
        />

        <AmenitiesSection />

        <RoomsOverviewSection />

        <RoomDetailSection
          onOpenLightbox={handleOpenLightbox}
          onBookRoom={(roomName) => handleOpenBooking(roomName)}
        />

        <ReviewsSection />

        <LocationSection />

        <ContactSection />
      </main>

      <Footer />

      <FloatingWhatsApp isIntroComplete={isIntroComplete} />

      <BookingModal
        isOpen={bookingModal.isOpen}
        initialRoom={bookingModal.roomType}
        onClose={handleCloseBooking}
      />

      <LightboxModal
        lightboxState={lightboxState}
        onClose={handleCloseLightbox}
      />
    </div>
  );
}
