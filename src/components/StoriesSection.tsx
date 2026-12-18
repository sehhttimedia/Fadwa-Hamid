import React, { useState } from 'react';
import {
  CLIENT_TESTIMONIALS,
  PRODUCT_SUCCESS_STORIES,
  TEAM_SUCCESS_STORIES,
} from '../data/stories';

export const StoriesSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'team' | 'products'>('team');

  return (
    <section id="stories" className="border-b border-[#4A154B]/10 bg-[#F4EFE8] py-16 lg:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Segmented Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#4A154B]/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#8D6422]">
              قصص نجاح حقيقية وأثر ملموس
            </p>
            <h2 className="font-display-ar mt-2 text-3xl font-bold text-[#230926] sm:text-4xl">
              شهادات من أرض الواقع: نجاح الفريق ونتائج المنتجات
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A425D] sm:text-base">
              النتائج الحقيقية هي المعيار الأصدق لجودة التوجيه والمنتج. تنقّلي بين قصص
              قائدات انضممن مع مدام فدوى، وتجارب عملاء التزموا بروتين DXN الصحي.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="تصنيف قصص النجاح"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-[#4A154B]/12 bg-white p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'team'}
              onClick={() => setActiveTab('team')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                activeTab === 'team'
                  ? 'bg-[#4A154B] text-[#FAF5EC] shadow-xs'
                  : 'text-[#4B354E] hover:text-[#230926]'
              }`}
            >
              قصص نجاح الفريق (الانضمام)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'products'}
              onClick={() => setActiveTab('products')}
              className={`rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                activeTab === 'products'
                  ? 'bg-[#4A154B] text-[#FAF5EC] shadow-xs'
                  : 'text-[#4B354E] hover:text-[#230926]'
              }`}
            >
              تجارب ونتائج المنتجات
            </button>
          </div>
        </div>

        {/* Stories Grid */}
        {activeTab === 'team' ? (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TEAM_SUCCESS_STORIES.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-2xl border border-[#4A154B]/10 bg-white p-7 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#8D6422]">
                    <span className="font-semibold">{story.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#6E5671]">{story.joinedDuration}</span>
                  </div>

                  <h3 className="font-display-ar mt-2.5 text-2xl font-bold text-[#230926]">
                    {story.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#4A154B]">
                    {story.role}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-[#4A154B]/8 pt-4 text-sm leading-relaxed text-[#4B354E]">
                    <p>
                      <strong className="font-semibold text-[#230926]">نقطة البداية: </strong>
                      {story.before}
                    </p>
                    <p>
                      <strong className="font-semibold text-[#230926]">التحوّل: </strong>
                      {story.change}
                    </p>
                    <p>
                      <strong className="font-semibold text-[#4A154B]">النتيجة: </strong>
                      {story.outcome}
                    </p>
                  </div>
                </div>

                <blockquote className="mt-6 border-t border-[#C89B4B]/25 pt-4 text-sm leading-relaxed italic text-[#5A425D]">
                  «{story.quote}»
                </blockquote>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRODUCT_SUCCESS_STORIES.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-2xl border border-[#4A154B]/10 bg-white p-7 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#8D6422]">
                    <span className="font-semibold">{story.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#6E5671]">{story.timeframe}</span>
                  </div>

                  <h3 className="font-display-ar mt-2.5 text-2xl font-bold text-[#230926]">
                    {story.clientName}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#4A154B]">
                    الروتين المستخدم: {story.routineUsed}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-[#4A154B]/8 pt-4 text-sm leading-relaxed text-[#4B354E]">
                    <p>
                      <strong className="font-semibold text-[#230926]">الحالة قبل الاستخدام: </strong>
                      {story.before}
                    </p>
                    <p>
                      <strong className="font-semibold text-[#4A154B]">النتيجة الملحوظة: </strong>
                      {story.outcome}
                    </p>
                  </div>
                </div>

                <blockquote className="mt-6 border-t border-[#C89B4B]/25 pt-4 text-sm leading-relaxed italic text-[#5A425D]">
                  «{story.quote}»
                </blockquote>
              </article>
            ))}
          </div>
        )}

        {/* Client Testimonials Bar */}
        <div className="mt-12 border-t border-[#4A154B]/12 pt-10">
          <p className="mb-6 text-xs font-semibold text-[#8D6422]">
            انطباعات العملاء وشركاء النجاح
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLIENT_TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#4A154B]/10 bg-[#FBF9F6] p-6"
              >
                <p className="text-sm leading-[1.85] text-[#4B354E]">
                  «{item.text}»
                </p>
                <div className="mt-4 flex items-center gap-2 border-t border-[#4A154B]/8 pt-3 text-xs">
                  <span className="font-semibold text-[#230926]">{item.name}</span>
                  <span aria-hidden="true" className="text-[#C89B4B]">
                    ·
                  </span>
                  <span className="text-[#6E5671]">{item.context}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
