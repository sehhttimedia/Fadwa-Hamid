import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { COUNTRY_GROUPS } from '../data/countries';
import {
  DXN_PRODUCTS,
  WHATSAPP_CONSULT_URL,
  WHATSAPP_PHONE_DISPLAY,
} from '../data/dxnCatalog';

export type ConsultationPath = 'join' | 'product' | 'general';

interface ConsultationStudioProps {
  externalPath?: ConsultationPath;
  externalProduct?: string;
}

export const ConsultationStudio: React.FC<ConsultationStudioProps> = ({
  externalPath,
  externalProduct,
}) => {
  const [path, setPath] = useState<ConsultationPath>('join');

  // Common fields
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('سلطنة عُمان — مسقط');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  // Join Team fields
  const [background, setBackground] = useState('موظفة أبحث عن دخل إضافي مرن');
  const [joinGoal, setJoinGoal] = useState('بناء مشروع خاص وتحقيق استقلال مالي تدريجي');
  const [dailyHours, setDailyHours] = useState('ساعتان يومياً');
  const [triedProducts, setTriedProducts] = useState('سمعت عنها وأرغب بالتجربة والبدء');

  // Product Consultation fields
  const [healthFocus, setHealthFocus] = useState('تعزيز المناعة والنشاط اليومي');
  const [selectedProduct, setSelectedProduct] = useState('أحتاج ترشيح مدام فدوى الأنسب لحالتي');
  const [healthNotes, setHealthNotes] = useState('');
  const [purchasePref, setPurchasePref] = useState('أرغب بالاستفادة من رقم العضوية المجاني (خصم ~25%)');

  // General Inquiry fields
  const [generalTopic, setGeneralTopic] = useState('معرفة أقرب فرع DXN في سلطنة عُمان وطريقة التوصيل');

  // UI feedback states
  const [validationError, setValidationError] = useState('');
  const [copied, setCopied] = useState(false);
  const [sentConfirmation, setSentConfirmation] = useState(false);

  useEffect(() => {
    if (externalPath) {
      setPath(externalPath);
    }
  }, [externalPath]);

  useEffect(() => {
    if (externalProduct) {
      setPath('product');
      setSelectedProduct(externalProduct);
    }
  }, [externalProduct]);

  const formattedMessage = useMemo(() => {
    const cleanName = fullName.trim() || 'عميلة / شريكة محتملة';
    const cleanPhone = phone.trim() || 'سيظهر من رقم الواتساب المرسل';
    const cleanNotes = notes.trim() || 'لا توجد ملاحظات إضافية';

    if (path === 'join') {
      return [
        '*طلب انضمام لفريق النجاح — بوابة مدام فدوى حامد*',
        '━━━━━━━━━━━━━━━━━━━━━━',
        `• *الاسم:* ${cleanName}`,
        `• *المدينة / الدولة:* ${city}`,
        `• *رقم التواصل:* ${cleanPhone}`,
        '━━━━━━━━━━━━━━━━━━━━━━',
        '*ملف المرشحة وخبرة العمل:*',
        `• *الوضع الحالي:* ${background}`,
        `• *الهدف من الانضمام:* ${joinGoal}`,
        `• *الوقت المتاح يومياً للتدريب:* ${dailyHours}`,
        `• *تجربة منتجات DXN:* ${triedProducts}`,
        `• *رسالة أو استفسار خاص:* ${cleanNotes}`,
        '━━━━━━━━━━━━━━━━━━━━━━',
        'يرجى التكرم بالتواصل لبدء خطة التوجيه والانضمام.',
      ].join('\n');
    }

    if (path === 'product') {
      return [
        '*طلب استشارة منتج وعناية — بوابة مدام فدوى حامد*',
        '━━━━━━━━━━━━━━━━━━━━━━',
        `• *الاسم:* ${cleanName}`,
        `• *المدينة / الدولة:* ${city}`,
        `• *رقم التواصل:* ${cleanPhone}`,
        '━━━━━━━━━━━━━━━━━━━━━━',
        '*تفاصيل الاحتياج الصحي / الجمالي:*',
        `• *الأولوية والهدف:* ${healthFocus}`,
        `• *المنتج المطلوب:* ${selectedProduct}`,
        `• *ملاحظات صحية أو بشرة:* ${healthNotes.trim() || 'لا توجد ملاحظات خاصة'}`,
        `• *تفضيل الشراء:* ${purchasePref}`,
        `• *استفسار إضافي:* ${cleanNotes}`,
        '━━━━━━━━━━━━━━━━━━━━━━',
        'بانتظار ترشيحكم الكريم للروتين الأنسب والجرعة الصحيحة.',
      ].join('\n');
    }

    return [
      '*استفسار عام — بوابة مدام فدوى حامد*',
      '━━━━━━━━━━━━━━━━━━━━━━',
      `• *الاسم:* ${cleanName}`,
      `• *المدينة / الدولة:* ${city}`,
      `• *رقم التواصل:* ${cleanPhone}`,
      '━━━━━━━━━━━━━━━━━━━━━━',
      `• *موضوع الاستفسار:* ${generalTopic}`,
      `• *التفاصيل:* ${cleanNotes}`,
      '━━━━━━━━━━━━━━━━━━━━━━',
      'شكراً لكم، بانتظار تواصلكم الكريم.',
    ].join('\n');
  }, [
    path,
    fullName,
    city,
    phone,
    notes,
    background,
    joinGoal,
    dailyHours,
    triedProducts,
    healthFocus,
    selectedProduct,
    healthNotes,
    purchasePref,
    generalTopic,
  ]);

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setValidationError('الرجاء إدخال الاسم الكريم لتنسيق ملف الاستشارة.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setValidationError('الرجاء إدخال رقم واتساب صحيح حتى تتمكن مدام فدوى من معاودة التواصل.');
      return;
    }

    setValidationError('');
    setSentConfirmation(true);
    const whatsappHref = `${WHATSAPP_CONSULT_URL}?text=${encodeURIComponent(
      formattedMessage
    )}`;
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const paths: { id: ConsultationPath; label: string; subtitle: string }[] = [
    {
      id: 'join',
      label: 'الانضمام لفريق النجاح',
      subtitle: 'بناء مشروعكِ مع DXN',
    },
    {
      id: 'product',
      label: 'استشارة منتج مناسب',
      subtitle: 'تشخيص وروتين مخصص',
    },
    {
      id: 'general',
      label: 'استفسار عام',
      subtitle: 'الفروع، الأسعار، التوصيل',
    },
  ];

  return (
    <section id="consultation" className="bg-[#FBF9F6] py-16 lg:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#8D6422]">
            استوديو الاستشارات والانضمام الذكي
          </p>
          <h2 className="font-display-ar mt-2 text-3xl font-bold text-[#230926] sm:text-4xl">
            اختاري مساركِ، وأجيبي على الأسئلة ليصل ملفكِ مرتباً مباشرة لواتساب مدام فدوى
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A425D] sm:text-base">
            صُممت هذه الاستمارة بعناية لتوفير وقتكِ؛ كل إجابة تُنسّق تلقائياً في رسالة
            احترافية واضحة تُمكّن مدام فدوى من تقديم التوجيه الدقيق فور استلامها.
          </p>
        </div>

        {/* 3 Path Segmented Selector */}
        <div
          role="tablist"
          aria-label="نوع الاستشارة"
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {paths.map((item) => {
            const active = path === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setPath(item.id);
                  setSentConfirmation(false);
                }}
                className={`flex flex-col items-start rounded-2xl border p-5 text-right transition-all duration-200 ${
                  active
                    ? 'border-[#C89B4B] bg-[#3B0E3F] text-[#FAF5EC] shadow-md'
                    : 'border-[#4A154B]/12 bg-white text-[#230926] hover:border-[#C89B4B]/60 hover:bg-[#FAF3E3]/40'
                }`}
              >
                <span className="text-base font-bold">{item.label}</span>
                <span
                  className={`mt-1 text-xs ${
                    active ? 'text-[#E5CD9B]' : 'text-[#6E5671]'
                  }`}
                >
                  {item.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Form + Live WhatsApp Preview Split */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Form */}
          <form
            onSubmit={handleSendWhatsApp}
            className="space-y-6 rounded-2xl border border-[#4A154B]/12 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            {/* Common Identity Fields */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                  الاسم الكامل *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثال: نورة الحبسية"
                  className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-sm text-[#230926] focus:border-[#C89B4B] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                  رقم الواتساب للتواصل *
                </label>
                <input
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+968 9XXX XXXX"
                  className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-right text-sm text-[#230926] tabular-nums focus:border-[#C89B4B] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                الدولة / المدينة
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-sm text-[#230926] focus:border-[#C89B4B] focus:bg-white focus:outline-none"
              >
                {COUNTRY_GROUPS.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.options.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* Path 1: Join Team Questions */}
            {path === 'join' && (
              <div className="space-y-4 border-t border-[#4A154B]/10 pt-5">
                <p className="text-xs font-semibold text-[#8D6422]">
                  أسئلة التأهيل وبناء خطة الانضمام المناسبة لكِ
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                      الوضع المهني أو الخبرة الحالية
                    </label>
                    <select
                      value={background}
                      onChange={(e) => setBackground(e.target.value)}
                      className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-sm text-[#230926] focus:border-[#C89B4B] focus:outline-none"
                    >
                      <option value="موظفة أبحث عن دخل إضافي مرن">موظفة أبحث عن دخل إضافي مرن</option>
                      <option value="ربة منزل أطمح لمشروع حر من البيت">ربة منزل أطمح لمشروع حر من البيت</option>
                      <option value="طالبة جامعية أو خريجة باحثة عن فرصة">طالبة جامعية أو خريجة باحثة عن فرصة</option>
                      <option value="صاحبة مشروع أو لدي خبرة بالتسويق">صاحبة مشروع أو لدي خبرة بالتسويق</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                      الوقت المتاح يومياً للتدريب والتطبيق
                    </label>
                    <select
                      value={dailyHours}
                      onChange={(e) => setDailyHours(e.target.value)}
                      className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-sm text-[#230926] focus:border-[#C89B4B] focus:outline-none"
                    >
                      <option value="ساعة واحدة يومياً">ساعة واحدة يومياً</option>
                      <option value="ساعتان يومياً">ساعتان يومياً</option>
                      <option value="3 ساعات فأكثر يومياً">3 ساعات فأكثر يومياً</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                      هدفكِ الرئيسي من الانضمام
                    </label>
                    <select
                      value={joinGoal}
                      onChange={(e) => setJoinGoal(e.target.value)}
                      className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-sm text-[#230926] focus:border-[#C89B4B] focus:outline-none"
                    >
                      <option value="بناء مشروع خاص وتحقيق استقلال مالي تدريجي">
                        بناء مشروع خاص واستقلال مالي
                      </option>
                      <option value="تحقيق دخل إضافي مستدام بجانب عملي أو دراستي">
                        دخل إضافي مستدام من المنزل
                      </option>
                      <option value="الحصول على المنتجات الصحية لي ولأسرتي بخصم الأعضاء">
                        شراء المنتجات لي ولأسرتي بخصم الأعضاء
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                      هل جربتِ منتجات DXN سابقاً؟
                    </label>
                    <select
                      value={triedProducts}
                      onChange={(e) => setTriedProducts(e.target.value)}
                      className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-sm text-[#230926] focus:border-[#C89B4B] focus:outline-none"
                    >
                      <option value="سمعت عنها وأرغب بالتجربة والبدء">سمعت عنها وأرغب بالتجربة والبدء</option>
                      <option value="نعم، أستخدمها وأثق بجودتها">نعم، أستخدمها وأثق بجودتها</option>
                      <option value="لا، أبدأ من الصفر وأحتاج شرحاً كاملاً">لا، أبدأ من الصفر وأحتاج شرحاً كاملاً</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Path 2: Product Consultation Questions */}
            {path === 'product' && (
              <div className="space-y-4 border-t border-[#4A154B]/10 pt-5">
                <p className="text-xs font-semibold text-[#8D6422]">
                  أسئلة التشخيص لاختيار المنتج والروتين الأنسب لكِ
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                      الهدف الصحي أو الجمالي الأساسي
                    </label>
                    <select
                      value={healthFocus}
                      onChange={(e) => setHealthFocus(e.target.value)}
                      className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-sm text-[#230926] focus:border-[#C89B4B] focus:outline-none"
                    >
                      <option value="تعزيز المناعة والنشاط اليومي">تعزيز المناعة والنشاط اليومي</option>
                      <option value="نضارة البشرة والعناية المضادة للإجهاد">نضارة البشرة والعناية بالوجه</option>
                      <option value="صحة الجهاز الهضمي والقولون والرشاقة">صحة الجهاز الهضمي والرشاقة</option>
                      <option value="استبدال القهوة والمشروبات اليومية ببدائل صحية">القهوة والمشروبات الصحية</option>
                      <option value="العناية اليومية للأسرة والأطفال">العناية اليومية للأسرة والأطفال</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                      المنتج المراد الاستفسار عنه
                    </label>
                    <select
                      value={selectedProduct}
                      onChange={(e) => setSelectedProduct(e.target.value)}
                      className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-sm text-[#230926] focus:border-[#C89B4B] focus:outline-none"
                    >
                      <option value="أحتاج ترشيح مدام فدوى الأنسب لحالتي">
                        أحتاج ترشيح مدام فدوى الأنسب لحالتي
                      </option>
                      {DXN_PRODUCTS.map((p) => (
                        <option key={p.id} value={p.nameAr}>
                          {p.nameAr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                    تفضيل الشراء والاستلام
                  </label>
                  <select
                    value={purchasePref}
                    onChange={(e) => setPurchasePref(e.target.value)}
                    className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-sm text-[#230926] focus:border-[#C89B4B] focus:outline-none"
                  >
                    <option value="أرغب بالاستفادة من رقم العضوية المجاني (خصم ~25%)">
                      الاستفادة من رقم العضوية المجاني (خصم ~25% في فروع عُمان)
                    </option>
                    <option value="أرغب بالطلب والتوصيل المباشر بسعر التجزئة">
                      الطلب والتوصيل المباشر إلى منزلي
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                    نوع البشرة أو أي حالات خاصة ينبغي مراعاتها (اختياري)
                  </label>
                  <input
                    type="text"
                    value={healthNotes}
                    onChange={(e) => setHealthNotes(e.target.value)}
                    placeholder="مثال: بشرة حساسة، حامل، مرضع، أو عمر الطفل..."
                    className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-sm text-[#230926] focus:border-[#C89B4B] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Path 3: General Inquiry */}
            {path === 'general' && (
              <div className="space-y-4 border-t border-[#4A154B]/10 pt-5">
                <p className="text-xs font-semibold text-[#8D6422]">
                  تفاصيل الاستفسار العام
                </p>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                    موضوع الاستفسار
                  </label>
                  <select
                    value={generalTopic}
                    onChange={(e) => setGeneralTopic(e.target.value)}
                    className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-sm text-[#230926] focus:border-[#C89B4B] focus:outline-none"
                  >
                    <option value="معرفة أقرب فرع DXN في سلطنة عُمان وطريقة التوصيل">
                      مواقع فروع DXN في سلطنة عُمان وطريقة التوصيل
                    </option>
                    <option value="استفسار عن قائمة الأسعار ونظام النقاط والخصومات">
                      قائمة الأسعار ونظام الخصومات (~25%)
                    </option>
                    <option value="تنسيق باقة هدايا طبيعية فاخرة">
                      تنسيق باقة هدايا طبيعية فاخرة
                    </option>
                    <option value="دعوة لورشة تدريبية أو تعاون إعلامي">
                      دعوة لورشة تدريبية أو تعاون
                    </option>
                  </select>
                </div>
              </div>
            )}

            {/* Free Notes / Message */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#3B0E3F]">
                رسالة أو تفاصيل إضافية لمدام فدوى (اختياري)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="اكتبي أي سؤال يدور في ذهنكِ أو الوقت المفضل للرد عليكِ..."
                className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] px-4 py-3 text-sm text-[#230926] focus:border-[#C89B4B] focus:bg-white focus:outline-none"
              />
            </div>

            {validationError && (
              <p role="alert" className="rounded-xl bg-[#FDF2F4] px-4 py-3 text-xs font-semibold text-[#9E2A4B]">
                {validationError}
              </p>
            )}

            {sentConfirmation && (
              <div className="rounded-xl border border-[#2F6F54]/30 bg-[#F2F9F6] px-4 py-3 text-xs leading-relaxed text-[#1F5E4B]">
                تم تجهيز ملف استشارتكِ وفتح نافذة الواتساب الرسمية لمدام فدوى حامد ({WHATSAPP_PHONE_DISPLAY}). اضغطي «إرسال» داخل واتساب لإتمام المحادثة.
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#4A154B] px-6 py-3.5 text-sm font-semibold text-[#FAF5EC] whitespace-nowrap transition-all hover:bg-[#3B0E3F] hover:shadow-md"
              >
                <Send className="h-4 w-4 text-[#E5CD9B]" />
                <span>إرسال الاستشارة عبر واتساب فدوى</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#4A154B]/20 bg-white px-5 py-3.5 text-xs font-semibold text-[#3B0E3F] whitespace-nowrap transition-colors hover:border-[#C89B4B] hover:bg-[#FAF3E3]/50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#2F6F54]" />
                    <span>تم النسخ</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#8D6422]" />
                    <span>نسخ النص</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Live Executive WhatsApp Message Preview */}
          <aside className="flex flex-col justify-between rounded-2xl border border-[#C89B4B]/40 bg-[#3B0E3F] p-6 text-[#FAF5EC] shadow-lg sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[#E5CD9B]/20 pb-4 text-xs">
                <span className="font-semibold text-[#E5CD9B]">
                  معاينة بطاقة الاستشارة المباشرة
                </span>
                <span dir="ltr" className="tabular-nums text-[#FAF5EC]/80">
                  {WHATSAPP_PHONE_DISPLAY}
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#FAF5EC]/80">
                هكذا ستصل بياناتكِ منسقةً ومرتبةً على واتساب مدام فدوى حامد لتتمكن من
                مراجعتها والرد عليكِ بخطة مخصصة دون إطالة:
              </p>

              <div className="mt-4 rounded-xl border border-[#E5CD9B]/20 bg-[#230926]/70 p-4 font-sans text-xs leading-[1.9] whitespace-pre-wrap text-[#FAF5EC]">
                {formattedMessage}
              </div>
            </div>

            <div className="mt-6 border-t border-[#E5CD9B]/20 pt-5 text-xs leading-relaxed text-[#E5CD9B]/90">
              خصوصيتكِ محفوظة بالكامل؛ لا يتم حفظ أو مشاركة بياناتكِ مع أي طرف ثالث،
              وتُستخدم حصرياً لإنشاء رسالتكِ المباشرة عبر واتساب.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
