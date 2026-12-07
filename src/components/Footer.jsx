import {
  FOOTER_LINKS,
  HOTEL_ADDRESS,
  PHONE_DISPLAY,
  PHONE_HREF,
  EMAIL_ADDRESS,
} from '../data/hotelData';

export default function Footer() {
  const handleScroll = (e, href) => {
    e.preventDefault();
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#231F1D] text-[#FAF8F5] pt-12 pb-8">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 1. Brand Block */}
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#FAF8F5]">
              Hotel Sai Mahima, Shirdi
            </h2>
            <p className="font-serif italic text-sm text-[#C5A267] mt-1.5">
              Where Modern Luxury Meets Heartfelt Hospitality.
            </p>
          </div>

          {/* 2. Quick Links */}
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#E2D8CC]/60 mb-3">
              Quick Links
            </p>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className="text-[#E2D8CC]/80 hover:text-[#C5A267] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* 3. Contact Summary */}
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#E2D8CC]/60 mb-3">
              Contact Summary
            </p>
            <div className="space-y-2 text-xs sm:text-sm text-[#E2D8CC]/80 leading-relaxed">
              <p>{HOTEL_ADDRESS}</p>
              <p>
                <a href={PHONE_HREF} className="hover:text-[#C5A267] transition-colors">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="hover:text-[#C5A267] transition-colors"
                >
                  {EMAIL_ADDRESS}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* 4. Bottom Divider & Copyright */}
        <div className="border-t border-[#E2D8CC]/20 pt-5 mt-8 text-center text-xs text-[#E2D8CC]/60">
          © 2026 Hotel Sai Mahima Shirdi. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
