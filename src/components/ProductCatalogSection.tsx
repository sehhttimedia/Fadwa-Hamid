import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Eye,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { COUNTRY_GROUPS } from '../data/countries';
import {
  CATEGORY_FILTERS,
  DXN_PRODUCTS,
  DXNProduct,
  GOAL_FILTERS,
  ProductCategory,
  WHATSAPP_CONSULT_URL,
  WellnessGoal,
} from '../data/dxnCatalog';
import { StudioProductFrame } from './StudioProductFrame';

export interface BasketItem {
  product: DXNProduct;
  quantity: number;
}

interface ProductCatalogSectionProps {
  onAskAboutProduct: (productName: string) => void;
  externalActiveProduct?: DXNProduct | null;
  onClearExternalProduct?: () => void;
}

export const ProductCatalogSection: React.FC<ProductCatalogSectionProps> = ({
  onAskAboutProduct,
  externalActiveProduct,
  onClearExternalProduct,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [selectedGoal, setSelectedGoal] = useState<WellnessGoal>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<DXNProduct | null>(null);
  const [basket, setBasket] = useState<BasketItem[]>([]);
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [customerCity, setCustomerCity] = useState('سلطنة عُمان — مسقط');
  const [customerName, setCustomerName] = useState('');

  useEffect(() => {
    if (externalActiveProduct) {
      setActiveProduct(externalActiveProduct);
      onClearExternalProduct?.();
    }
  }, [externalActiveProduct, onClearExternalProduct]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProduct(null);
        setIsBasketOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DXN_PRODUCTS.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesGoal =
        selectedGoal === 'all' || item.goals.includes(selectedGoal);
      const matchesSearch =
        !q ||
        item.nameAr.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.shortBenefit.toLowerCase().includes(q) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(q));
      return matchesCat && matchesGoal && matchesSearch;
    });
  }, [selectedCategory, selectedGoal, searchQuery]);

  const totalItemsInBasket = useMemo(
    () => basket.reduce((acc, item) => acc + item.quantity, 0),
    [basket]
  );

  const addToBasket = (product: DXNProduct) => {
    setBasket((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1300);
  };

  const updateQuantity = (productId: string, delta: number) => {
    setBasket((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromBasket = (productId: string) => {
    setBasket((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const sendBasketToWhatsApp = () => {
    if (basket.length === 0) return;
    const lines = [
      'السلام عليكم مدام فدوى حامد،',
      'أرغب في طلب / الاستفسار عن القائمة التالية من منتجات DXN:',
      '',
      ...basket.map(
        (item, idx) =>
          `${idx + 1}. ${item.product.nameAr} (${item.product.nameEn}) — الكمية: ${item.quantity}`
      ),
      '',
      customerName.trim() ? `الاسم: ${customerName.trim()}` : '',
      `المدينة / الموقع: ${customerCity}`,
      'الرجاء إفادتي بالتكلفة وتفاصيل التوصيل أو الشراء بسعر العضوية المخفض.',
    ].filter(Boolean);

    const url = `${WHATSAPP_CONSULT_URL}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedGoal('all');
    setSearchQuery('');
  };

  return (
    <section id="catalog" className="border-b border-[#4A154B]/10 bg-[#FBF9F6] py-16 lg:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Direct Catalog Link */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#4A154B]/10 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#8D6422]">
              كتالوج منتجات DXN الأصلي · 27 منتجاً متوفراً
            </p>
            <h2 className="font-display-ar mt-2 text-3xl font-extrabold text-[#3D0E40] sm:text-4xl">
              تصفحي تشكيلة DXN المتكاملة واطلبي مباشرة عبر واتساب
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A425D] sm:text-base">
              جميع المنتجات معروضة بصورها الأصلية داخل إطار استوديو موحّد؛ أضيفي ما
              تحتاجينه إلى سلة الطلب لإرسال قائمتكِ مرتبةً إلى مدام فدوى، أو استشيريها
              حول أي منتج.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsBasketOpen(true)}
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#3D0E40] px-5 py-3 text-xs font-bold text-[#FAF5EC] whitespace-nowrap shrink-0 shadow-xs transition-all hover:bg-[#4A154B]"
            >
              <ShoppingBag className="h-4 w-4 text-[#E5CD9B]" />
              <span>سلة الطلب والاستفسار</span>
              <span className="tabular-nums text-[#E5CD9B]">({totalItemsInBasket})</span>
            </button>
          </div>
        </div>

        {/* Interactive Filter Studio */}
        <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-[#C89B4B]/25 bg-white p-5 shadow-2xs sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            {/* Category Segmented Filter */}
            <div
              role="tablist"
              aria-label="تصفية حسب الفئة"
              className="flex flex-wrap items-center gap-1.5"
            >
              {CATEGORY_FILTERS.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ${
                      active
                        ? 'bg-[#3D0E40] text-[#FAF5EC] shadow-xs'
                        : 'bg-[#F4EFE8] text-[#4B354E] hover:bg-[#ECE3D6] hover:text-[#230926]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#8D6422]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحثي باسم المنتج أو الفائدة..."
                aria-label="البحث في منتجات DXN"
                className="w-full rounded-xl border border-[#4A154B]/15 bg-[#FBF9F6] py-2.5 pr-10 pl-4 text-xs text-[#230926] placeholder-[#7C667E] transition-colors focus:border-[#C89B4B] focus:bg-white focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          {/* Wellness Goal Sub-Filter + Active Count */}
          <div className="flex flex-col justify-between gap-3 border-t border-[#4A154B]/8 pt-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="ml-2 text-xs font-medium text-[#7C667E]">
                الهدف الصحي:
              </span>
              {GOAL_FILTERS.map((goal) => {
                const active = selectedGoal === goal.id;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setSelectedGoal(goal.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#FAF3E3] text-[#8D6422] ring-1 ring-[#C89B4B]/60'
                        : 'text-[#5A425D] hover:bg-[#F4EFE8] hover:text-[#230926]'
                    }`}
                  >
                    {goal.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs text-[#5A425D] tabular-nums">
              <span>
                النتائج المعروضة:{' '}
                <strong className="text-[#3D0E40]">{filteredProducts.length}</strong> من{' '}
                {DXN_PRODUCTS.length}
              </span>
              {(selectedCategory !== 'all' || selectedGoal !== 'all' || searchQuery) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-semibold text-[#8D6422] underline underline-offset-4 hover:text-[#3D0E40]"
                >
                  إعادة ضبط
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-[#4A154B]/10 bg-white px-6 py-16 text-center">
            <p className="font-display-ar text-2xl font-bold text-[#3D0E40]">
              لم نعثر على منتج يطابق بحثكِ الحالي
            </p>
            <p className="mt-2 text-sm text-[#5A425D]">
              جرّبي مسح نص البحث أو اختيار «جميع المنتجات» لعرض التشكيلة الكاملة.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-xl bg-[#3D0E40] px-5 py-2.5 text-xs font-semibold text-[#FAF5EC]"
            >
              عرض جميع المنتجات
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const isAdded = justAddedId === product.id;
              return (
                <article
                  key={product.id}
                  data-cursor="interactive"
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C89B4B]/25 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C89B4B] hover:shadow-[0_14px_34px_rgba(61,14,64,0.08)]"
                >
                  <div>
                    {/* Unified Studio Photography Frame */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="block w-full text-right focus-visible:outline-2 focus-visible:outline-[#C89B4B]"
                      >
                        <StudioProductFrame
                          src={product.imageUrl}
                          alt={product.nameAr}
                          className="aspect-[4/3] w-full"
                        />
                      </button>

                      {/* Subtle Quick-View Hover Button */}
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        aria-label={`معاينة سريعة لـ ${product.nameAr}`}
                        className="absolute top-6 left-6 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#C89B4B]/30 bg-white/92 text-[#3D0E40] opacity-0 shadow-sm backdrop-blur-xs transition-all duration-200 group-hover:opacity-100 hover:bg-[#3D0E40] hover:text-white"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Unboxed Metadata & Title */}
                    <div className="p-6 pb-4">
                      <div className="flex items-center gap-2 text-xs text-[#8D6422]">
                        <span className="font-semibold">{product.categoryLabelAr}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#6E5671]">{product.packageSize}</span>
                      </div>

                      <h3 className="font-display-ar mt-2 text-xl font-bold text-[#230926]">
                        <button
                          type="button"
                          onClick={() => setActiveProduct(product)}
                          className="text-right transition-colors hover:text-[#4A154B]"
                        >
                          {product.nameAr}
                        </button>
                      </h3>

                      <p className="mt-0.5 text-xs font-medium text-[#7C667E]">
                        {product.nameEn}
                      </p>

                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#4B354E]">
                        {product.shortBenefit}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex items-center justify-between gap-3 border-t border-[#4A154B]/8 px-6 py-4">
                    <button
                      type="button"
                      onClick={() => addToBasket(product)}
                      className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                        isAdded
                          ? 'bg-[#2F6F54] text-white'
                          : 'bg-[#3D0E40] text-[#FAF5EC] hover:bg-[#4A154B]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>أُضيف للطلب</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          <span>أضيفي للطلب</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="rounded-xl border border-[#C89B4B]/40 px-3.5 py-2.5 text-xs font-bold text-[#3D0E40] whitespace-nowrap shrink-0 transition-colors hover:border-[#C89B4B] hover:bg-[#FAF3E3]/60"
                    >
                      التفاصيل
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Product Detail Lightbox Modal */}
      {activeProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-product-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#230926]/68 p-4 backdrop-blur-xs"
          onClick={() => setActiveProduct(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#C89B4B]/40 bg-[#FBF9F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="إغلاق نافذة المنتج"
              className="absolute top-4 left-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#230926] shadow-sm transition-colors hover:bg-[#3D0E40] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5">
                <StudioProductFrame
                  src={activeProduct.imageUrl}
                  alt={activeProduct.nameAr}
                  className="h-full min-h-[280px] w-full"
                />
              </div>

              <div className="p-6 sm:p-8 md:col-span-7">
                <div className="flex items-center gap-2 text-xs text-[#8D6422]">
                  <span className="font-bold">{activeProduct.categoryLabelAr}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProduct.packageSize}</span>
                </div>

                <h3
                  id="modal-product-title"
                  className="font-display-ar mt-2 text-2xl font-extrabold text-[#3D0E40] sm:text-3xl"
                >
                  {activeProduct.nameAr}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#7C667E]">
                  {activeProduct.nameEn}
                </p>

                <p className="mt-4 text-sm leading-[1.85] text-[#4B354E]">
                  {activeProduct.description}
                </p>

                <div className="mt-5 border-t border-[#4A154B]/10 pt-4">
                  <p className="text-xs font-bold text-[#3D0E40]">
                    أبرز المكونات الطبيعية
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#5A425D]">
                    {activeProduct.ingredients.map((ing) => (
                      <li key={ing} className="flex items-start gap-2">
                        <span className="text-[#C89B4B]">—</span>
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-[#4A154B]/10 pt-4">
                  <p className="text-xs font-bold text-[#3D0E40]">
                    طريقة الاستخدام المقترحة
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A425D]">
                    {activeProduct.usageGuide}
                  </p>
                </div>

                <div className="mt-4 rounded-xl bg-[#FAF3E3] px-4 py-3 text-xs font-semibold text-[#785118]">
                  {activeProduct.memberDiscountNote}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      addToBasket(activeProduct);
                      setActiveProduct(null);
                      setIsBasketOpen(true);
                    }}
                    className="btn-gold-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold whitespace-nowrap transition-transform hover:-translate-y-0.5"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>إضافة لسلة الطلب</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const prodName = activeProduct.nameAr;
                      setActiveProduct(null);
                      onAskAboutProduct(prodName);
                    }}
                    className="inline-flex flex-1 items-center justify-center rounded-xl border border-[#4A154B]/25 bg-white px-5 py-3 text-xs font-bold text-[#3D0E40] whitespace-nowrap transition-colors hover:border-[#C89B4B] hover:bg-[#FAF3E3]/60"
                  >
                    استشارة مدام فدوى حول المنتج
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Order & Inquiry Basket Drawer */}
      {isBasketOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="سلة الطلب والاستفسار"
          className="fixed inset-0 z-50 flex justify-end bg-[#230926]/55 backdrop-blur-xs"
          onClick={() => setIsBasketOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col justify-between bg-[#FBF9F6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#4A154B]/10 px-6 py-5">
              <div>
                <h3 className="font-display-ar text-2xl font-extrabold text-[#3D0E40]">
                  سلة الطلب والاستفسار
                </h3>
                <p className="mt-0.5 text-xs text-[#6E5671] tabular-nums">
                  عدد المنتجات المختارة: {totalItemsInBasket}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsBasketOpen(false)}
                aria-label="إغلاق السلة"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#4A154B]/15 text-[#3D0E40] hover:bg-[#F4EAF5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {basket.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-10 w-10 text-[#C89B4B]/70" />
                  <p className="mt-4 font-bold text-[#3D0E40]">
                    سلتكِ فارغة حالياً
                  </p>
                  <p className="mt-1.5 text-sm text-[#5A425D]">
                    أضيفي المنتجات التي ترغبين بطلبها أو السؤال عنها لتجهيز رسالة
                    مرتبة مباشرة إلى واتساب مدام فدوى.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {basket.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#C89B4B]/25 bg-white p-3"
                    >
                      <StudioProductFrame
                        src={product.imageUrl}
                        alt={product.nameAr}
                        compact
                        className="h-14 w-16 shrink-0 rounded-lg"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#230926]">
                          {product.nameAr}
                        </p>
                        <p className="mt-0.5 text-xs text-[#7C667E]">
                          {product.packageSize}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, -1)}
                          aria-label={`إنقاص كمية ${product.nameAr}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#4A154B]/15 text-[#3D0E40] hover:bg-[#F4EFE8]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center text-sm font-bold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, 1)}
                          aria-label={`زيادة كمية ${product.nameAr}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#4A154B]/15 text-[#3D0E40] hover:bg-[#F4EFE8]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromBasket(product.id)}
                          aria-label={`حذف ${product.nameAr}`}
                          className="mr-0.5 flex h-8 w-8 items-center justify-center rounded-lg text-[#8D384F] hover:bg-[#FDF2F4]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="space-y-3 border-t border-[#4A154B]/10 pt-4">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#4B354E]">
                        الاسم (اختياري)
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="أدخلي اسمكِ الكريم"
                        className="w-full rounded-xl border border-[#4A154B]/15 bg-white px-3.5 py-2.5 text-sm text-[#230926] focus:border-[#C89B4B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#4B354E]">
                        الدولة / المدينة
                      </label>
                      <select
                        value={customerCity}
                        onChange={(e) => setCustomerCity(e.target.value)}
                        className="w-full rounded-xl border border-[#4A154B]/15 bg-white px-3.5 py-2.5 text-sm text-[#230926] focus:border-[#C89B4B] focus:outline-none"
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
                  </div>
                </div>
              )}
            </div>

            {basket.length > 0 && (
              <div className="border-t border-[#4A154B]/10 bg-white px-6 py-5">
                <button
                  type="button"
                  onClick={sendBasketToWhatsApp}
                  className="btn-gold-gradient w-full rounded-xl px-5 py-3.5 text-sm font-extrabold transition-transform hover:-translate-y-0.5"
                >
                  إرسال الطلبات عبر واتساب مدام فدوى
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
