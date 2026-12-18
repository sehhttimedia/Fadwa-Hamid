import React, { useEffect, useRef, useState } from 'react';
import { Award, Handshake, Play, Search, TrendingUp, Users } from 'lucide-react';
import {
  DXN_PRODUCTS,
  DXNProduct,
  OFFICIAL_LOGO_PATH,
} from '../data/dxnCatalog';
import { StudioProductFrame } from './StudioProductFrame';
import { MouseScrollCue } from './LuxuryCursorAndScroll';

interface HeroSectionProps {
  onConsultClick: () => void;
  onWatchStoryClick: () => void;
  onOpenCommandPalette: () => void;
  onQuickSelectProduct: (product: DXNProduct) => void;
}

const useCountUp = (target: number, duration = 1200) => {
  const [value, setValue] = useState(target);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || started) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setValue(target);
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          const startTime = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(target * eased));
            if (progress < 1) {
              window.requestAnimationFrame(tick);
            }
          };
          window.requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration, started]);

  return { value, ref };
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onConsultClick,
  onWatchStoryClick,
  onOpenCommandPalette,
  onQuickSelectProduct,
}) => {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [logoError, setLogoError] = useState(false);

  const consumers = useCountUp(50000);
  const years = useCountUp(10);
  const partners = useCountUp(15000);

  const lingzhiCoffee =
    DXN_PRODUCTS.find((p) => p.id === 'lingzhi-black-coffee') ?? DXN_PRODUCTS[6];
  const mycoveggie =
    DXN_PRODUCTS.find((p) => p.id === 'mycoveggie-400g') ?? DXN_PRODUCTS[4];
  const cordyceps =
    DXN_PRODUCTS.find((p) => p.id === 'cordyceps-powder') ?? DXN_PRODUCTS[1];

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: px * 14, y: py * 14 });
  };

  const resetMove = () => setParallax({ x: 0, y: 0 });

  return (
    <section
      id="top"
      onMouseMove={handleMove}
      onMouseLeave={resetMove}
      className="relative bg-gradient-to-b from-[#FBF9F6] via-[#F9F4EC] to-[#F3EBE0] pt-10 pb-24 lg:pt-14 lg:pb-28"
    >
      {/* Warm architectural champagne ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-10 h-[440px] w-[440px] rounded-full bg-[#C89B4B]/[0.09] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-12 h-[380px] w-[380px] rounded-full bg-[#4A154B]/[0.04] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Right Column (RTL): Headline, Lead Copy & Dual Actions */}
          <div className="flex flex-col items-start lg:col-span-6">
            <div className="mb-4 flex items-center gap-3 text-xs font-bold text-[#8D6422] sm:text-sm">
              <span className="h-[1.5px] w-7 bg-[#C89B4B]" aria-hidden="true" />
              <span>سفيرة النجاح والتمكين الصحي</span>
            </div>

            <h1 className="font-display-ar text-4xl leading-[1.24] font-extrabold text-[#3D0E40] sm:text-5xl lg:text-[3.25rem]">
              ابدئي رحلتكِ نحو الحرية المالية والصحية مع فدوى حامد
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.85] text-[#4B354E] sm:text-lg">
              قائدة وموجهة معتمدة في DXN · نساعدكِ على بناء مشروعكِ الخاص من الصفر
              وتحقيق الاستقلال المالي والتمتع بمنتجات عضوية فاخرة في سلطنة عُمان والخليج.
            </p>

            {/* Primary Gold Gradient CTA + Secondary Play Story Action */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onConsultClick}
                className="btn-gold-gradient inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-sm font-extrabold whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A154B]"
              >
                سجّلي كشريكة نجاح الآن
              </button>

              <button
                type="button"
                onClick={onWatchStoryClick}
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#C89B4B]/45 bg-white/85 px-5 py-3.5 text-sm font-bold text-[#3D0E40] whitespace-nowrap shrink-0 shadow-2xs transition-all duration-200 hover:border-[#4A154B] hover:bg-white"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C89B4B]/20 text-[#8D6422]">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                <span>شاهدي قصة نجاحي</span>
              </button>
            </div>

            {/* 2026 Quick Command Search Trigger */}
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="inline-flex items-center gap-2.5 rounded-lg border border-[#4A154B]/12 bg-white/70 px-3.5 py-2 text-xs font-medium text-[#5A425D] transition-colors hover:border-[#C89B4B] hover:bg-white hover:text-[#3D0E40]"
              >
                <Search className="h-3.5 w-3.5 text-[#8D6422]" />
                <span>بحث فوري عن منتج أو استشارة</span>
                <kbd
                  dir="ltr"
                  className="rounded border border-[#4A154B]/15 bg-[#F4EFE8] px-1.5 py-0.5 font-mono text-[10px] text-[#4B354E]"
                >
                  ⌘K
                </kbd>
              </button>

              <div className="hidden sm:block">
                <MouseScrollCue targetId="why-join" />
              </div>
            </div>
          </div>

          {/* Left Column (RTL): Clear Prominent Official Logo + Surrounding DXN Showcase */}
          <div className="relative flex items-center justify-center py-6 lg:col-span-6">
            <div
              className="relative flex h-[400px] w-full max-w-[540px] items-center justify-center sm:h-[460px]"
              style={{
                transform: `translate3d(${parallax.x * 0.3}px, ${parallax.y * 0.3}px, 0)`,
                transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {/* Luminous Golden Halo Ring & Botanical Leaves SVG */}
              <svg
                viewBox="0 0 500 460"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="heroRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E6C98A" stopOpacity="0.9" />
                    <stop offset="50%" stopColor="#C89B4B" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#4A154B" stopOpacity="0.3" />
                  </linearGradient>
                  <radialGradient id="heroAura" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                    <stop offset="68%" stopColor="#FAF3E3" stopOpacity="0.7" />
                    <stop offset="100%" stopColor="#F3EBE0" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="250" cy="230" r="215" fill="url(#heroAura)" />
                <circle
                  cx="250"
                  cy="230"
                  r="186"
                  fill="none"
                  stroke="url(#heroRingGrad)"
                  strokeWidth="1.8"
                />
                <circle
                  cx="250"
                  cy="230"
                  r="204"
                  fill="none"
                  stroke="#C89B4B"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                  strokeDasharray="6 8"
                />

                {/* Golden Botanical Laurel Sprigs */}
                <g fill="#C89B4B" fillOpacity="0.32">
                  <path d="M 65 255 Q 40 215 70 185 Q 84 220 65 255 Z" />
                  <path d="M 80 290 Q 48 260 75 235 Q 92 262 80 290 Z" />
                  <path d="M 435 255 Q 460 215 430 185 Q 416 220 435 255 Z" />
                  <path d="M 420 290 Q 452 260 425 235 Q 408 262 420 290 Z" />
                </g>
              </svg>

              {/* Center Royal Plum & Gold Medallion — Prominent & Crystal Clear */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="rounded-full bg-gradient-to-tr from-[#A6792B] via-[#F2DCAB] to-[#C89B4B] p-2 shadow-[0_24px_65px_rgba(61,14,64,0.24)]">
                  <div className="overflow-hidden rounded-full bg-white p-1.5">
                    {!logoError ? (
                      <img
                        src={OFFICIAL_LOGO_PATH}
                        alt="الشعار الرسمي لمدام فدوى حامد — Fadwa Hamid"
                        referrerPolicy="no-referrer"
                        onError={() => setLogoError(true)}
                        className="h-56 w-56 rounded-full object-contain sm:h-64 sm:w-64"
                      />
                    ) : (
                      <div className="flex h-56 w-56 flex-col items-center justify-center rounded-full bg-[#3D0E40] text-[#E5CD9B] sm:h-64 sm:w-64">
                        <span
                          style={{ fontFamily: 'var(--font-serif-latin)' }}
                          className="text-5xl font-bold"
                        >
                          FH
                        </span>
                        <span className="mt-1 text-xs">Fadwa Hamid</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-3.5 rounded-xl border border-[#C89B4B]/45 bg-[#3D0E40] px-5 py-2 text-center shadow-lg">
                  <p className="text-xs font-bold text-[#E5CD9B]">
                    فدوى حامد · Fadwa Hamid
                  </p>
                </div>
              </div>

              {/* Floating Product 1 (Top Right): MycoVeggie */}
              <button
                type="button"
                onClick={() => onQuickSelectProduct(mycoveggie)}
                style={{
                  transform: `translate3d(${parallax.x * -0.4}px, ${parallax.y * -0.35}px, 0)`,
                }}
                className="animate-float-slow group absolute top-2 right-0 z-20 flex w-26 flex-col items-center rounded-2xl border border-[#C89B4B]/45 bg-white/96 p-1.5 shadow-lg backdrop-blur-xs transition-all hover:scale-105 hover:border-[#4A154B] sm:right-1 sm:w-28"
              >
                <StudioProductFrame
                  src={mycoveggie.imageUrl}
                  alt={mycoveggie.nameAr}
                  compact
                  className="h-14 w-full rounded-xl"
                />
                <span className="mt-1 text-[10px] font-bold text-[#3D0E40]">
                  ميكوفيجي العضوي
                </span>
              </button>

              {/* Floating Product 2 (Top Left): Cordyceps Powder */}
              <button
                type="button"
                onClick={() => onQuickSelectProduct(cordyceps)}
                style={{
                  transform: `translate3d(${parallax.x * 0.4}px, ${parallax.y * -0.35}px, 0)`,
                }}
                className="animate-float-delayed group absolute top-2 left-0 z-20 flex w-26 flex-col items-center rounded-2xl border border-[#C89B4B]/45 bg-white/96 p-1.5 shadow-lg backdrop-blur-xs transition-all hover:scale-105 hover:border-[#4A154B] sm:left-1 sm:w-28"
              >
                <StudioProductFrame
                  src={cordyceps.imageUrl}
                  alt={cordyceps.nameAr}
                  compact
                  className="h-14 w-full rounded-xl"
                />
                <span className="mt-1 text-[10px] font-bold text-[#3D0E40]">
                  مسحوق الكورديسبس
                </span>
              </button>

              {/* Floating Product 3 (Bottom Left): Lingzhi Coffee */}
              <button
                type="button"
                onClick={() => onQuickSelectProduct(lingzhiCoffee)}
                style={{
                  transform: `translate3d(${parallax.x * -0.3}px, ${parallax.y * 0.4}px, 0)`,
                }}
                className="animate-float-slow group absolute bottom-6 left-0 z-20 flex w-28 flex-col items-center rounded-2xl border border-[#C89B4B]/45 bg-white/96 p-1.5 shadow-lg backdrop-blur-xs transition-all hover:scale-105 hover:border-[#4A154B] sm:left-1 sm:w-32"
              >
                <StudioProductFrame
                  src={lingzhiCoffee.imageUrl}
                  alt={lingzhiCoffee.nameAr}
                  compact
                  className="h-14 w-full rounded-xl"
                />
                <span className="mt-1 text-[10px] font-bold text-[#3D0E40]">
                  قهوة لينجزي السوداء
                </span>
              </button>

              {/* Floating Product 4 (Bottom Right): Cocozhi */}
              <button
                type="button"
                onClick={() =>
                  onQuickSelectProduct(
                    DXN_PRODUCTS.find((p) => p.id === 'cocozhi') ?? mycoveggie
                  )
                }
                style={{
                  transform: `translate3d(${parallax.x * 0.3}px, ${parallax.y * 0.4}px, 0)`,
                }}
                className="animate-float-delayed group absolute right-0 bottom-6 z-20 flex w-28 flex-col items-center rounded-2xl border border-[#C89B4B]/45 bg-white/96 p-1.5 shadow-lg backdrop-blur-xs transition-all hover:scale-105 hover:border-[#4A154B] sm:right-1 sm:w-32"
              >
                <StudioProductFrame
                  src={
                    (DXN_PRODUCTS.find((p) => p.id === 'cocozhi') ?? mycoveggie)
                      .imageUrl
                  }
                  alt="مشروب كوكوزي بالشوكولاتة والريشي"
                  compact
                  className="h-14 w-full rounded-xl"
                />
                <span className="mt-1 text-[10px] font-bold text-[#3D0E40]">
                  مشروب كوكوزي
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Golden Horizontal Line Anchor + Floating 4-Column Authority Bar */}
      <div className="relative mt-10 border-b border-[#C89B4B]/45">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="relative z-20 translate-y-1/2 rounded-2xl border border-[#C89B4B]/45 bg-white/96 px-6 py-5 shadow-[0_18px_45px_rgba(61,14,64,0.09)] backdrop-blur-md">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-4">
              {/* Metric 1 */}
              <div className="flex items-center justify-center gap-3.5 lg:border-l lg:border-[#C89B4B]/25 lg:pl-4">
                <Award className="h-8 w-8 shrink-0 stroke-[1.5] text-[#C89B4B]" />
                <div>
                  <p className="font-display-ar text-lg font-extrabold text-[#3D0E40] sm:text-xl">
                    مرتبة قيادية عليا
                  </p>
                  <p className="text-xs font-medium text-[#6E5671]">في شركة DXN</p>
                </div>
              </div>

              {/* Metric 2 */}
              <div
                ref={consumers.ref}
                className="flex items-center justify-center gap-3.5 lg:border-l lg:border-[#C89B4B]/25 lg:pl-4"
              >
                <Users className="h-8 w-8 shrink-0 stroke-[1.5] text-[#C89B4B]" />
                <div>
                  <p
                    dir="ltr"
                    className="font-display-ar text-right text-xl font-extrabold text-[#3D0E40] tabular-nums sm:text-2xl"
                  >
                    +{consumers.value.toLocaleString('en-US')}
                  </p>
                  <p className="text-xs font-medium text-[#6E5671]">مستهلك سعيد</p>
                </div>
              </div>

              {/* Metric 3 */}
              <div
                ref={years.ref}
                className="flex items-center justify-center gap-3.5 lg:border-l lg:border-[#C89B4B]/25 lg:pl-4"
              >
                <TrendingUp className="h-8 w-8 shrink-0 stroke-[1.5] text-[#C89B4B]" />
                <div>
                  <p
                    dir="ltr"
                    className="font-display-ar text-right text-xl font-extrabold text-[#3D0E40] tabular-nums sm:text-2xl"
                  >
                    +{years.value}
                  </p>
                  <p className="text-xs font-medium text-[#6E5671]">سنوات خبرة ريادية</p>
                </div>
              </div>

              {/* Metric 4 */}
              <div
                ref={partners.ref}
                className="flex items-center justify-center gap-3.5"
              >
                <Handshake className="h-8 w-8 shrink-0 stroke-[1.5] text-[#C89B4B]" />
                <div>
                  <p
                    dir="ltr"
                    className="font-display-ar text-right text-xl font-extrabold text-[#3D0E40] tabular-nums sm:text-2xl"
                  >
                    +{partners.value.toLocaleString('en-US')}
                  </p>
                  <p className="text-xs font-medium text-[#6E5671]">
                    شريك نجاح حول العالم
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
