import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Compass,
  Search,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  DXN_PRODUCTS,
  DXNProduct,
  OFFICIAL_LOGO_PATH,
  WHATSAPP_CONSULT_URL,
} from '../data/dxnCatalog';
import { StudioProductFrame } from './StudioProductFrame';

/* ============================================================================
   1. 2026 Command Palette (Ctrl+K / Cmd+K)
============================================================================ */
interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (product: DXNProduct) => void;
  onJumpSection: (id: string) => void;
  onOpenFinder: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onSelectProduct,
  onJumpSection,
  onOpenFinder,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const matchedProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DXN_PRODUCTS.slice(0, 5);
    return DXN_PRODUCTS.filter(
      (p) =>
        p.nameAr.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.shortBenefit.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!open) return null;

  const quickActions = [
    {
      label: 'فتح أداة التشخيص الذكي للروتين والمسار',
      action: () => {
        onClose();
        onOpenFinder();
      },
    },
    {
      label: 'تعبئة استمارة الانضمام لفريق مدام فدوى',
      action: () => {
        onClose();
        onJumpSection('consultation');
      },
    },
    {
      label: 'استعراض مواقع فروع DXN في سلطنة عُمان',
      action: () => {
        onClose();
        onJumpSection('expertise');
      },
    },
    {
      label: 'مشاهدة قصص نجاح الفريق والمنتجات',
      action: () => {
        onClose();
        onJumpSection('stories');
      },
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="البحث والتنقل السريع"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#230926]/65 px-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#C89B4B]/45 bg-[#FBF9F6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#4A154B]/10 bg-white px-5 py-4">
          <Search className="h-4 w-4 shrink-0 text-[#8D6422]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحثي عن منتج DXN، فائدة صحية، أو انتقلي لقسم..."
            className="w-full bg-transparent text-sm text-[#230926] placeholder-[#7C667E] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق البحث"
            className="rounded-lg border border-[#4A154B]/15 px-2.5 py-1 text-xs font-medium text-[#5A425D] hover:bg-[#F4EFE8]"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          <div>
            <p className="mb-2.5 text-xs font-bold text-[#8D6422]">إجراءات سريعة</p>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {quickActions.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="flex items-center justify-between rounded-xl border border-[#4A154B]/10 bg-white px-3.5 py-2.5 text-right text-xs font-semibold text-[#3D0E40] transition-colors hover:border-[#C89B4B] hover:bg-[#FAF3E3]/50"
                >
                  <span>{item.label}</span>
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[#C89B4B]" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2.5 text-xs font-bold text-[#8D6422]">
              منتجات DXN المطابقة
            </p>
            {matchedProducts.length === 0 ? (
              <p className="rounded-xl bg-white p-4 text-center text-xs text-[#6E5671]">
                لا توجد منتجات مطابقة لعبارة البحث الحالية.
              </p>
            ) : (
              <div className="space-y-1.5">
                {matchedProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectProduct(product);
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#4A154B]/10 bg-white px-3 py-2.5 text-right transition-colors hover:border-[#C89B4B] hover:bg-[#FAF3E3]/50"
                  >
                    <div className="flex items-center gap-3">
                      <StudioProductFrame
                        src={product.imageUrl}
                        alt={product.nameAr}
                        compact
                        className="h-11 w-12 shrink-0 rounded-lg"
                      />
                      <div>
                        <p className="text-sm font-bold text-[#230926]">
                          {product.nameAr}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6E5671]">
                          {product.categoryLabelAr} · {product.shortBenefit}
                        </p>
                      </div>
                    </div>
                    <ArrowLeft className="h-4 w-4 shrink-0 text-[#4A154B]" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. Madam Fadwa Hamid Story Modal ("شاهدي قصة نجاحي")
============================================================================ */
interface StoryModalProps {
  open: boolean;
  onClose: () => void;
  onJoinClick: () => void;
}

export const StoryModal: React.FC<StoryModalProps> = ({
  open,
  onClose,
  onJoinClick,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const chapters = [
    {
      year: 'البداية · التجربة الصادقة',
      title: 'من مستهلكة تبحث عن الجودة إلى شغف بالتغذية العضوية',
      text: 'بدأت رحلتي كأي أم وسيدة تبحث عن بدائل طبيعية آمنة لعائلتها بعيداً عن الكيماويات. عندما لمستُ الأثر الحقيقي لمنتجات الجانوديرما والسبيرولينا، أدركتُ أن القيمة الحقيقية تبدأ بالثقة الشخصية.',
    },
    {
      year: 'التحوّل · بناء الفريق الأول',
      title: 'تحويل التوصية العفوية إلى منظومة عمل نسائية في سلطنة عُمان',
      text: 'بدأت بمشاركة تجربتي بصدق ووضوح مع الدائرة القريبة، ومع خطة تدريب عملية منظمة تحولت تلك التوصيات إلى فريق قيادي متكامل في مسقط وصلالة وصحار ونزوى.',
    },
    {
      year: 'اليوم · رسالة التمكين والاستقلال',
      title: 'قيادة آلاف المستهلكين وشركاء النجاح نحو حرية الزمان والمكان',
      text: 'اليوم أضع خلاصة أكثر من عشر سنوات من الخبرة الميدانية والتسويقية بين يدي كل سيدة أو رائد أعمال يرغب ببناء دخل مستدام وحياة صحية متوازنة.',
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="fadwa-story-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#230926]/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#C89B4B]/45 bg-[#FBF9F6] p-6 shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق قصة النجاح"
          className="absolute top-5 left-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#3D0E40] shadow-xs hover:bg-[#3D0E40] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-4 border-b border-[#4A154B]/10 pb-6">
          <img
            src={OFFICIAL_LOGO_PATH}
            alt="مدام فدوى حامد"
            referrerPolicy="no-referrer"
            className="h-16 w-16 rounded-full border-2 border-[#C89B4B] object-cover"
          />
          <div>
            <p className="text-xs font-bold text-[#8D6422]">
              السيرة والرسالة القيادية
            </p>
            <h3
              id="fadwa-story-title"
              className="font-display-ar mt-1 text-2xl font-extrabold text-[#3D0E40] sm:text-3xl"
            >
              قصة نجاح مدام فدوى حامد في عالم DXN
            </h3>
          </div>
        </div>

        <div className="mt-6 space-y-5">
          {chapters.map((ch) => (
            <div
              key={ch.year}
              className="rounded-2xl border border-[#4A154B]/10 bg-white p-5"
            >
              <p className="text-xs font-bold text-[#8D6422]">{ch.year}</p>
              <h4 className="font-display-ar mt-1 text-lg font-bold text-[#3D0E40]">
                {ch.title}
              </h4>
              <p className="mt-2 text-sm leading-[1.85] text-[#4B354E]">
                {ch.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#4A154B]/10 pt-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              const el = document.getElementById('catalog');
              el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#8D6422] hover:text-[#3D0E40]"
          >
            <span>تصفحي منتجات DXN داخل المتجر</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onJoinClick();
            }}
            className="btn-gold-gradient rounded-xl px-6 py-3 text-xs font-extrabold"
          >
            ابدئي قصتكِ الخاصة الآن
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   3. 2026 Smart Wellness & Business Finder Modal
============================================================================ */
interface SmartFinderModalProps {
  open: boolean;
  onClose: () => void;
  onApplyToConsultation: (
    path: 'join' | 'product',
    recommendedProduct?: string
  ) => void;
}

type FinderGoal = 'immunity' | 'beauty' | 'digestion' | 'business';

export const SmartFinderModal: React.FC<SmartFinderModalProps> = ({
  open,
  onClose,
  onApplyToConsultation,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [goal, setGoal] = useState<FinderGoal>('immunity');
  const [pace, setPace] = useState('خطوة متدرجة ومريحة');

  useEffect(() => {
    if (!open) {
      setStep(1);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const recommendations: Record<
    FinderGoal,
    {
      title: string;
      bundle: string[];
      summary: string;
      primaryProduct: string;
      path: 'join' | 'product';
    }
  > = {
    immunity: {
      title: 'روتين التوازن والمناعة الذهبي',
      bundle: [
        'مسحوق الكورديسبس النقي (30 جم)',
        'بودرة فطر بوريا إس العضوي',
        'عصير روسيل الطبيعي (الكركديه)',
      ],
      summary:
        'مجموعة متكاملة لدعم تنقية الجسم، رفع النشاط اليومي، وتعزيز المناعة بشكل طبيعي.',
      primaryProduct: 'مسحوق الكورديسبس النقي (30 جم)',
      path: 'product',
    },
    beauty: {
      title: 'باقة الإشراقة والنضارة الملكية',
      bundle: [
        'مستحلب جانوزي المرطب للبشرة',
        'قناع شاي أولونغ الطيني للوجه (90 جم)',
        'مسحوق اللؤلؤ الطبيعي',
      ],
      summary:
        'عناية مزدوجة تمنح بشرتكِ ترطيباً عميقاً وتصفية طبيعية خالية من الكيماويات القاسية.',
      primaryProduct: 'مستحلب جانوزي المرطب للبشرة',
      path: 'product',
    },
    digestion: {
      title: 'روتين الراحة الهضمية والرشاقة',
      bundle: [
        'ميكوفيجي للألياف والرشاقة (400 جم)',
        'قهوة لينجزي السوداء (2 في 1)',
        'بودرة فطر بوريا إس العضوي',
      ],
      summary:
        'يدعم راحة القولون والهضم ويستبدل القهوة التقليدية المسببة للحموضة بقهوة قلوية متوازنة.',
      primaryProduct: 'ميكوفيجي للألياف والرشاقة (400 جم)',
      path: 'product',
    },
    business: {
      title: 'مسار الانطلاق القيادي لشريكة النجاح',
      bundle: [
        'استخراج رقم العضوية المجاني (خصم ~25%)',
        'خطة تدريب أسبوعية 1:1 مع مدام فدوى',
        'معجون أسنان جانوزي + قهوة لينجزي السوداء كبداية عملية',
      ],
      summary:
        'أفضل بداية لبناء مشروعكِ الحر من المنزل بأقل خطوات ممكنة وتأهيل عملي للوصول لأول رتبة قيادية.',
      primaryProduct: 'قهوة لينجزي السوداء (2 في 1)',
      path: 'join',
    },
  };

  const rec = recommendations[goal];

  const sendDirectToWhatsApp = () => {
    const text = [
      '*نتيجة التشخيص الذكي — موقع مدام فدوى حامد*',
      `• *المسار المقترح:* ${rec.title}`,
      `• *الأسلوب المفضل:* ${pace}`,
      `• *الترشيح:* ${rec.bundle.join(' + ')}`,
      '',
      'أرغب في التحدث مع مدام فدوى لتفعيل هذه الخطة أو البدء بها.',
    ].join('\n');
    window.open(
      `${WHATSAPP_CONSULT_URL}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="أداة التشخيص الذكي"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#230926]/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl border border-[#C89B4B]/45 bg-[#FBF9F6] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق أداة التشخيص"
          className="absolute top-5 left-5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#3D0E40] hover:bg-[#3D0E40] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2 text-xs font-bold text-[#8D6422]">
          <Compass className="h-4 w-4" />
          <span className="tabular-nums">الخطوة {step} من 3</span>
        </div>

        {step === 1 && (
          <div className="mt-4">
            <h3 className="font-display-ar text-2xl font-extrabold text-[#3D0E40]">
              ما هو هدفكِ الأهم في هذه المرحلة؟
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { id: 'immunity' as const, label: 'تعزيز المناعة والنشاط' },
                { id: 'beauty' as const, label: 'نضارة البشرة والتجميل' },
                { id: 'digestion' as const, label: 'صحة الهضم والرشاقة' },
                { id: 'business' as const, label: 'بناء مشروع ودخل إضافي' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setGoal(opt.id);
                    setStep(2);
                  }}
                  className={`rounded-xl border p-4 text-right text-sm font-bold transition-all ${
                    goal === opt.id
                      ? 'border-[#C89B4B] bg-[#3D0E40] text-[#FAF5EC]'
                      : 'border-[#4A154B]/15 bg-white text-[#3D0E40] hover:border-[#C89B4B]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="mt-4">
            <h3 className="font-display-ar text-2xl font-extrabold text-[#3D0E40]">
              كيف تفضلين أن تكون البداية؟
            </h3>
            <div className="mt-5 space-y-3">
              {[
                'بداية متدرجة وبسيطة بمنتج أو منتجين أساسيين',
                'خطة متكاملة للوصول لنتيجة سريعة وواضحة',
                'الشراء بخصم الأعضاء الدائم (~25%) مع استشارة فدوى',
              ].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setPace(opt);
                    setStep(3);
                  }}
                  className="block w-full rounded-xl border border-[#4A154B]/15 bg-white p-4 text-right text-sm font-semibold text-[#3D0E40] transition-colors hover:border-[#C89B4B] hover:bg-[#FAF3E3]/50"
                >
                  {opt}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="mt-4 text-xs font-semibold text-[#6E5671] hover:text-[#3D0E40]"
            >
              العودة للخطوة السابقة
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="mt-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#2F6F54]">
              <Sparkles className="h-4 w-4" />
              <span>التوصية المخصصة جاهزة</span>
            </div>
            <h3 className="font-display-ar mt-1 text-2xl font-extrabold text-[#3D0E40]">
              {rec.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#543A57]">
              {rec.summary}
            </p>

            <ul className="mt-4 space-y-2 rounded-xl border border-[#C89B4B]/30 bg-white p-4 text-sm font-semibold text-[#3D0E40]">
              {rec.bundle.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-[#C89B4B]">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={sendDirectToWhatsApp}
                className="btn-gold-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold whitespace-nowrap"
              >
                <Send className="h-4 w-4" />
                <span>إرسال النتيجة لواتساب فدوى</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onApplyToConsultation(rec.path, rec.primaryProduct);
                }}
                className="inline-flex flex-1 items-center justify-center rounded-xl border border-[#4A154B]/20 bg-white px-5 py-3 text-xs font-bold text-[#3D0E40] whitespace-nowrap hover:border-[#C89B4B]"
              >
                تعبئة الاستمارة الكاملة
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
