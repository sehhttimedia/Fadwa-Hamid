import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  Leaf,
  MapPin,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface ExpertiseSectionProps {
  onJoinTeamClick: () => void;
  onProductConsultClick: () => void;
  onOpenFinderClick: () => void;
}

const OMAN_BRANCHES = [
  {
    city: 'مسقط — المعبيلة',
    address: 'شارع السلام، بجوار نستو المعبيلة (الطابق الأول فوق الخميس للأحذية)',
    services: 'استلام فوري · تسجيل عضوية مجانية · خصم ~25%',
  },
  {
    city: 'مسقط — الخوض',
    address: 'سوق الخوض المركزي (خلف صيدلية بلقيس ومقابل مدرسة عائشة الراسبية)',
    services: 'تشكيلة المكملات والمشروبات والعناية بالبشرة الكاملة',
  },
  {
    city: 'مسقط — روي',
    address: 'الأوكي سنتر (O.K. Center)، الطابق السادس، مكتب رقم 601',
    services: 'المكتب الإداري والاستشارات واستخراج أرقام العضوية',
  },
  {
    city: 'صلالة · صحار · نزوى',
    address: 'صلالة (مركز عامر المعشني) · فروع ومراكز خدمة معتمدة في صحار، نزوى، عبري وإبراء',
    services: 'خدمة التوصيل المباشر لكافة ولايات سلطنة عُمان',
  },
];

export const ExpertiseSection: React.FC<ExpertiseSectionProps> = ({
  onJoinTeamClick,
  onProductConsultClick,
  onOpenFinderClick,
}) => {
  const [selectedBranchIdx, setSelectedBranchIdx] = useState(0);

  const marqueeItems = [
    'فطر الجانوديرما العضوي',
    'طحالب السبيرولينا النقية',
    'مجموعة جيمبيوري الفاخرة للبشرة',
    'القيادة والتمكين النسائي في DXN',
    'فروع سلطنة عُمان المعتمدة',
    'خصم الأعضاء الدائم (~25%)',
  ];

  const whyJoinCards = [
    {
      icon: Leaf,
      title: 'منتجات طبيعية ذات جودة فائقة',
      desc: 'مكملات غذائية عضوية، مشروبات صحية قلوية، ومستحضرات عناية بالبشرة خالية من الكيماويات القاسية والبارابين.',
      sub: 'نقاء طبيعي معتمد عالمياً',
    },
    {
      icon: TrendingUp,
      title: 'نظام ربح عالمي متكامل',
      desc: 'خطة تسويق عادلة تتيح لكِ تحويل استهلاككِ اليومي وتجربتكِ الصادقة إلى مشروع حر مستدام بدون رأس مال ضخم.',
      sub: 'نمو مالي مرن وقابل للتوسع',
    },
    {
      icon: BookOpenCheck,
      title: 'تدريب ودعم مستمر 1:1',
      desc: 'تأهيل عملي متدرج من الصفر مع مدام فدوى، محتوى تسويقي احترافي جاهز، ومتابعة مستمرة لبناء فريقكِ الخاص.',
      sub: 'مرافقة شخصية خطوةً بخطوة',
    },
  ];

  const methodology = [
    {
      index: '01.',
      title: 'التشخيص والاستماع الدقيق',
      desc: 'نبدأ بفهم نمط حياتكِ أو هدفكِ المالي قبل ترشيح أي منتج أو مسار عمل، لأن كل حالة لها احتياجها الخاص.',
    },
    {
      index: '02.',
      title: 'تصميم الروتين أو خطة العمل',
      desc: 'تحصلين على جدول استخدام عملي واضح بالكميات والمواعيد، أو خطة تدريب أسبوعية لبناء فريقكِ الأول بثقة.',
    },
    {
      index: '03.',
      title: 'المتابعة الحثيثة وصناعة الأثر',
      desc: 'تواصل مستمر عبر الواتساب لتقييم النتائج، تذليل العقبات، وتحويل تجربتكِ الشخصية إلى قصة نجاح ملهمة.',
    },
  ];

  return (
    <section id="why-join" className="border-b border-[#4A154B]/10 bg-[#FBF9F6]">
      {/* Section 1: "لماذا تنضمين لفريق فدوى حامد؟" (Matching Mockup Showcase) */}
      <div className="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8 lg:pt-28 lg:pb-20">
        <div className="text-center">
          <p className="text-xs font-bold text-[#8D6422]">
            منظومة العافية وريادة الأعمال
          </p>
          <h2 className="font-display-ar mt-2 text-3xl font-extrabold text-[#3D0E40] sm:text-4xl">
            لماذا تنضمين لفريق فدوى حامد؟
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#5A425D] sm:text-base">
            ثلاث ركائز عملية تمنحكِ الأمان الصحي والوضوح المهني منذ يومكِ الأول معنا.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {whyJoinCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                data-cursor="interactive"
                className="group flex flex-col items-center rounded-2xl border border-[#C89B4B]/35 bg-white p-8 text-center shadow-[0_8px_28px_rgba(61,14,64,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#C89B4B] hover:shadow-[0_14px_34px_rgba(61,14,64,0.08)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FAF3E3] text-[#A6792B] transition-colors group-hover:bg-[#3D0E40] group-hover:text-[#E5CD9B]">
                  <Icon className="h-7 w-7 stroke-[1.6]" />
                </div>
                <h3 className="font-display-ar mt-5 text-xl font-bold text-[#3D0E40]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.85] text-[#543A57]">
                  {card.desc}
                </p>
                <p className="mt-4 border-t border-[#C89B4B]/20 pt-3 text-xs font-semibold text-[#8D6422]">
                  {card.sub}
                </p>
              </article>
            );
          })}
        </div>

        {/* 2026 Smart Interactive Finder Callout Strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#C89B4B]/40 bg-gradient-to-l from-[#3D0E40] via-[#4A154B] to-[#2B0A2E] p-7 text-[#FAF5EC] shadow-lg sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E5CD9B]">
              <Sparkles className="h-4 w-4" />
              <span>أداة التوجيه الذكية 2026</span>
            </div>
            <h3 className="font-display-ar mt-1.5 text-2xl font-bold text-white">
              غير متأكدة من أين تبدئين؟ اكتشفي روتينكِ أو مساركِ في 30 ثانية
            </h3>
            <p className="mt-1.5 text-sm text-[#FAF5EC]/80">
              أجيبي على 3 أسئلة سريعة لنقترح عليكِ باقة المنتجات الأنسب أو خطة البداية المثالية مع مدام فدوى.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenFinderClick}
            className="btn-gold-gradient inline-flex shrink-0 items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold whitespace-nowrap transition-transform hover:-translate-y-0.5"
          >
            <span>ابدئي التشخيص الذكي</span>
            <ArrowLeft className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Architectural Marquee Divider */}
      <div className="overflow-hidden border-y border-[#C89B4B]/25 bg-[#3B0E3F] py-3 text-xs font-medium text-[#E5CD9B]">
        <div className="animate-marquee-rtl flex items-center gap-8 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
            <React.Fragment key={idx}>
              <span>{item}</span>
              <span aria-hidden="true" className="text-[#C89B4B]">
                ·
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Section 2: Expertise, Oman Branches Interactive Map-List & 3-Step Methodology */}
      <div
        id="expertise"
        className="bg-[#F4EFE8] py-16 lg:py-22"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left/Start Narrative + Interactive Oman Branches Finder */}
            <div className="lg:col-span-6">
              <p className="text-xs font-bold text-[#8D6422]">
                الخبرة الميدانية والتواجد في سلطنة عُمان
              </p>
              <h2 className="font-display-ar mt-2 text-3xl leading-snug font-extrabold text-[#3D0E40] sm:text-4xl">
                مرافقة حقيقية تجمع بين الخبرة الصحية والفروع الرسمية المعتمدة
              </h2>
              <p className="mt-4 text-sm leading-[1.85] text-[#4B354E] sm:text-base">
                بخبرة تمتد لأكثر من عشر سنوات في سلطنة عُمان والخليج، تساعد مدام فدوى
                حامد عملاءها وشركاءها على الاستفادة القصوى من منتجات DXN الأصلية مع
                تسهيل الحصول عليها بسعر العضوية المخفض (~25%) من الفروع الرسمية أو عبر
                التوصيل المباشر.
              </p>

              {/* Interactive Oman Branch Locator */}
              <div className="mt-7 rounded-2xl border border-[#C89B4B]/35 bg-white p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#3D0E40]">
                  <MapPin className="h-4 w-4 text-[#C89B4B]" />
                  <span>مواقع وفروع DXN الرسمية في سلطنة عُمان</span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {OMAN_BRANCHES.map((branch, idx) => (
                    <button
                      key={branch.city}
                      type="button"
                      onClick={() => setSelectedBranchIdx(idx)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        selectedBranchIdx === idx
                          ? 'bg-[#3D0E40] text-[#FAF5EC]'
                          : 'bg-[#F4EFE8] text-[#4B354E] hover:bg-[#EAE1D3]'
                      }`}
                    >
                      {branch.city}
                    </button>
                  ))}
                </div>

                <div className="mt-4 border-t border-[#4A154B]/10 pt-4">
                  <p className="text-sm font-bold text-[#3D0E40]">
                    {OMAN_BRANCHES[selectedBranchIdx].city}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#543A57]">
                    {OMAN_BRANCHES[selectedBranchIdx].address}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#8D6422]">
                    {OMAN_BRANCHES[selectedBranchIdx].services}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#4A154B]/20 bg-white px-5 py-3 text-xs font-bold text-[#3D0E40] transition-colors hover:border-[#C89B4B] hover:bg-[#FAF3E3]/60"
                >
                  <span>تصفحي تشكيلة المنتجات الكاملة</span>
                  <ArrowLeft className="h-3.5 w-3.5 text-[#8D6422]" />
                </a>
              </div>
            </div>

            {/* Right/End Two Strategic Paths + 3-Step Methodology */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col justify-between rounded-2xl border border-[#4A154B]/10 bg-white p-6">
                  <div>
                    <span className="text-xs font-semibold text-[#8D6422]">
                      المسار الأول · العافية والجمال
                    </span>
                    <h3 className="font-display-ar mt-2 text-xl font-bold text-[#3D0E40]">
                      استشارات المكملات والبشرة
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5A425D]">
                      ترشيح روتين متكامل من الريشي والسبيرولينا ومجموعة جيمبيوري حسب
                      عمركِ واحتياجكِ الصحي.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onProductConsultClick}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#4A154B] hover:text-[#8D6422]"
                  >
                    <span>اطلبي استشارة منتج</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#C89B4B]/40 bg-[#3D0E40] p-6 text-[#FAF5EC]">
                  <div>
                    <span className="text-xs font-semibold text-[#E5CD9B]">
                      المسار الثاني · الشراكة والربح
                    </span>
                    <h3 className="font-display-ar mt-2 text-xl font-bold text-white">
                      بناء مشروعكِ في DXN
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#FAF5EC]/85">
                      انضمي لفريق مدام فدوى واحصلي على خطة تدريب أسبوعية وأدوات تسويق
                      حديثة.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onJoinTeamClick}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#E5CD9B] hover:text-white"
                  >
                    <span>قدّمي طلب الانضمام</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-[#4A154B]/10 bg-white p-6">
                <p className="mb-4 text-xs font-bold text-[#8D6422]">
                  منهجية العمل في 3 خطوات واضحة
                </p>
                <div className="space-y-4">
                  {methodology.map((step) => (
                    <div
                      key={step.index}
                      className="border-b border-[#4A154B]/8 pb-3.5 last:border-b-0 last:pb-0"
                    >
                      <p className="font-display-ar text-base font-bold text-[#3D0E40] tabular-nums">
                        {step.index} {step.title}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#5A425D]">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
