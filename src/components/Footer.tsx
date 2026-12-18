import React from 'react';
import { ArrowUpLeft } from 'lucide-react';
import {
  OFFICIAL_LOGO_PATH,
  WHATSAPP_CONSULT_URL,
  WHATSAPP_PHONE_DISPLAY,
} from '../data/dxnCatalog';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#4A154B]/12 bg-[#230926] py-14 text-[#FAF5EC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Bio */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src={OFFICIAL_LOGO_PATH}
                alt="شعار مدام فدوى حامد"
                referrerPolicy="no-referrer"
                className="h-14 w-14 rounded-full border border-[#C89B4B]/75 bg-white object-cover p-0.5"
              />
              <div>
                <p className="font-display-ar text-xl font-bold text-[#FAF5EC]">
                  فدوى حامد
                  <span
                    style={{ fontFamily: 'var(--font-serif-latin)' }}
                    className="mr-2 text-base font-semibold text-[#E5CD9B]"
                  >
                    Fadwa Hamid
                  </span>
                </p>
                <p className="mt-0.5 text-xs text-[#E5CD9B]">
                  مستشارة الصحة والجمال الطبيعي · قائدة فريق DXN
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FAF5EC]/75">
              نجمع بين نقاء المنتجات العضوية من شركة DXN العالمية وبين التوجيه العملي
              الصادق لبناء أسلوب حياة صحي ومشروع ريادي مرن في سلطنة عُمان وجميع دول العالم.
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#E5CD9B]">أقسام الموقع</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF5EC]/80">
              <li>
                <a href="#why-join" className="transition-colors hover:text-[#E5CD9B]">
                  لماذا تنضمين إلينا؟
                </a>
              </li>
              <li>
                <a href="#expertise" className="transition-colors hover:text-[#E5CD9B]">
                  الخبرة وفروع سلطنة عُمان
                </a>
              </li>
              <li>
                <a href="#catalog" className="transition-colors hover:text-[#E5CD9B]">
                  متجر منتجات DXN
                </a>
              </li>
              <li>
                <a href="#stories" className="transition-colors hover:text-[#E5CD9B]">
                  قصص النجاح والتجارب
                </a>
              </li>
              <li>
                <a href="#consultation" className="transition-colors hover:text-[#E5CD9B]">
                  استمارة الاستشارة والانضمام
                </a>
              </li>
            </ul>
          </div>

          {/* Useful Direct Actions (Replaced WhatsApp Catalog Link) */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#E5CD9B]">
              تواصلي وابدئي خطوتكِ الآن
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <a
                href={WHATSAPP_CONSULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#E5CD9B]/20 bg-white/5 px-4 py-3 transition-colors hover:border-[#C89B4B] hover:bg-white/10"
              >
                <span>واتساب الاستشارات المباشر</span>
                <span dir="ltr" className="text-xs tabular-nums text-[#E5CD9B]">
                  {WHATSAPP_PHONE_DISPLAY}
                </span>
              </a>

              <a
                href="#consultation"
                className="flex items-center justify-between rounded-xl border border-[#E5CD9B]/20 bg-white/5 px-4 py-3 transition-colors hover:border-[#C89B4B] hover:bg-white/10"
              >
                <span>استخراج رقم عضوية مجاني (خصم ~25%)</span>
                <ArrowUpLeft className="h-4 w-4 text-[#E5CD9B]" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E5CD9B]/15 pt-6 text-xs text-[#FAF5EC]/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} فدوى حامد — Fadwa Hamid. جميع الحقوق محفوظة.</p>
          <p>سلطنة عُمان · دول الخليج العربي · توصيل واستشارات لجميع أنحاء العالم</p>
        </div>
      </div>
    </footer>
  );
};
