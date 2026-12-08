import { useLanguage } from "../i18n/LanguageContext";
import { serviceHref } from "../router";
import { SERVICE_GROUPS } from "../siteInfo";
import { ArrowIcon, ServiceIcon } from "./icons";

export default function ServiceGroups() {
  const { t } = useLanguage();

  return (
    <section id="services" className="bg-paper py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue">{t.groups.eyebrow}</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {t.groups.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-soft/70 sm:text-lg">{t.groups.sub}</p>
        </div>

        <div className="mt-12 space-y-16 sm:mt-16 md:space-y-24">
          {SERVICE_GROUPS.map((group, i) => {
            const copy = t.groups.items[i];
            const services = group.slugs
              .map((slug) => t.services.items.find((s) => s.slug === slug))
              .filter((s) => s !== undefined);
            if (!copy) return null;

            return (
              <article key={group.image} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div className={`rounded-3xl border border-line bg-paper-dim p-4 sm:p-6 ${i % 2 ? "lg:order-last" : ""}`}>
                  <img
                    src={group.image}
                    alt={copy.imageAlt}
                    width={960}
                    height={800}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </div>

                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-blue">
                    <span className="text-ink-soft/40">{String(i + 1).padStart(2, "0")}</span>
                    <span aria-hidden="true" className="mx-2 text-ink-soft/30">
                      ·
                    </span>
                    {copy.label}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                    {copy.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-soft/75 sm:text-base">{copy.text}</p>

                  <ul className="mt-7 divide-y divide-line border-y border-line">
                    {services.map((service) => (
                      <li key={service.slug}>
                        <a
                          href={serviceHref(service.slug)}
                          className="group flex items-center gap-4 py-4 text-ink transition-colors hover:text-blue"
                        >
                          <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-blue-light text-blue">
                            <ServiceIcon slug={service.slug} className="h-5 w-5" />
                          </span>
                          <span className="flex-1 font-display text-base font-semibold">{service.title}</span>
                          <ArrowIcon className="h-4 w-4 flex-none text-ink-soft/40 transition-transform group-hover:translate-x-1 group-hover:text-blue" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
