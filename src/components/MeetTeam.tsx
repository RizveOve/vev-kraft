import { useLanguage } from "../i18n/LanguageContext";
import { DRONE_LEAD, FOUNDER } from "../siteInfo";
import { ArrowIcon, GlobeIcon, MailIcon } from "./icons";

const linkClass =
  "inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-blue break-all";

export default function MeetTeam() {
  const { t } = useLanguage();

  const team = [
    {
      ...FOUNDER,
      role: t.about.founderRole,
      alt: t.about.photoAlt,
      bio: t.meet.founderBio,
      chips: t.meet.founderChips,
    },
    {
      ...DRONE_LEAD,
      role: t.about.droneLead.role,
      alt: t.about.droneLead.photoAlt,
      bio: t.meet.droneBio,
      chips: t.meet.droneChips,
    },
  ];

  return (
    <section id="meet" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[1.75rem] font-semibold tracking-tight text-ink sm:text-3xl md:text-4xl">
            {t.meet.heading}
          </h2>
          <a
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition-colors hover:text-blue-dark"
          >
            {t.meet.more}
            <ArrowIcon className="h-4 w-4" />
          </a>
        </div>

        <ul className="mt-10 grid gap-6 md:mt-12 md:grid-cols-2">
          {team.map((member) => (
            <li key={member.name} className="flex min-w-0 flex-col rounded-3xl border border-line bg-paper-dim p-6 sm:p-7">
              <div className="flex items-center gap-5 sm:gap-6">
                <img
                  src={member.photo}
                  alt={member.alt}
                  width={800}
                  height={800}
                  loading="lazy"
                  className="h-24 w-24 flex-none rounded-2xl object-cover sm:h-32 sm:w-32"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium text-blue-dark">{member.role}</p>
                </div>
              </div>

              <p className="mt-6 text-[15px] leading-relaxed text-ink-soft/75 md:min-h-[4.875em]">{member.bio}</p>

              {/* Always one line; scrolls sideways on screens too narrow to show all four. */}
              <ul className="mt-5 flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {member.chips.map((chip) => (
                  <li
                    key={chip}
                    className="shrink-0 whitespace-nowrap rounded-full border border-line bg-white px-2 py-1 text-[11px] font-semibold text-ink"
                  >
                    {chip}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-1 flex-col justify-end">
                <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:flex-wrap sm:gap-x-8">
                  <a href={member.website} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    <GlobeIcon className="h-4 w-4 flex-none text-blue" />
                    <span className="sr-only">{t.meet.websiteLabel}: </span>
                    {member.website.replace(/^https?:\/\//, "")}
                    <span className="sr-only"> ({t.meet.newTab})</span>
                  </a>
                  <a href={`mailto:${member.email}`} className={linkClass}>
                    <MailIcon className="h-4 w-4 flex-none text-blue" />
                    <span className="sr-only">{t.meet.emailLabel}: </span>
                    {member.email}
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
