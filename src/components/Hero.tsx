import { useLanguage } from "../i18n/LanguageContext";
import HeroSlideshow from "./HeroSlideshow";
import { CheckIcon, MonitorIcon, PinIcon } from "./icons";

// Same order as `hero.highlights` in translations.
const HIGHLIGHT_ICONS = [PinIcon, MonitorIcon, CheckIcon];

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden bg-paper-dim text-ink">
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full opacity-[0.12] blur-3xl"
        style={{ background: "radial-gradient(circle, #3E6FE0, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full opacity-[0.08] blur-3xl"
        style={{ background: "radial-gradient(circle, #3E6FE0, transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 pb-14 pt-12 sm:pb-16 sm:pt-16 md:pb-20 md:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft/70 sm:text-sm">
              {t.hero.eyebrow}
            </p>

            <h1 className="mt-4 max-w-3xl font-display text-[2.25rem] font-semibold leading-[1.08] tracking-tight sm:mt-5 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05] xl:text-[3.75rem]">
              {t.hero.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft/75 sm:mt-6 sm:text-lg">
              {t.hero.sub}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="/contact"
                className="rounded-full bg-blue px-7 py-3.5 text-center text-sm font-semibold text-paper transition-transform hover:scale-[1.03] hover:bg-blue-dark"
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="/services"
                className="rounded-full border border-ink/15 bg-white px-7 py-3.5 text-center text-sm font-semibold text-ink transition-colors hover:border-ink/40"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            <ul className="mt-8 flex flex-col gap-3 text-sm text-ink-soft/80 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-x-8 sm:gap-y-3 sm:text-[15px]">
              {t.hero.highlights.map((text, i) => {
                const Icon = HIGHLIGHT_ICONS[i] ?? CheckIcon;
                return (
                  <li key={text} className="flex items-center gap-2.5">
                    <Icon className="h-5 w-5 flex-none text-ink" />
                    {text}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Illustrations are a desktop-only extra; phones and tablets get the text straight away. */}
          <div className="hidden lg:col-span-5 lg:block">
            <HeroSlideshow />
          </div>
        </div>
      </div>
    </section>
  );
}
