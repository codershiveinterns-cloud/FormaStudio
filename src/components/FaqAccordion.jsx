import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { STUDIO_FAQS } from '../data/siteData';

export default function FaqAccordion({ limit, heading = 'Frequently Asked Questions', eyebrow = 'Common Questions' }) {
  const items = limit ? STUDIO_FAQS.slice(0, limit) : STUDIO_FAQS;
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div>
      <div className="max-w-2xl">
        <span className="text-xs font-bold tracking-[0.12em] text-blue-700 uppercase">
          {eyebrow}
        </span>
        <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950">
          {heading}
        </h3>
      </div>

      <div className="mt-8 space-y-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          const btnId = `faq-trigger-${idx}`;

          return (
            <div
              key={item.q}
              className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                isOpen
                  ? 'border-blue-200 shadow-[0_14px_34px_-22px_rgba(37,99,235,0.28)]'
                  : 'border-slate-200/90 shadow-xs hover:border-slate-300'
              }`}
            >
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-display text-[16.5px] font-bold text-slate-950">
                  {item.q}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                    isOpen
                      ? 'rotate-180 border-blue-200 bg-blue-50 text-blue-600'
                      : 'border-slate-200 bg-slate-50 text-slate-500'
                  }`}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="border-t border-slate-100 px-6 pt-4 pb-5"
                >
                  <p className="text-[15px] leading-relaxed text-slate-600">
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
