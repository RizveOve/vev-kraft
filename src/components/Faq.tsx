import { useState } from "react";
import { PlusIcon } from "./icons";
import { useLanguage } from "../i18n/LanguageContext";

export default function Faq() {
  const { t } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue">{t.faq.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              {t.faq.heading}
            </h2>
          </div>
        </div>

        <div className="border-t border-line lg:col-span-7">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            const answerId = `faq-answer-${i}`;
            return (
              <div key={item.q} className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-lg font-semibold text-ink">{item.q}</span>
                    <PlusIcon
                      className={`h-5 w-5 flex-none text-blue [stroke-width:2.75] transition-transform duration-200 motion-reduce:transition-none ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div id={answerId} hidden={!isOpen}>
                  <p className="-mt-1 pb-7 pr-10 text-base leading-relaxed text-ink-soft/75">{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
