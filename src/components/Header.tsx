import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { OFFICIAL_LOGO_PATH } from '../data/dxnCatalog';

interface HeaderProps {
  onNavigateConsult: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigateConsult }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollRatio(height > 0 ? Math.min(1, Math.max(0, top / height)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#top', label: 'الرئيسية' },
    { href: '#why-join', label: 'من أنا؟' },
    { href: '#catalog', label: 'منتجات DXN' },
    { href: '#stories', label: 'قصص النجاح' },
    { href: '#consultation', label: 'تواصلي معنا' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#C89B4B]/20 bg-[#FBF9F6]/94 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Clear Stacked Bilingual Brand Lockup */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#C89B4B]"
        >
          <img
            src={OFFICIAL_LOGO_PATH}
            alt="شعار فدوى حامد — Fadwa Hamid"
            referrerPolicy="no-referrer"
            className="h-12 w-12 rounded-full border-2 border-[#C89B4B]/85 bg-white object-contain p-0.5 shadow-sm sm:h-13 sm:w-13"
          />
          <span className="flex flex-col items-start justify-center whitespace-nowrap shrink-0">
            <span className="font-display-ar text-lg leading-tight font-extrabold tracking-tight text-[#3D0E40] sm:text-xl">
              فدوى حامد
            </span>
            <span
              style={{ fontFamily: 'var(--font-serif-latin)' }}
              className="mt-0.5 text-sm leading-tight font-bold tracking-wider text-[#8D6422]"
            >
              Fadwa Hamid
            </span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                idx === 0
                  ? 'text-[#3D0E40] after:w-full'
                  : 'text-[#543A57] hover:text-[#3D0E40] after:w-0 hover:after:w-full'
              } after:absolute after:right-0 after:bottom-0 after:h-[2px] after:bg-[#4A154B] after:transition-all after:duration-200`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onNavigateConsult}
            className="btn-gold-gradient hidden rounded-xl px-5 py-2.5 text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A154B] md:inline-flex"
          >
            انضمي إلينا الآن
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#4A154B]/15 text-[#3D0E40] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* 2026 Micro Reading-Progress Hairline */}
      <div className="h-[2px] w-full bg-[#4A154B]/5" aria-hidden="true">
        <div
          className="h-full origin-right bg-gradient-to-l from-[#C89B4B] via-[#A6792B] to-[#4A154B] transition-transform duration-100"
          style={{ transform: `scaleX(${scrollRatio})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#4A154B]/10 bg-[#FBF9F6] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#3D0E40] hover:bg-[#F4EAF5]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateConsult();
              }}
              className="btn-gold-gradient mt-2 w-full rounded-xl px-4 py-3 text-sm font-bold"
            >
              انضمي إلينا الآن
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
