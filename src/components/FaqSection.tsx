import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/content';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section id="faq" className="py-16 lg:py-24 bg-[#FAF9F7]">
      <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-medium text-[#8A6A3E] mb-3">
            Pertanyaan Umum
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171C19] leading-tight">
            Informasi Penting Sebelum Memesan
          </h2>
        </div>

        <div className="border-t border-[#E3DFD7] divide-y divide-[#E3DFD7]">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                >
                  <span className="font-display text-xl sm:text-2xl font-semibold text-[#171C19] group-hover:text-[#1E4635] transition-colors">
                    {item.question}
                  </span>
                  <span className="shrink-0 text-[#515A55]">
                    {isOpen ? (
                      <Minus className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Plus className="w-5 h-5" aria-hidden="true" />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`panel-${item.id}`}
                    className="pb-6 pr-8 text-sm sm:text-base text-[#515A55] leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
