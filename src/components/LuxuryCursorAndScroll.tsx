import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const LuxuryCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest(
          'a, button, input, select, textarea, [role="button"], [data-cursor="interactive"]'
        );
        setIsHovering(Boolean(interactive));
      }
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);
    const onMouseLeave = () => setIsVisible(false);

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(animateRing);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled || !isVisible) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] -mt-5 -ml-5 transition-opacity duration-200"
        style={{ opacity: isVisible ? 1 : 0 }}
      >
        <div
          className={`h-10 w-10 rounded-full border transition-transform duration-200 ease-out ${
            isHovering
              ? 'scale-140 border-[#C89B4B] bg-[#C89B4B]/12'
              : 'scale-100 border-[#4A154B]/45 bg-transparent'
          } ${isPressed ? 'scale-90' : ''}`}
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] -mt-1.5 -ml-1.5"
      >
        <div
          className={`h-3 w-3 rounded-full transition-transform duration-150 ${
            isHovering
              ? 'scale-75 bg-[#C89B4B]'
              : 'scale-100 bg-[#4A154B]'
          } ${isPressed ? 'scale-125' : ''}`}
        />
      </div>
    </>
  );
};

export const ScrollProgressButton: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
      setShow(scrollTop > 320);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="العودة إلى أعلى الصفحة"
      className={`fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#3B0E3F] text-[#FAF3E3] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4A154B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B4B] ${
        show
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg
        className="absolute inset-0 h-12 w-12 -rotate-90"
        viewBox="0 0 48 48"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="rgba(229, 205, 155, 0.22)"
          strokeWidth="2.5"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#C89B4B"
          strokeWidth="2.5"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
        />
      </svg>
      <ArrowUp className="relative z-10 h-4 w-4 text-[#E5CD9B]" />
    </button>
  );
};

export const MouseScrollCue: React.FC<{ targetId: string }> = ({ targetId }) => {
  return (
    <a
      href={`#${targetId}`}
      aria-label="التمرير للأسفل لاكتشاف الخبرة"
      className="group inline-flex items-center gap-3 text-xs font-medium text-[#5A3F5C] transition-colors hover:text-[#4A154B]"
    >
      <span className="relative flex h-9 w-5.5 items-start justify-center rounded-full border border-[#4A154B]/35 p-1 transition-colors group-hover:border-[#C89B4B]">
        <span className="animate-wheel-scroll h-2 w-1 rounded-full bg-[#C89B4B]" />
      </span>
      <span className="whitespace-nowrap">مرّري الفأرة لاكتشاف التفاصيل</span>
    </a>
  );
};
