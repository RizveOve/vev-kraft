import { useLanguage } from "../i18n/LanguageContext";
import { serviceHref } from "../router";
import {
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  DRONE_LEAD,
  DRONE_SERVICE_SLUGS,
  FOUNDER,
  FOUNDER_SERVICE_SLUGS,
  SERVICE_GROUPS,
} from "../siteInfo";
import { ArrowIcon, GlobeIcon, MailIcon, PhoneIcon, ServiceIcon } from "./icons";

const pill =
  "inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-blue hover:text-blue";
const eyebrow = "text-sm font-semibold uppercase tracking-widest text-blue";
const sectionHeading = "mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl";

export default function About() {
  const { t } = useLanguage();

  // Each team member's card links to the services they lead.
  const serviceLinks = (slugs: string[]) =>
    slugs
      .map((slug) => t.services.items.find((s) => s.slug === slug))
      .filter((s) => s !== undefined)
      .map((s) => (
        <a key={s.slug} href={serviceHref(s.slug)} className={pill}>
          {s.title}&nbsp;→
        </a>
      ));

  const team = [
    {
      name: FOUNDER.name,
      role: t.about.founderRole,
      bio: t.about.founderBio,
      website: FOUNDER.website,
      email: FOUNDER.email,
      photo: { src: FOUNDER.photo, alt: t.about.photoAlt },
      links: serviceLinks(FOUNDER_SERVICE_SLUGS),
    },
    {
      name: DRONE_LEAD.name,
      role: t.about.droneLead.role,
      bio: t.about.droneLead.bio,
      website: DRONE_LEAD.website,
      email: DRONE_LEAD.email,
      photo: { src: DRONE_LEAD.photo, alt: t.about.droneLead.photoAlt },
      links: serviceLinks(DRONE_SERVICE_SLUGS),
    },
  ];

  return (
    <div id="about">
      {/* Intro and key facts */}
      <section className="bg-paper-dim">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pt-12 md:pb-20 md:pt-20 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className={eyebrow}>{t.about.eyebrow}</p>
            <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {t.about.heading}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-ink-soft/80 sm:text-lg">{t.about.intro}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft/70 sm:text-base">{t.about.intro2}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/contact"
                className="inline-flex rounded-full bg-blue px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-blue-dark"
              >
                {t.about.cta}
              </a>
              <a
                href="/services"
                className="inline-flex rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/40"
              >
                {t.about.servicesCta}
              </a>
            </div>
          </div>

          <aside className="h-fit rounded-3xl border border-line bg-white p-7 sm:p-8 lg:col-span-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft/60">{t.about.factsHeading}</h2>
            <dl className="mt-4 divide-y divide-line">
              {t.about.facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-5 gap-4 py-3.5">
                  <dt className="col-span-2 text-sm text-ink-soft/60">{fact.label}</dt>
                  <dd className="col-span-3 text-sm font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 md:space-y-24 md:py-24">
        {/* Team */}
        <section aria-labelledby="team-heading">
          <h2 id="team-heading" className={eyebrow}>
            {t.about.teamHeading}
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {team.map((member) => (
              <li key={member.name} className="flex flex-col rounded-3xl border border-line bg-white p-7 sm:p-8">
                <div className="flex items-center gap-5">
                  <img
                    src={member.photo.src}
                    alt={member.photo.alt}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="h-32 w-32 flex-none rounded-2xl object-cover sm:h-40 sm:w-40"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">{member.name}</h3>
                    <p className="mt-1 text-sm font-medium text-blue-dark">{member.role}</p>
                    <div className="mt-3 flex flex-col gap-1.5">
                      <a
                        href={member.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-ink-soft/80 transition-colors hover:text-blue"
                      >
                        <GlobeIcon className="h-4 w-4 flex-none text-blue" />
                        <span className="sr-only">{t.meet.websiteLabel}: </span>
                        {member.website.replace(/^https?:\/\//, "")}
                        <span className="sr-only"> ({t.meet.newTab})</span>
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center gap-2 break-all text-sm text-ink-soft/80 transition-colors hover:text-blue"
                      >
                        <MailIcon className="h-4 w-4 flex-none text-blue" />
                        <span className="sr-only">{t.meet.emailLabel}: </span>
                        {member.email}
                      </a>
                    </div>
                  </div>
                </div>
                <p className="mt-6 flex-1 text-[15px] leading-relaxed text-ink-soft/75">{member.bio}</p>
                <div className="mt-6 flex flex-wrap gap-3">{member.links}</div>
              </li>
            ))}
          </ul>
        </section>

        {/* Practices */}
        <section aria-labelledby="practices-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className={eyebrow}>{t.about.servicesHeading}</p>
              <h2 id="practices-heading" className={sectionHeading}>
                {t.groups.heading}
              </h2>
            </div>
            <a href="/services" className="text-sm font-semibold text-ink transition-colors hover:text-blue">
              {t.about.servicesCta} →
            </a>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {SERVICE_GROUPS.map((group, i) => {
              const copy = t.groups.items[i];
              if (!copy) return null;
              const services = group.slugs
                .map((slug) => t.services.items.find((s) => s.slug === slug))
                .filter((s) => s !== undefined);
              return (
                <article key={group.image} className="flex flex-col rounded-3xl border border-line bg-white p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-blue">
                    <span className="text-ink-soft/40">{String(i + 1).padStart(2, "0")}</span>
                    <span aria-hidden="true" className="mx-2 text-ink-soft/30">
                      ·
                    </span>
                    {copy.label}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink">{copy.title}</h3>
                  <ul className="mt-5 flex-1 space-y-1">
                    {services.map((service) => (
                      <li key={service.slug}>
                        <a
                          href={serviceHref(service.slug)}
                          className="group flex items-center gap-3 rounded-xl py-2 text-[15px] font-medium text-ink transition-colors hover:text-blue"
                        >
                          <ServiceIcon slug={service.slug} className="h-4 w-4 flex-none text-blue" />
                          <span className="flex-1">{service.title}</span>
                          <ArrowIcon className="h-4 w-4 flex-none text-ink-soft/30 transition-transform group-hover:translate-x-1 group-hover:text-blue" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* How we work */}
        <section aria-labelledby="principles-heading">
          <h2 id="principles-heading" className={eyebrow}>
            {t.about.ambitionHeading}
          </h2>
          <ol className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.ambition.map((item, i) => (
              <li key={item.title} className="border-t-2 border-ink pt-5">
                <p className="font-display text-sm font-semibold text-ink-soft/40">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft/70">{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Closing call to action */}
        <section className="rounded-3xl border border-line bg-paper-dim px-7 py-10 sm:px-12 sm:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {t.about.ctaHeading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-soft/70">{t.about.ctaText}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-blue"
              >
                {t.servicePage.contactCta}
              </a>
              <a
                href={`tel:${CONTACT_PHONE_HREF}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-blue hover:text-blue"
              >
                <PhoneIcon className="h-4 w-4 flex-none" />
                <span className="whitespace-nowrap">{CONTACT_PHONE}</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
