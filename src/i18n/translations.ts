export type Lang = "en" | "no" | "bn";

export type ServiceItem = {
  slug: string;
  title: string;
  short: string;
  long: string;
  includes: string[];
};

export type FaqItem = { q: string; a: string };
export type AmbitionItem = { title: string; text: string };

export type Dictionary = {
  nav: { home: string; services: string; about: string; contact: string };
  hero: {
    eyebrow: string;
    headline: string;
    sub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    highlights: string[];
    trustedBy: string;
    carouselLabel: string;
    slides: string[];
    showSlide: string;
  };
  services: { eyebrow: string; heading: string; sub: string; cta: string; items: ServiceItem[] };
  groups: {
    eyebrow: string;
    heading: string;
    sub: string;
    items: { label: string; title: string; text: string; imageAlt: string }[];
  };
  why: { heading: string; items: { title: string; text: string }[] };
  how: { heading: string; steps: { label: string; title: string; text: string }[] };
  meet: {
    heading: string;
    founderBio: string;
    droneBio: string;
    founderChips: string[];
    droneChips: string[];
    websiteLabel: string;
    emailLabel: string;
    more: string;
    newTab: string;
  };
  faq: { eyebrow: string; heading: string; items: FaqItem[] };
  about: {
    eyebrow: string;
    heading: string;
    intro: string;
    intro2: string;
    factsHeading: string;
    facts: { label: string; value: string }[];
    ambitionHeading: string;
    ambition: AmbitionItem[];
    cta: string;
    founderRole: string;
    founderBio: string;
    photoAlt: string;
    servicesHeading: string;
    servicesCta: string;
    teamHeading: string;
    ctaHeading: string;
    ctaText: string;
    droneLead: { role: string; bio: string; photoAlt: string };
  };
  contact: {
    eyebrow: string;
    heading: string;
    sub: string;
    labels: { phone: string; email: string; address: string };
    form: {
      heading: string;
      name: string;
      email: string;
      company: string;
      optional: string;
      message: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
    };
  };
  seo: { homeTitle: string; homeDescription: string };
  footer: {
    rights: string;
    backToTop: string;
    clientsHeading: string;
    contactHeading: string;
    address: string;
    orgNumber: string;
    servicesHeading: string;
  };
  servicePage: {
    allServices: string;
    includesHeading: string;
    priceHeading: string;
    priceText: string;
    contactCta: string;
    orCall: string;
    otherServices: string;
    pilotHeading: string;
  };
};

const en: Dictionary = {
  nav: { home: "Home", services: "Services", about: "About", contact: "Contact" },
  hero: {
    eyebrow: "IT support · Data centre · Drone inspection",
    headline: "The engineer behind your IT, your racks and your roof.",
    sub: "VevKraft supports small businesses, data centre operators and property owners across Norway, with day-to-day IT support, skilled hands on the data hall floor, and thermal drone inspections that become clear, actionable reports. One point of contact, from first call to final report.",
    ctaPrimary: "Book support",
    ctaSecondary: "See services",
    highlights: [
      "On site in Oslo, Bærum & Nordfjord",
      "Remote support nationwide",
      "Every job documented",
    ],
    trustedBy: "Trusted by",
    carouselLabel: "What VevKraft builds",
    slides: [
      "Network and data centre: two server racks, an office network map and a documented job report",
      "Image processing: a drone thermal image of solar panels with hotspots detected and an inspection report",
      "Web development: a website in a browser, its code and the mobile version",
      "Accessibility: a keyboard-focused form, a contrast check and a full accessibility score",
      "Cloud migration: an old server moved into the AWS cloud, now live",
      "AI integration: a chat assistant connected to email, calendar, documents and data",
    ],
    showSlide: "Show illustration",
  },
  groups: {
    eyebrow: "Services",
    heading: "Three practices, one point of contact.",
    sub: "From the software your customers use, to the network and racks it runs on, to the roof above it, each handled by people who do the work themselves.",
    items: [
      {
        label: "Development",
        title: "Software that works for everyone",
        text: "Accessible websites and web applications built to WCAG 2.0 AA, AI pipelines that turn images and data into decisions, and cloud migrations planned with rollback points and cost control. Built, tested and documented by the engineer you talk to.",
        imageAlt: "A website in a browser, its code and the mobile version",
      },
      {
        label: "Network, IT support & data centre",
        title: "Infrastructure that stays up",
        text: "Day-to-day IT support for offices, secure networks, and skilled hands on the data hall floor: racking, cabling, hardware swaps and troubleshooting, on site in Oslo, Bærum and Nordfjord or remotely across Norway. Every job is documented, so you always know what changed.",
        imageAlt: "Two server racks, an office network map and a documented job report",
      },
      {
        label: "Drone",
        title: "Inspection and film from the air",
        text: "Thermal and RGB drone inspections of solar panels, roofs and facades, delivered as clear reports with every finding located, plus cinematic FPV fly-throughs for restaurants, venues and properties. Flown under Norwegian drone rules by our Head of Drone Department.",
        imageAlt: "A drone thermal image of solar panels with hotspots detected and an inspection report",
      },
    ],
  },
  services: {
    eyebrow: "Services",
    heading: "One point of contact. Full accountability.",
    sub: "Everything a growing SME needs from a digital partner, without the overhead of hiring, managing or coordinating an agency.",
    cta: "See details",
    items: [
      {
        slug: "accessible-web-development",
        title: "Accessible web development",
        short: "Websites and web applications with accessibility built in from the start, plus audits and fixes for the sites you already run.",
        long: "Accessibility is built into markup, components and keyboard behaviour from the first commit, not retrofitted before launch. Every project ships tested against WCAG 2.0 level AA, the standard the Equality and Anti-Discrimination Act sets for public-facing Norwegian digital services, regardless of company size. For sites you already run, I audit against the real success criteria and assistive-technology behaviour, fix what fails, then retest and document conformance rather than just claim it, a method that comes out of my master's thesis research in digital accessibility, done in association with Simula.",
        includes: [
          "New websites and web applications built to WCAG 2.0 AA",
          "Accessible markup, components and keyboard behaviour from the first commit",
          "Accessibility audits of existing sites and applications",
          "Remediation, retesting and documented conformance",
          "One point of contact from the first conversation through to launch",
        ],
      },
      {
        slug: "ai-image-processing",
        title: "AI and image processing",
        short: "Automated analysis of drone, thermal and inspection imagery, with the reporting built around it.",
        long: "Operational data (drone footage, thermal imagery, inspection photos) arrives faster than a small team can review it by hand. I build the ingestion, automated analysis and reporting pipeline that turns it into something a person can act on quickly, with the final judgement always left to a human. This is applied engineering on top of existing models, not research for its own sake.",
        includes: [
          "Ingestion of drone, thermal and inspection imagery",
          "Automated analysis built on proven, existing models",
          "Reports your team can act on quickly",
          "A human kept in the loop for final decisions",
          "A pilot first, then ongoing processing once it proves its value",
        ],
      },
      {
        slug: "cloud-migration",
        title: "Cloud migration",
        short: "Moving servers, applications and data to the cloud, planned, tested and cost-controlled, with ongoing operations afterwards.",
        long: "Moving to the cloud should lower cost and risk, not add to them. I assess what you run today, plan the migration with clear rollback points, and move servers, applications and data across with minimal downtime, then right-size the setup so the monthly bill matches real usage. Afterwards I can keep everything maintained, monitored and secure under a monthly agreement, so you're never left with infrastructure no one on staff understands.",
        includes: [
          "Assessment of current systems, dependencies and costs",
          "A migration plan with tested rollback points",
          "Moving servers, applications and data with minimal downtime",
          "Right-sizing and ongoing cloud cost control",
          "Optional monthly operations: monitoring, security updates and maintenance",
        ],
      },
      {
        slug: "it-consultancy-training",
        title: "IT consultancy & training",
        short: "Independent advice on technology decisions, and practical training that keeps your team self-sufficient.",
        long: "Advice on technology decisions (architecture review, supplier and procurement proposals, cloud cost assessment) for organisations with no internal expertise to weigh them. Alongside it, practical accessibility training for client developers and content editors, so conformance survives the next release rather than only the one I audited.",
        includes: [
          "Architecture and system reviews",
          "Assessment of supplier and procurement proposals",
          "Cloud cost assessment",
          "Accessibility training for developers and content editors",
          "Hourly advice or fixed-scope reviews",
        ],
      },
      {
        slug: "network-it-support",
        title: "Network & IT support",
        short: "Reliable networks, hands-on IT support and data center engineering support, set up properly, kept secure and fixed fast.",
        long: "Small businesses rarely have someone on staff whose job is the network, the laptops and the accounts, until something breaks. I set up office networks that just work: Wi-Fi that covers the whole space, routers, switches and firewalls configured securely, and a separate guest network. I set up and look after computers, printers and user accounts, manage Microsoft 365 or Google Workspace, and put backups, updates and two-factor sign-in in place so a lost laptop or a phishing email doesn't become a crisis. When something goes wrong, you call one person who already knows your setup, remotely or on site in Oslo, with ongoing support available under a monthly agreement. For businesses with their own server room or equipment in a data center, I also provide data center engineering support: racking and cabling, hardware installation and replacement, and hands-on troubleshooting.",
        includes: [
          "Office network setup: Wi-Fi, routers, switches and firewalls",
          "Secure guest Wi-Fi, kept separate from your business network",
          "Computer, printer and user account setup",
          "Microsoft 365 and Google Workspace administration",
          "Backups, updates and two-factor sign-in",
          "Data center engineering support: racking, cabling, hardware installation and troubleshooting",
          "Remote and on-site support in Oslo, with optional monthly support agreements",
        ],
      },
      {
        slug: "hardware-lifecycle",
        title: "Hardware lifecycle engineering",
        short: "Benchmarking, secure erasure, rebuild and refurbishment, keeping equipment in service longer.",
        long: "Some businesses replace hardware on a fixed cycle rather than measured need. I benchmark and diagnose what's actually failing, securely erase and rebuild machines for redeployment, and refurbish retired equipment so it stays useful rather than becoming waste, cutting cost and embodied carbon together.",
        includes: [
          "Benchmarking and diagnosis of existing equipment",
          "Secure data erasure before reuse or disposal",
          "Rebuilds for redeployment within your organisation",
          "Refurbishment of retired equipment",
          "Lower hardware cost and less e-waste",
        ],
      },
      {
        slug: "drone-inspection",
        title: "Drone inspection (thermal & RGB)",
        short: "Thermal and high-resolution visual drone inspection of solar panels, roofs, facades and structures, problems found from the air, with a report you can act on.",
        long: "One flight, two cameras. The thermal camera sees what the eye can't: failing solar cells running hot, heat escaping through roofs and walls, trapped moisture and overheating electrical parts. The RGB camera captures sharp, close-up photos and video of roofs, chimneys, facades, towers and bridges, without scaffolding, lifts or anyone climbing. We plan and fly the inspection under Norwegian drone rules, at the right conditions for what we're looking for, and deliver an annotated report that marks every finding with its location, so you know exactly where to send the electrician, roofer or contractor. For larger sites we can also produce orthophoto maps and 3D models, and for large or recurring inspections the imagery can feed the automated analysis from the AI and image processing service.",
        includes: [
          "Thermal inspection of solar panels: hotspots, faulty cells and strings",
          "Thermal building and roof surveys: heat loss, thermal bridges and moisture",
          "Close-up RGB inspection of roofs, gutters, chimneys, facades, towers and bridges",
          "Radiometric thermal images and high-resolution photos and video",
          "An annotated report with the location of every finding",
          "Orthophoto maps, 3D models and before-and-after documentation",
          "Flights planned within Luftfartstilsynet rules, including airspace checks",
        ],
      },
      {
        slug: "fpv-video",
        title: "FPV drone video",
        short: "Cinematic one-take FPV fly-throughs of restaurants, venues, offices and properties, video that shows a place the way a visitor experiences it.",
        long: "An FPV (first-person view) drone flies smoothly through doorways, past tables and along corridors in a single continuous shot, the kind of video that stops people scrolling. It suits restaurants, cafés, hotels, offices, venues and properties for sale or rent. We plan the route with you, fly it, and deliver an edited film with colour grading and licensed music, cut in formats for your website, Instagram, TikTok and YouTube. Indoor flights are planned for safety around guests and staff, and outdoor shots follow Norwegian drone rules.",
        includes: [
          "One-take fly-throughs of restaurants, venues, offices and properties",
          "Route planned with you before the shoot",
          "Edited film with colour grading and licensed music",
          "Vertical and horizontal cuts for web and social media",
          "Safe indoor flying around guests and staff",
        ],
      },
    ],
  },
  why: {
    heading: "Why a small team instead of a large provider",
    items: [
      { title: "Direct line to the engineer", text: "The engineer or pilot who scopes the job is the one who does it. No call centres, no account managers relaying messages." },
      { title: "One partner, three practices", text: "Software, network and data centre support, and drone inspection from one supplier who knows how it all fits together." },
      { title: "On site when it matters", text: "Hands-on in Oslo, Bærum and Nordfjord, with remote support across Norway when a visit isn't needed." },
      { title: "Standards you can check", text: "Software built to WCAG 2.0 AA, drone flights within Norwegian rules, and a written report after every job." },
    ],
  },
  how: {
    heading: "How it works",
    steps: [
      { label: "1 · Talk", title: "Tell us what you need", text: "Call, send a message or book a visit. We clarify the job, the site and the timeline, and usually reply within one business day." },
      { label: "2 · Do", title: "The right person on the job", text: "Rizve handles software, IT and data centre work. Atiqur plans and flies every drone mission. You deal directly with the person doing the work." },
      { label: "3 · Report", title: "Documented and supported", text: "Every job ends with a clear written report or handover, and ongoing support continues on a monthly agreement if you want it." },
    ],
  },
  meet: {
    heading: "Meet the team",
    founderBio: "Rizve founded VevKraft and handles software, networks, IT support and data centre work, from the first call to the final handover, with every job documented and built to last.",
    droneBio: "Atiqur runs the drone department, planning and flying every thermal and RGB inspection and FPV shoot, and delivering the report afterwards.",
    founderChips: ["MSc Informatics, UiO", "AWS Certified", "WCAG 2.0 AA", "Data centre engineering"],
    droneChips: ["Thermal inspection", "RGB inspection", "FPV video", "Norwegian drone rules"],
    websiteLabel: "Website",
    emailLabel: "Email",
    more: "More about us",
    newTab: "opens in a new tab",
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Questions worth answering up front.",
    items: [
      {
        q: "Which areas do you cover?",
        a: "On-site work across Oslo and Bærum, and in Nordfjord and wider Western Norway. Remote IT support is available nationwide, and travel elsewhere can be arranged per assignment.",
      },
      {
        q: "How does a monthly support agreement work?",
        a: "A fixed monthly fee covers helpdesk, updates, device management and an agreed number of on-site hours. Prefer to pay as you go? Hourly support is available too.",
      },
      {
        q: "Can you provide an engineer for our data centre?",
        a: "Yes, per ticket, per day or on a longer contract. We work to your site's access, safety and change-management procedures, and document every task.",
      },
      {
        q: "Is it legal to fly drones near buildings?",
        a: "Yes, when the flight is planned within Norwegian drone regulations. We assess the airspace, obtain any required permissions (for example near airports) and notify neighbours where required.",
      },
      {
        q: "What will I receive after a drone inspection?",
        a: "A report with findings marked and prioritised, plus the full image set. Thermal mosaics, orthophotos and 3D models can be added as needed.",
      },
      {
        q: "Does my website need to meet accessibility requirements?",
        a: "Most Norwegian businesses with public-facing websites or apps must meet WCAG 2.0 AA under the Equality and Anti-Discrimination Act. We audit existing sites against the actual success criteria, fix what fails and document conformance.",
      },
      {
        q: "Can you fix accessibility on a site someone else built?",
        a: "Yes. We test with keyboard and screen readers as well as automated tools, fix the issues in your existing code or CMS, then retest and give you a written report of what now conforms.",
      },
    ],
  },
  about: {
    eyebrow: "About",
    heading: "A small Oslo team for your IT, your infrastructure and your inspections.",
    intro: "VevKraft is an Oslo-based engineering company supporting small businesses, data centre operators and property owners across Norway. We build accessible software, keep networks and IT running, put skilled hands on the data hall floor, and inspect roofs and solar panels by drone.",
    intro2: "Founded by Rizve Hasan (MSc in Informatics: Programming and System Architecture, University of Oslo, and AWS Certified Cloud Practitioner), VevKraft is built around a small core team and a network of trusted freelance specialists we bring in when a job needs them, with one point of contact from the first call to the final report.",
    factsHeading: "At a glance",
    facts: [
      { label: "Based in", value: "Oslo, Norway" },
      { label: "On site", value: "Oslo, Bærum & Nordfjord" },
      { label: "Remote support", value: "Nationwide" },
      { label: "Practices", value: "Development · Network, IT & data centre · Drone" },
      { label: "Org. no.", value: "838 166 172" },
    ],
    ambitionHeading: "How we work",
    ambition: [
      {
        title: "Talk to the people doing the work",
        text: "You speak directly with the engineer or pilot who does the job. No account managers, no handoffs, no messages lost in between.",
      },
      {
        title: "Every job documented",
        text: "Change logs, labelled cabling and inspection reports with every finding located. You always know what was done and why.",
      },
      {
        title: "Safety and standards first",
        text: "We follow each site's access and change procedures, fly within Norwegian drone rules, and build software to WCAG 2.0 AA.",
      },
      {
        title: "Built for the long term",
        text: "Monthly agreements, hardware kept in service longer, and a company growing in Norway that intends to stay here.",
      },
    ],
    cta: "Get in touch",
    founderRole: "Founder & CTO",
    founderBio: "Rizve leads engineering at VevKraft: accessible websites and applications, AI and image processing, cloud, networks, IT support and data centre engineering. Rizve scopes, builds and supports every software and infrastructure job personally.",
    photoAlt: "Portrait of Rizve Hasan",
    servicesHeading: "What we do",
    servicesCta: "Explore services",
    teamHeading: "The team",
    ctaHeading: "Have something that needs fixing, building or inspecting?",
    ctaText: "Tell us what you need. We usually reply within one business day.",
    droneLead: {
      role: "Head of Drone Department & Drone Pilot",
      bio: "Atiqur leads VevKraft's drone services: planning, flying and delivering every thermal and RGB inspection and every FPV film, with safety and Norwegian drone rules built into each mission.",
      photoAlt: "Portrait of Atiqur Rahman",
    },
  },
  contact: {
    eyebrow: "Contact",
    heading: "Tell me what you're building.",
    sub: "Whether it's a new web application, an accessibility audit or ongoing engineering capacity, reach out directly. I respond personally, usually within one business day.",
    labels: { phone: "Phone", email: "Email", address: "Address" },
    form: {
      heading: "Send a message",
      name: "Name",
      email: "Email",
      company: "Company",
      optional: "optional",
      message: "What can I help with?",
      submit: "Send message",
      sending: "Sending…",
      success: "Thanks, your message is on its way. I'll get back to you, usually within one business day.",
      error: "Something went wrong and the message wasn't sent. Please try again, or call me at",
    },
  },
  seo: {
    homeTitle: "VevKraft (Vev-Kraft) | IT Support, Data Centre, Drone Inspection & Web Development in Oslo",
    homeDescription:
      "VevKraft (Vev-Kraft) is an Oslo-based software consultancy for Norwegian businesses: accessible web development, AI and image processing, cloud migration, IT consultancy & training, network & IT support, hardware lifecycle engineering, and drone inspection and FPV video.",
  },
  footer: { rights: "© {year} VEVKRAFT BY HASAN, Oslo, Norway.", backToTop: "Back to top",
    clientsHeading: "Clients",
    contactHeading: "Contact",
    address: "Oslo, Norway",
    orgNumber: "Org. no.",
    servicesHeading: "Services",
  },
  servicePage: {
    allServices: "All services",
    includesHeading: "What's included",
    priceHeading: "Want the best price in town?",
    priceText: "Tell me what you need and I'll send you a quote that fits your budget. No obligation.",
    contactCta: "Send a message",
    orCall: "Or call",
    otherServices: "Other services",
    pilotHeading: "Your drone pilot",
  },
};

const no: Dictionary = {
  nav: { home: "Hjem", services: "Tjenester", about: "Om oss", contact: "Kontakt" },
  hero: {
    eyebrow: "IT-støtte · Datasenter · Droneinspeksjon",
    headline: "Ingeniøren bak IT-en din, rackene dine og taket ditt.",
    sub: "VevKraft støtter små bedrifter, datasenteroperatører og eiendomseiere over hele Norge, med daglig IT-støtte, dyktige hender på datasentergulvet, og termiske droneinspeksjoner som blir til tydelige rapporter du kan handle på. Én kontaktperson, fra første samtale til ferdig rapport.",
    ctaPrimary: "Bestill støtte",
    ctaSecondary: "Se tjenester",
    highlights: [
      "På stedet i Oslo, Bærum og Nordfjord",
      "Fjernstøtte i hele Norge",
      "Hvert oppdrag dokumentert",
    ],
    trustedBy: "Tillit fra",
    carouselLabel: "Hva VevKraft bygger",
    slides: [
      "Nettverk og datasenter: to serverrack, et kart over kontornettverket og en dokumentert jobbrapport",
      "Bildebehandling: et termisk dronebilde av solcellepaneler med oppdagede varmepunkter og en inspeksjonsrapport",
      "Webutvikling: en nettside i nettleseren, koden bak og mobilversjonen",
      "Tilgjengelighet: et skjema med tastaturfokus, en kontrastsjekk og full tilgjengelighetsscore",
      "Skymigrering: en gammel server flyttet til AWS-skyen, nå i drift",
      "KI-integrasjon: en chatassistent koblet til e-post, kalender, dokumenter og data",
    ],
    showSlide: "Vis illustrasjon",
  },
  groups: {
    eyebrow: "Tjenester",
    heading: "Tre fagområder, én kontaktperson.",
    sub: "Fra programvaren kundene dine bruker, til nettverket og rackene den kjører på, til taket over, alt håndtert av folk som gjør jobben selv.",
    items: [
      {
        label: "Utvikling",
        title: "Programvare som fungerer for alle",
        text: "Tilgjengelige nettsider og webapplikasjoner bygget etter WCAG 2.0 AA, KI-løsninger som gjør bilder og data om til beslutninger, og skymigreringer planlagt med tilbakerullingspunkter og kostnadskontroll. Bygget, testet og dokumentert av ingeniøren du snakker med.",
        imageAlt: "En nettside i nettleseren, koden bak og mobilversjonen",
      },
      {
        label: "Nettverk, IT-støtte og datasenter",
        title: "Infrastruktur som holder seg oppe",
        text: "Daglig IT-støtte for kontorer, sikre nettverk og dyktige hender på datasentergulvet: rackmontering, kabling, utskifting av maskinvare og feilsøking, på stedet i Oslo, Bærum og Nordfjord eller eksternt i hele Norge. Hvert oppdrag dokumenteres, så du alltid vet hva som er endret.",
        imageAlt: "To serverrack, et kart over kontornettverket og en dokumentert jobbrapport",
      },
      {
        label: "Drone",
        title: "Inspeksjon og film fra luften",
        text: "Termiske og visuelle droneinspeksjoner av solcellepaneler, tak og fasader, levert som tydelige rapporter der hvert funn er stedfestet, pluss filmatiske FPV-gjennomflyvninger for restauranter, lokaler og eiendommer. Flys etter norske droneregler av vår leder for droneavdelingen.",
        imageAlt: "Et termisk dronebilde av solcellepaneler med oppdagede varmepunkter og en inspeksjonsrapport",
      },
    ],
  },
  services: {
    eyebrow: "Tjenester",
    heading: "Én kontaktperson. Fullt ansvar, hele veien.",
    sub: "Alt en voksende SMB trenger fra en digital partner, uten kostnadene ved å ansette, lede eller koordinere et byrå.",
    cta: "Se detaljer",
    items: [
      {
        slug: "accessible-web-development",
        title: "Tilgjengelig webutvikling",
        short: "Nettsider og webapplikasjoner med tilgjengelighet innebygd fra start, pluss revisjon og utbedring av nettstedene du allerede driver.",
        long: "Tilgjengelighet bygges inn i markup, komponenter og tastaturnavigasjon fra første commit, ikke som en etterhåndsjustering før lansering. Alle prosjekter testes mot WCAG 2.0 nivå AA, kravet likestillings- og diskrimineringsloven stiller til offentlig rettede digitale tjenester i Norge, uavhengig av virksomhetens størrelse. For nettsteder du allerede driver, reviderer jeg mot de faktiske suksesskriteriene og hvordan hjelpemiddelteknologi oppfører seg, retter det som svikter, og re-tester og dokumenterer samsvar i stedet for bare å hevde det, en metode som kommer fra masteroppgaven min innen digital tilgjengelighet, gjennomført i samarbeid med Simula.",
        includes: [
          "Nye nettsider og webapplikasjoner bygget etter WCAG 2.0 AA",
          "Tilgjengelig markup, komponenter og tastaturnavigasjon fra første commit",
          "Tilgjengelighetsrevisjon av eksisterende nettsteder og applikasjoner",
          "Utbedring, re-testing og dokumentert samsvar",
          "Én kontaktperson fra første samtale til lansering",
        ],
      },
      {
        slug: "ai-image-processing",
        title: "KI og bildebehandling",
        short: "Automatisert analyse av drone-, termisk- og inspeksjonsbilder, med rapporteringen bygget rundt den.",
        long: "Driftsdata (dronefilmer, termiske bilder, inspeksjonsfoto) kommer inn raskere enn et lite team kan gå gjennom manuelt. Jeg bygger innhenting, automatisert analyse og rapportering som gjør dataene til noe man kan handle på raskt, med den endelige vurderingen alltid liggende hos et menneske. Dette er anvendt ingeniørarbeid på eksisterende modeller, ikke forskning for forskningens skyld.",
        includes: [
          "Innhenting av drone-, termisk- og inspeksjonsbilder",
          "Automatisert analyse bygget på velprøvde, eksisterende modeller",
          "Rapporter teamet ditt kan handle raskt på",
          "Et menneske tar alltid den endelige beslutningen",
          "Først en pilot, deretter løpende behandling når den har vist sin verdi",
        ],
      },
      {
        slug: "cloud-migration",
        title: "Skymigrering",
        short: "Flytting av servere, applikasjoner og data til skyen, planlagt, testet og kostnadskontrollert, med løpende drift etterpå.",
        long: "Å flytte til skyen bør senke kostnad og risiko, ikke øke dem. Jeg kartlegger hva du kjører i dag, planlegger migreringen med tydelige tilbakerullingspunkter, og flytter servere, applikasjoner og data over med minimal nedetid, og tilpasser deretter oppsettet slik at månedsregningen samsvarer med faktisk bruk. Etterpå kan jeg holde alt vedlikeholdt, overvåket og sikkert under en månedlig avtale, slik at du aldri sitter igjen med infrastruktur ingen i staben forstår.",
        includes: [
          "Kartlegging av dagens systemer, avhengigheter og kostnader",
          "En migreringsplan med testede tilbakerullingspunkter",
          "Flytting av servere, applikasjoner og data med minimal nedetid",
          "Riktig dimensjonering og løpende kostnadskontroll i skyen",
          "Valgfri månedlig drift: overvåking, sikkerhetsoppdateringer og vedlikehold",
        ],
      },
      {
        slug: "it-consultancy-training",
        title: "IT-rådgivning og opplæring",
        short: "Uavhengig rådgivning om teknologivalg, og praktisk opplæring som gjør teamet ditt selvstendig.",
        long: "Rådgivning om teknologivalg (arkitekturgjennomgang, leverandør- og innkjøpsforslag, kostnadsvurdering i skyen) for virksomheter uten intern kompetanse til å vurdere dem. I tillegg praktisk opplæring i tilgjengelighet for kundens utviklere og innholdsredaktører, slik at samsvaret overlever neste lansering, ikke bare den jeg reviderte.",
        includes: [
          "Gjennomgang av arkitektur og systemer",
          "Vurdering av leverandør- og innkjøpsforslag",
          "Kostnadsvurdering i skyen",
          "Opplæring i tilgjengelighet for utviklere og innholdsredaktører",
          "Rådgivning per time eller gjennomganger til fastpris",
        ],
      },
      {
        slug: "network-it-support",
        title: "Nettverk og IT-støtte",
        short: "Stabile nettverk, praktisk IT-støtte og ingeniørstøtte for datasentre, satt opp riktig, holdt sikkert og fikset raskt.",
        long: "Små bedrifter har sjelden noen ansatt som har ansvar for nettverket, PC-ene og brukerkontoene, helt til noe slutter å virke. Jeg setter opp kontornettverk som bare fungerer: Wi-Fi som dekker hele lokalet, rutere, svitsjer og brannmurer konfigurert på en sikker måte, og et eget gjestenett. Jeg setter opp og følger opp PC-er, skrivere og brukerkontoer, administrerer Microsoft 365 eller Google Workspace, og på plass kommer sikkerhetskopiering, oppdateringer og tofaktorinnlogging, slik at en mistet PC eller en phishing-e-post ikke blir en krise. Når noe går galt, ringer du én person som allerede kjenner oppsettet ditt, eksternt eller på stedet i Oslo, med løpende støtte tilgjengelig gjennom en månedlig avtale. For bedrifter med eget serverrom eller utstyr i et datasenter tilbyr jeg også ingeniørstøtte for datasentre: rackmontering og kabling, installasjon og utskifting av maskinvare, og praktisk feilsøking.",
        includes: [
          "Oppsett av kontornettverk: Wi-Fi, rutere, svitsjer og brannmurer",
          "Sikkert gjestenett, adskilt fra bedriftsnettverket",
          "Oppsett av PC-er, skrivere og brukerkontoer",
          "Administrasjon av Microsoft 365 og Google Workspace",
          "Sikkerhetskopiering, oppdateringer og tofaktorinnlogging",
          "Ingeniørstøtte for datasentre: rackmontering, kabling, installasjon av maskinvare og feilsøking",
          "Fjernstøtte og støtte på stedet i Oslo, med valgfri månedlig støtteavtale",
        ],
      },
      {
        slug: "hardware-lifecycle",
        title: "Livssyklushåndtering av maskinvare",
        short: "Ytelsestesting, sikker sletting, ombygging og oppussing, utstyret holder lenger i drift.",
        long: "Enkelte virksomheter bytter ut maskinvare etter en fast syklus i stedet for reelt behov. Jeg tester og diagnostiserer hva som faktisk svikter, sletter og bygger om maskiner sikkert for videre bruk, og pusser opp utrangert utstyr slik at det forblir nyttig i stedet for å bli avfall, som kutter både kostnad og innebygd karbonavtrykk.",
        includes: [
          "Ytelsestesting og diagnostikk av eksisterende utstyr",
          "Sikker sletting av data før gjenbruk eller avhending",
          "Ombygging for ny bruk i virksomheten",
          "Oppussing av utrangert utstyr",
          "Lavere maskinvarekostnader og mindre EE-avfall",
        ],
      },
      {
        slug: "drone-inspection",
        title: "Droneinspeksjon (termisk og RGB)",
        short: "Termisk og høyoppløselig visuell droneinspeksjon av solcellepaneler, tak, fasader og konstruksjoner, feil avdekket fra luften, med en rapport du kan handle på.",
        long: "Én flyvning, to kameraer. Det termiske kameraet ser det øyet ikke ser: defekte solceller som blir varme, varme som lekker ut gjennom tak og vegger, fukt som har trengt inn og elektriske komponenter som overopphetes. RGB-kameraet tar skarpe nærbilder og video av tak, piper, fasader, tårn og bruer, uten stillas, lift eller noen som må klatre. Vi planlegger og flyr inspeksjonen etter norske droneregler, under riktige forhold for det vi ser etter, og leverer en kommentert rapport der hvert funn er merket med posisjon, slik at du vet nøyaktig hvor elektrikeren, taktekkeren eller håndverkeren skal. For større områder kan vi også lage ortofoto og 3D-modeller, og for store eller gjentakende inspeksjoner kan bildene mates inn i den automatiserte analysen fra tjenesten KI og bildebehandling.",
        includes: [
          "Termisk inspeksjon av solcellepaneler: varmepunkter, defekte celler og strenger",
          "Termografering av bygg og tak: varmetap, kuldebroer og fukt",
          "Visuell RGB-nærinspeksjon av tak, takrenner, piper, fasader, tårn og bruer",
          "Radiometriske varmebilder og høyoppløselige bilder og video",
          "En kommentert rapport med posisjonen til hvert funn",
          "Ortofoto, 3D-modeller og før-og-etter-dokumentasjon",
          "Flyvninger planlagt etter Luftfartstilsynets regler, inkludert luftromssjekk",
        ],
      },
      {
        slug: "fpv-video",
        title: "FPV-dronefilm",
        short: "Filmatiske FPV-gjennomflyvninger i ett opptak av restauranter, lokaler, kontorer og eiendommer, video som viser stedet slik en besøkende opplever det.",
        long: "En FPV-drone (first-person view) flyr jevnt gjennom døråpninger, forbi bord og langs korridorer i ett sammenhengende opptak, den typen video som får folk til å stoppe opp. Den passer for restauranter, kafeer, hoteller, kontorer, lokaler og eiendommer til salgs eller utleie. Vi planlegger ruten sammen med deg, flyr den, og leverer en redigert film med fargekorrigering og lisensiert musikk, klippet i formater for nettsiden, Instagram, TikTok og YouTube. Innendørs flyvninger planlegges med tanke på sikkerheten til gjester og ansatte, og utendørsopptak følger norske droneregler.",
        includes: [
          "Gjennomflyvninger i ett opptak av restauranter, lokaler, kontorer og eiendommer",
          "Ruten planlegges sammen med deg før opptaket",
          "Redigert film med fargekorrigering og lisensiert musikk",
          "Stående og liggende versjoner for nett og sosiale medier",
          "Trygg innendørs flyging rundt gjester og ansatte",
        ],
      },
    ],
  },
  why: {
    heading: "Hvorfor et lite team i stedet for en stor leverandør",
    items: [
      { title: "Direkte linje til ingeniøren", text: "Ingeniøren eller piloten som kartlegger oppdraget, er den som utfører det. Ingen kundesenter, ingen kundeansvarlige som videreformidler beskjeder." },
      { title: "Én partner, tre fagområder", text: "Programvare, nettverk og datasenterstøtte, og droneinspeksjon fra én leverandør som vet hvordan alt henger sammen." },
      { title: "På stedet når det trengs", text: "Til stede i Oslo, Bærum og Nordfjord, med fjernstøtte i hele Norge når et besøk ikke er nødvendig." },
      { title: "Standarder du kan sjekke", text: "Programvare bygget etter WCAG 2.0 AA, droneflyvninger innenfor norske regler, og en skriftlig rapport etter hvert oppdrag." },
    ],
  },
  how: {
    heading: "Slik jobber vi",
    steps: [
      { label: "1 · Prat", title: "Fortell oss hva du trenger", text: "Ring, send en melding eller bestill et besøk. Vi avklarer oppdraget, stedet og tidsplanen, og svarer vanligvis innen én virkedag." },
      { label: "2 · Utfør", title: "Riktig person på jobben", text: "Rizve tar programvare, IT og datasenterarbeid. Atiqur planlegger og flyr hvert droneoppdrag. Du har direkte kontakt med den som gjør jobben." },
      { label: "3 · Rapport", title: "Dokumentert og fulgt opp", text: "Hvert oppdrag avsluttes med en tydelig skriftlig rapport eller overlevering, og løpende støtte fortsetter gjennom en månedlig avtale hvis du ønsker det." },
    ],
  },
  meet: {
    heading: "Møt teamet",
    founderBio: "Rizve grunnla VevKraft og tar seg av programvare, nettverk, IT-støtte og datasenterarbeid, fra første samtale til ferdig overlevering, med hvert oppdrag dokumentert og bygget for å vare.",
    droneBio: "Atiqur leder droneavdelingen, planlegger og flyr hver termiske og visuelle inspeksjon og hvert FPV-opptak, og leverer rapporten etterpå.",
    founderChips: ["Master i informatikk, UiO", "AWS-sertifisert", "WCAG 2.0 AA", "Datasenterarbeid"],
    droneChips: ["Termisk inspeksjon", "RGB-inspeksjon", "FPV-film", "Norske droneregler"],
    websiteLabel: "Nettside",
    emailLabel: "E-post",
    more: "Mer om oss",
    newTab: "åpnes i en ny fane",
  },
  faq: {
    eyebrow: "Ofte stilte spørsmål",
    heading: "Spørsmål verdt å besvare på forhånd.",
    items: [
      {
        q: "Hvilke områder dekker dere?",
        a: "Arbeid på stedet i hele Oslo og Bærum, og i Nordfjord og resten av Vestlandet. Fjernstøtte for IT er tilgjengelig i hele landet, og reiser til andre steder kan avtales per oppdrag.",
      },
      {
        q: "Hvordan fungerer en månedlig støtteavtale?",
        a: "En fast månedspris dekker brukerstøtte, oppdateringer, enhetsadministrasjon og et avtalt antall timer på stedet. Vil du heller betale etter bruk? Timebasert støtte er også tilgjengelig.",
      },
      {
        q: "Kan dere stille med en ingeniør til datasenteret vårt?",
        a: "Ja, per sak, per dag eller på en lengre kontrakt. Vi følger stedets rutiner for adgang, sikkerhet og endringshåndtering, og dokumenterer hver oppgave.",
      },
      {
        q: "Er det lovlig å fly drone nær bygninger?",
        a: "Ja, når flyvningen er planlagt innenfor norske droneregler. Vi vurderer luftrommet, innhenter nødvendige tillatelser (for eksempel nær flyplasser) og varsler naboer der det kreves.",
      },
      {
        q: "Hva får jeg etter en droneinspeksjon?",
        a: "En rapport der funnene er markert og prioritert, pluss hele bildesettet. Termiske mosaikker, ortofoto og 3D-modeller kan legges til ved behov.",
      },
      {
        q: "Må nettsiden min oppfylle krav til universell utforming?",
        a: "De fleste norske virksomheter med nettsider eller apper rettet mot allmennheten må oppfylle WCAG 2.0 AA etter likestillings- og diskrimineringsloven. Vi reviderer eksisterende nettsteder mot de faktiske suksesskriteriene, retter det som svikter og dokumenterer samsvar.",
      },
      {
        q: "Kan dere rette tilgjengeligheten på et nettsted noen andre har laget?",
        a: "Ja. Vi tester med tastatur og skjermleser i tillegg til automatiske verktøy, retter feilene i den eksisterende koden eller publiseringsløsningen, og re-tester før du får en skriftlig rapport over hva som nå er i samsvar.",
      },
    ],
  },
  about: {
    eyebrow: "Om oss",
    heading: "Et lite team i Oslo for IT-en, infrastrukturen og inspeksjonene dine.",
    intro: "VevKraft er et ingeniørselskap i Oslo som støtter små bedrifter, datasenteroperatører og eiendomseiere over hele Norge. Vi bygger tilgjengelig programvare, holder nettverk og IT i drift, stiller med dyktige hender på datasentergulvet, og inspiserer tak og solcellepaneler med drone.",
    intro2: "VevKraft ble grunnlagt av Rizve Hasan (master i informatikk: programmering og systemarkitektur fra Universitetet i Oslo, og AWS Certified Cloud Practitioner) og er bygget rundt et lite kjerneteam og et nettverk av erfarne frilansere vi henter inn når et oppdrag krever det, med én kontaktperson fra første samtale til ferdig rapport.",
    factsHeading: "Kort fortalt",
    facts: [
      { label: "Base", value: "Oslo, Norge" },
      { label: "På stedet", value: "Oslo, Bærum og Nordfjord" },
      { label: "Fjernstøtte", value: "Hele Norge" },
      { label: "Fagområder", value: "Utvikling · Nettverk, IT og datasenter · Drone" },
      { label: "Org.nr.", value: "838 166 172" },
    ],
    ambitionHeading: "Slik jobber vi",
    ambition: [
      {
        title: "Snakk med de som gjør jobben",
        text: "Du snakker direkte med ingeniøren eller piloten som utfører oppdraget. Ingen kundeansvarlige, ingen overleveringer, ingen beskjeder som går tapt underveis.",
      },
      {
        title: "Hvert oppdrag dokumentert",
        text: "Endringslogger, merket kabling og inspeksjonsrapporter der hvert funn er stedfestet. Du vet alltid hva som er gjort og hvorfor.",
      },
      {
        title: "Sikkerhet og standarder først",
        text: "Vi følger hvert anleggs rutiner for adgang og endringer, flyr innenfor norske droneregler, og bygger programvare etter WCAG 2.0 AA.",
      },
      {
        title: "Bygget for det lange løp",
        text: "Månedlige avtaler, maskinvare som holdes lenger i drift, og et selskap i vekst i Norge som har tenkt å bli her.",
      },
    ],
    cta: "Ta kontakt",
    founderRole: "Grunnlegger og CTO",
    founderBio: "Rizve leder ingeniørarbeidet i VevKraft: tilgjengelige nettsider og applikasjoner, KI og bildebehandling, sky, nettverk, IT-støtte og datasenterarbeid. Rizve kartlegger, bygger og følger opp hvert programvare- og infrastrukturoppdrag personlig.",
    photoAlt: "Portrett av Rizve Hasan",
    servicesHeading: "Hva vi gjør",
    servicesCta: "Se tjenestene",
    teamHeading: "Teamet",
    ctaHeading: "Har du noe som må fikses, bygges eller inspiseres?",
    ctaText: "Fortell oss hva du trenger. Vi svarer vanligvis innen én virkedag.",
    droneLead: {
      role: "Leder for droneavdelingen og dronepilot",
      bio: "Atiqur leder VevKrafts dronetjenester: planlegging, flyging og levering av hver termiske og visuelle inspeksjon og hver FPV-film, med sikkerhet og norske droneregler bygget inn i hvert oppdrag.",
      photoAlt: "Portrett av Atiqur Rahman",
    },
  },
  contact: {
    eyebrow: "Kontakt",
    heading: "Fortell meg hva du bygger.",
    sub: "Enten det er en ny webapplikasjon, en tilgjengelighetsrevisjon eller løpende ingeniørkapasitet, ta direkte kontakt. Jeg svarer personlig, vanligvis innen én virkedag.",
    labels: { phone: "Telefon", email: "E-post", address: "Adresse" },
    form: {
      heading: "Send en melding",
      name: "Navn",
      email: "E-post",
      company: "Bedrift",
      optional: "valgfritt",
      message: "Hva kan jeg hjelpe med?",
      submit: "Send melding",
      sending: "Sender…",
      success: "Takk, meldingen din er sendt. Jeg svarer deg, vanligvis innen én virkedag.",
      error: "Noe gikk galt, og meldingen ble ikke sendt. Prøv igjen, eller ring meg på",
    },
  },
  seo: {
    homeTitle: "VevKraft (Vev-Kraft) | IT-støtte, datasenter, droneinspeksjon og webutvikling i Oslo",
    homeDescription:
      "VevKraft (Vev-Kraft) er et konsulentselskap i Oslo for norske bedrifter: tilgjengelig webutvikling, KI og bildebehandling, skymigrering, IT-rådgivning og opplæring, nettverk og IT-støtte, livssyklushåndtering av maskinvare, samt droneinspeksjon og FPV-film.",
  },
  footer: { rights: "© {year} VEVKRAFT BY HASAN, Oslo, Norge.", backToTop: "Til toppen",
    clientsHeading: "Kunder",
    contactHeading: "Kontakt",
    address: "Oslo, Norge",
    orgNumber: "Org.nr.",
    servicesHeading: "Tjenester",
  },
  servicePage: {
    allServices: "Alle tjenester",
    includesHeading: "Dette er inkludert",
    priceHeading: "Vil du ha byens beste pris?",
    priceText: "Fortell meg hva du trenger, så sender jeg deg et tilbud som passer budsjettet ditt. Helt uforpliktende.",
    contactCta: "Send en melding",
    orCall: "Eller ring",
    otherServices: "Andre tjenester",
    pilotHeading: "Din dronepilot",
  },
};

const bn: Dictionary = {
  nav: { home: "হোম", services: "সেবাসমূহ", about: "পরিচিতি", contact: "যোগাযোগ" },
  hero: {
    eyebrow: "আইটি সাপোর্ট · ডেটা সেন্টার · ড্রোন ইন্সপেকশন",
    headline: "আপনার আইটি, আপনার র‍্যাক আর আপনার ছাদের পেছনের ইঞ্জিনিয়ার।",
    sub: "ভেভক্রাফট নরওয়ে জুড়ে ছোট ব্যবসা, ডেটা সেন্টার অপারেটর ও সম্পত্তির মালিকদের সহায়তা করে, দৈনন্দিন আইটি সাপোর্ট, ডেটা হলে দক্ষ হাতে কাজ, এবং থার্মাল ড্রোন ইন্সপেকশন যা স্পষ্ট ও কাজে লাগানোর মতো রিপোর্টে পরিণত হয়। প্রথম কল থেকে চূড়ান্ত রিপোর্ট পর্যন্ত একজনই যোগাযোগকারী।",
    ctaPrimary: "সাপোর্ট বুক করুন",
    ctaSecondary: "সেবাসমূহ দেখুন",
    highlights: [
      "অসলো, বেরুম ও নুরফিয়োর্ডে সরাসরি",
      "সারা দেশে রিমোট সাপোর্ট",
      "প্রতিটি কাজ নথিভুক্ত",
    ],
    trustedBy: "যাদের আস্থা পেয়েছি",
    carouselLabel: "ভেভক্রাফট যা তৈরি করে",
    slides: [
      "নেটওয়ার্ক ও ডেটা সেন্টার: দুটি সার্ভার র‍্যাক, অফিস নেটওয়ার্কের মানচিত্র ও একটি নথিভুক্ত কাজের রিপোর্ট",
      "ইমেজ প্রসেসিং: সোলার প্যানেলের থার্মাল ড্রোন ছবি, শনাক্ত হটস্পট ও একটি পরিদর্শন রিপোর্ট",
      "ওয়েব ডেভেলপমেন্ট: ব্রাউজারে একটি ওয়েবসাইট, তার কোড ও মোবাইল সংস্করণ",
      "অ্যাক্সেসিবিলিটি: কীবোর্ড-ফোকাসড ফর্ম, কনট্রাস্ট পরীক্ষা ও পূর্ণ অ্যাক্সেসিবিলিটি স্কোর",
      "ক্লাউড মাইগ্রেশন: একটি পুরনো সার্ভার AWS ক্লাউডে স্থানান্তরিত, এখন সচল",
      "এআই ইন্টিগ্রেশন: ইমেইল, ক্যালেন্ডার, ডকুমেন্ট ও ডেটার সাথে যুক্ত একটি চ্যাট সহকারী",
    ],
    showSlide: "চিত্র দেখান",
  },
  groups: {
    eyebrow: "সেবাসমূহ",
    heading: "তিনটি বিভাগ, একজন যোগাযোগকারী।",
    sub: "আপনার গ্রাহকরা যে সফটওয়্যার ব্যবহার করেন, যে নেটওয়ার্ক ও র‍্যাকে তা চলে, আর তার উপরের ছাদ, সবকিছু সামলান এমন মানুষেরা যারা নিজেরাই কাজটি করেন।",
    items: [
      {
        label: "ডেভেলপমেন্ট",
        title: "সবার জন্য কার্যকর সফটওয়্যার",
        text: "WCAG 2.0 AA অনুযায়ী তৈরি অ্যাক্সেসিবল ওয়েবসাইট ও ওয়েব অ্যাপ্লিকেশন, ছবি ও ডেটাকে সিদ্ধান্তে রূপান্তরকারী এআই পাইপলাইন, এবং রোলব্যাক পয়েন্ট ও খরচ নিয়ন্ত্রণসহ পরিকল্পিত ক্লাউড মাইগ্রেশন। যে ইঞ্জিনিয়ারের সাথে কথা বলেন, তিনিই তৈরি, পরীক্ষা ও নথিভুক্ত করেন।",
        imageAlt: "ব্রাউজারে একটি ওয়েবসাইট, এর কোড ও মোবাইল সংস্করণ",
      },
      {
        label: "নেটওয়ার্ক, আইটি সাপোর্ট ও ডেটা সেন্টার",
        title: "সবসময় সচল অবকাঠামো",
        text: "অফিসের দৈনন্দিন আইটি সাপোর্ট, নিরাপদ নেটওয়ার্ক, এবং ডেটা হলে দক্ষ হাতে কাজ: র‍্যাকিং, ক্যাবলিং, হার্ডওয়্যার পরিবর্তন ও সমস্যা সমাধান, অসলো, বেরুম ও নুরফিয়োর্ডে সরাসরি অথবা সারা নরওয়েতে রিমোট। প্রতিটি কাজ নথিভুক্ত, তাই আপনি সবসময় জানেন কী পরিবর্তন হয়েছে।",
        imageAlt: "দুটি সার্ভার র‍্যাক, অফিস নেটওয়ার্কের মানচিত্র ও একটি নথিভুক্ত কাজের রিপোর্ট",
      },
      {
        label: "ড্রোন",
        title: "আকাশ থেকে ইন্সপেকশন ও ভিডিও",
        text: "সোলার প্যানেল, ছাদ ও ফাসাদের থার্মাল ও আরজিবি ড্রোন ইন্সপেকশন, প্রতিটি সমস্যার অবস্থানসহ স্পষ্ট রিপোর্ট আকারে, সাথে রেস্টুরেন্ট, ভেন্যু ও প্রপার্টির সিনেমাটিক এফপিভি ফ্লাই-থ্রু। আমাদের ড্রোন বিভাগের প্রধান নরওয়ের ড্রোন নিয়ম মেনে ফ্লাইট পরিচালনা করেন।",
        imageAlt: "সোলার প্যানেলের থার্মাল ড্রোন ছবি, শনাক্ত হটস্পট ও একটি ইন্সপেকশন রিপোর্ট",
      },
    ],
  },
  services: {
    eyebrow: "সেবাসমূহ",
    heading: "একজন যোগাযোগকারী। সম্পূর্ণ দায়বদ্ধতা।",
    sub: "একটি ক্রমবর্ধমান এসএমই-র জন্য একজন ডিজিটাল অংশীদারের কাছ থেকে প্রয়োজনীয় সবকিছু, এজেন্সি নিয়োগ, পরিচালনা বা সমন্বয়ের বাড়তি খরচ ছাড়াই।",
    cta: "বিস্তারিত দেখুন",
    items: [
      {
        slug: "accessible-web-development",
        title: "অ্যাক্সেসিবল ওয়েব ডেভেলপমেন্ট",
        short: "শুরু থেকেই অ্যাক্সেসিবিলিটি সংযুক্ত করে তৈরি ওয়েবসাইট ও ওয়েব অ্যাপ্লিকেশন, সাথে আপনার বিদ্যমান সাইটের অডিট ও সংশোধন।",
        long: "প্রথম কমিট থেকেই মার্কআপ, কম্পোনেন্ট ও কীবোর্ড আচরণে অ্যাক্সেসিবিলিটি অন্তর্ভুক্ত করা হয়, লঞ্চের আগে শেষ মুহূর্তে যোগ করা হয় না। প্রতিটি প্রজেক্ট WCAG 2.0 লেভেল AA অনুযায়ী পরীক্ষিত হয়, নরওয়ের সমতা ও বৈষম্য-বিরোধী আইন অনুযায়ী জনসাধারণের জন্য তৈরি ডিজিটাল সেবার ক্ষেত্রে প্রতিষ্ঠানের আকার নির্বিশেষে এই মান প্রযোজ্য। আপনার বিদ্যমান সাইটের ক্ষেত্রে, আমি প্রকৃত সাফল্যের মানদণ্ড ও সহায়ক প্রযুক্তির আচরণ অনুযায়ী অডিট করি, ত্রুটি সংশোধন করি, তারপর কেবল দাবি না করে পুনঃপরীক্ষা ও নথিভুক্ত করি, এই পদ্ধতি এসেছে সিমুলার সহযোগিতায় সম্পন্ন ডিজিটাল অ্যাক্সেসিবিলিটি নিয়ে আমার মাস্টার্স থিসিসের গবেষণা থেকে।",
        includes: [
          "WCAG 2.0 AA অনুযায়ী নতুন ওয়েবসাইট ও ওয়েব অ্যাপ্লিকেশন",
          "প্রথম কমিট থেকেই অ্যাক্সেসিবল মার্কআপ, কম্পোনেন্ট ও কীবোর্ড আচরণ",
          "বিদ্যমান সাইট ও অ্যাপ্লিকেশনের অ্যাক্সেসিবিলিটি অডিট",
          "সংশোধন, পুনঃপরীক্ষা ও নথিভুক্ত সম্মতি",
          "প্রথম আলোচনা থেকে লঞ্চ পর্যন্ত একজনই যোগাযোগকারী",
        ],
      },
      {
        slug: "ai-image-processing",
        title: "এআই ও ইমেজ প্রসেসিং",
        short: "ড্রোন, থার্মাল ও ইন্সপেকশন ছবির স্বয়ংক্রিয় বিশ্লেষণ, তার চারপাশে গড়া রিপোর্টিং সহ।",
        long: "অপারেশনাল ডেটা (ড্রোন ফুটেজ, থার্মাল ইমেজ, ইন্সপেকশন ছবি) একটি ছোট দল হাতে পর্যালোচনা করতে পারার চেয়ে দ্রুত আসে। আমি এমন ইনজেশন, স্বয়ংক্রিয় বিশ্লেষণ ও রিপোর্টিং পাইপলাইন তৈরি করি যা এটিকে এমন কিছুতে পরিণত করে যার উপর দ্রুত পদক্ষেপ নেওয়া যায়, চূড়ান্ত সিদ্ধান্ত সবসময় মানুষের হাতে রেখে। এটি বিদ্যমান মডেলের উপর প্রায়োগিক প্রকৌশল, নিজের স্বার্থে গবেষণা নয়।",
        includes: [
          "ড্রোন, থার্মাল ও ইন্সপেকশন ছবি সংগ্রহ",
          "প্রমাণিত, বিদ্যমান মডেলের উপর ভিত্তি করে স্বয়ংক্রিয় বিশ্লেষণ",
          "এমন রিপোর্ট যার উপর আপনার টিম দ্রুত পদক্ষেপ নিতে পারে",
          "চূড়ান্ত সিদ্ধান্তে সবসময় একজন মানুষ",
          "প্রথমে একটি পাইলট, কার্যকারিতা প্রমাণের পর চলমান প্রসেসিং",
        ],
      },
      {
        slug: "cloud-migration",
        title: "ক্লাউড মাইগ্রেশন",
        short: "সার্ভার, অ্যাপ্লিকেশন ও ডেটা ক্লাউডে স্থানান্তর, পরিকল্পিত, পরীক্ষিত ও খরচ-নিয়ন্ত্রিত, পরবর্তীতে চলমান অপারেশন সহ।",
        long: "ক্লাউডে যাওয়া খরচ ও ঝুঁকি কমানোর জন্য, বাড়ানোর জন্য নয়। আমি আপনার বর্তমান সিস্টেম মূল্যায়ন করি, স্পষ্ট রোলব্যাক পয়েন্ট সহ মাইগ্রেশনের পরিকল্পনা করি, এবং ন্যূনতম ডাউনটাইমে সার্ভার, অ্যাপ্লিকেশন ও ডেটা স্থানান্তর করি, তারপর সেটআপ এমনভাবে সাজাই যাতে মাসিক বিল প্রকৃত ব্যবহারের সাথে মেলে। এরপর একটি মাসিক চুক্তির অধীনে সবকিছু রক্ষণাবেক্ষণ, পর্যবেক্ষণ ও সুরক্ষিত রাখতে পারি, যাতে আপনাকে কখনো এমন অবকাঠামো নিয়ে পড়ে থাকতে না হয় যা আপনার কর্মীদের কেউ বোঝেন না।",
        includes: [
          "বর্তমান সিস্টেম, নির্ভরতা ও খরচের মূল্যায়ন",
          "পরীক্ষিত রোলব্যাক পয়েন্ট সহ মাইগ্রেশন পরিকল্পনা",
          "ন্যূনতম ডাউনটাইমে সার্ভার, অ্যাপ্লিকেশন ও ডেটা স্থানান্তর",
          "সঠিক আকার নির্ধারণ ও চলমান ক্লাউড খরচ নিয়ন্ত্রণ",
          "ঐচ্ছিক মাসিক অপারেশন: পর্যবেক্ষণ, নিরাপত্তা আপডেট ও রক্ষণাবেক্ষণ",
        ],
      },
      {
        slug: "it-consultancy-training",
        title: "আইটি কনসালটেন্সি ও প্রশিক্ষণ",
        short: "প্রযুক্তিগত সিদ্ধান্তে স্বাধীন পরামর্শ, এবং ব্যবহারিক প্রশিক্ষণ যা আপনার টিমকে স্বনির্ভর রাখে।",
        long: "যেসব প্রতিষ্ঠানের অভ্যন্তরীণ দক্ষতা নেই, তাদের জন্য প্রযুক্তিগত সিদ্ধান্ত সম্পর্কে পরামর্শ: আর্কিটেকচার রিভিউ, সরবরাহকারী ও প্রকিউরমেন্ট প্রস্তাব, ক্লাউড খরচ মূল্যায়ন। সাথে, ক্লায়েন্টের ডেভেলপার ও কনটেন্ট এডিটরদের জন্য ব্যবহারিক অ্যাক্সেসিবিলিটি প্রশিক্ষণ, যাতে সম্মতি শুধু যে সংস্করণ অডিট করা হয়েছে তাতেই নয়, পরবর্তী রিলিজেও টিকে থাকে।",
        includes: [
          "আর্কিটেকচার ও সিস্টেম রিভিউ",
          "সরবরাহকারী ও প্রকিউরমেন্ট প্রস্তাবের মূল্যায়ন",
          "ক্লাউড খরচ মূল্যায়ন",
          "ডেভেলপার ও কনটেন্ট এডিটরদের জন্য অ্যাক্সেসিবিলিটি প্রশিক্ষণ",
          "ঘণ্টাভিত্তিক পরামর্শ বা নির্দিষ্ট পরিধির রিভিউ",
        ],
      },
      {
        slug: "network-it-support",
        title: "নেটওয়ার্ক ও আইটি সাপোর্ট",
        short: "নির্ভরযোগ্য নেটওয়ার্ক, হাতে-কলমে আইটি সাপোর্ট ও ডেটা সেন্টার ইঞ্জিনিয়ারিং সাপোর্ট, সঠিকভাবে সেটআপ, সুরক্ষিত ও দ্রুত সমাধান।",
        long: "ছোট ব্যবসায় সাধারণত নেটওয়ার্ক, ল্যাপটপ ও অ্যাকাউন্ট দেখাশোনার জন্য আলাদা কেউ থাকে না, যতক্ষণ না কিছু নষ্ট হয়। আমি এমন অফিস নেটওয়ার্ক সেটআপ করি যা নির্বিঘ্নে চলে: পুরো জায়গা জুড়ে ওয়াই-ফাই, নিরাপদভাবে কনফিগার করা রাউটার, সুইচ ও ফায়ারওয়াল, এবং আলাদা অতিথি নেটওয়ার্ক। আমি কম্পিউটার, প্রিন্টার ও ইউজার অ্যাকাউন্ট সেটআপ ও দেখাশোনা করি, মাইক্রোসফট ৩৬৫ বা গুগল ওয়ার্কস্পেস পরিচালনা করি, এবং ব্যাকআপ, আপডেট ও টু-ফ্যাক্টর সাইন-ইন চালু করি, যাতে হারানো ল্যাপটপ বা ফিশিং ইমেইল সংকটে পরিণত না হয়। কিছু ভুল হলে আপনি এমন একজনকে ফোন করেন যিনি আপনার সেটআপ আগে থেকেই জানেন, দূর থেকে বা অসলোতে সরাসরি, মাসিক চুক্তির অধীনে চলমান সাপোর্টসহ। নিজস্ব সার্ভার রুম বা ডেটা সেন্টারে যন্ত্রপাতি আছে এমন ব্যবসার জন্য আমি ডেটা সেন্টার ইঞ্জিনিয়ারিং সাপোর্টও দিই: র‍্যাকিং ও ক্যাবলিং, হার্ডওয়্যার ইনস্টলেশন ও প্রতিস্থাপন, এবং সরাসরি সমস্যা সমাধান।",
        includes: [
          "অফিস নেটওয়ার্ক সেটআপ: ওয়াই-ফাই, রাউটার, সুইচ ও ফায়ারওয়াল",
          "ব্যবসার নেটওয়ার্ক থেকে আলাদা, নিরাপদ অতিথি ওয়াই-ফাই",
          "কম্পিউটার, প্রিন্টার ও ইউজার অ্যাকাউন্ট সেটআপ",
          "মাইক্রোসফট ৩৬৫ ও গুগল ওয়ার্কস্পেস পরিচালনা",
          "ব্যাকআপ, আপডেট ও টু-ফ্যাক্টর সাইন-ইন",
          "ডেটা সেন্টার ইঞ্জিনিয়ারিং সাপোর্ট: র‍্যাকিং, ক্যাবলিং, হার্ডওয়্যার ইনস্টলেশন ও সমস্যা সমাধান",
          "দূরবর্তী ও অসলোতে সরাসরি সাপোর্ট, ঐচ্ছিক মাসিক সাপোর্ট চুক্তিসহ",
        ],
      },
      {
        slug: "hardware-lifecycle",
        title: "হার্ডওয়্যার লাইফসাইকেল ইঞ্জিনিয়ারিং",
        short: "বেঞ্চমার্কিং, নিরাপদ ইরেজার, রিবিল্ড ও পুনর্নির্মাণ, যন্ত্রপাতিকে আরও বেশি সময় সচল রাখা।",
        long: "কিছু ব্যবসা প্রকৃত প্রয়োজনের বদলে নির্দিষ্ট সময়ান্তরে হার্ডওয়্যার প্রতিস্থাপন করে। আমি বেঞ্চমার্ক ও নির্ণয় করি প্রকৃতপক্ষে কী নষ্ট হচ্ছে, নিরাপদে ডেটা মুছে যন্ত্র পুনর্নির্মাণ করি পুনরায় ব্যবহারের জন্য, এবং অবসরপ্রাপ্ত যন্ত্রপাতি সংস্কার করি যাতে তা বর্জ্যে পরিণত না হয়ে কাজে লাগে, খরচ ও কার্বন পদচিহ্ন দুটোই কমিয়ে।",
        includes: [
          "বিদ্যমান যন্ত্রপাতির বেঞ্চমার্কিং ও সমস্যা নির্ণয়",
          "পুনঃব্যবহার বা নিষ্পত্তির আগে নিরাপদ ডেটা ইরেজার",
          "প্রতিষ্ঠানের ভেতরে পুনরায় ব্যবহারের জন্য রিবিল্ড",
          "অবসরপ্রাপ্ত যন্ত্রপাতির সংস্কার",
          "কম হার্ডওয়্যার খরচ ও কম ই-বর্জ্য",
        ],
      },
      {
        slug: "drone-inspection",
        title: "ড্রোন ইন্সপেকশন (থার্মাল ও আরজিবি)",
        short: "সোলার প্যানেল, ছাদ, ফাসাদ ও স্থাপনার থার্মাল ও উচ্চ-রেজোলিউশন ভিজ্যুয়াল ড্রোন ইন্সপেকশন, আকাশ থেকে সমস্যা শনাক্ত, সাথে কাজে লাগানোর মতো রিপোর্ট।",
        long: "একটি ফ্লাইট, দুটি ক্যামেরা। থার্মাল ক্যামেরা এমন জিনিস দেখে যা চোখে দেখা যায় না: ত্রুটিপূর্ণ সোলার সেল যা গরম হয়ে যায়, ছাদ ও দেয়াল দিয়ে বেরিয়ে যাওয়া তাপ, জমে থাকা আর্দ্রতা এবং অতিরিক্ত গরম হওয়া বৈদ্যুতিক যন্ত্রাংশ। আরজিবি ক্যামেরা ছাদ, চিমনি, ফাসাদ, টাওয়ার ও সেতুর স্পষ্ট ক্লোজ-আপ ছবি ও ভিডিও তোলে, ভারা, লিফট বা কাউকে উপরে ওঠা ছাড়াই। আমরা নরওয়ের ড্রোন নিয়ম মেনে, যা খুঁজছি তার জন্য সঠিক পরিস্থিতিতে ইন্সপেকশন পরিকল্পনা ও পরিচালনা করি, এবং প্রতিটি সমস্যার অবস্থান চিহ্নিত করা একটি রিপোর্ট দিই, যাতে আপনি জানেন ইলেকট্রিশিয়ান, ছাদ মিস্ত্রি বা ঠিকাদারকে ঠিক কোথায় পাঠাতে হবে। বড় এলাকার জন্য অর্থোফটো ম্যাপ ও থ্রিডি মডেলও তৈরি করতে পারি, আর বড় বা নিয়মিত ইন্সপেকশনের ছবি এআই ও ইমেজ প্রসেসিং সেবার স্বয়ংক্রিয় বিশ্লেষণে ব্যবহার করা যায়।",
        includes: [
          "সোলার প্যানেলের থার্মাল ইন্সপেকশন: হটস্পট, ত্রুটিপূর্ণ সেল ও স্ট্রিং",
          "ভবন ও ছাদের থার্মাল জরিপ: তাপ অপচয়, থার্মাল ব্রিজ ও আর্দ্রতা",
          "ছাদ, নালা, চিমনি, ফাসাদ, টাওয়ার ও সেতুর ক্লোজ-আপ আরজিবি ইন্সপেকশন",
          "রেডিওমেট্রিক থার্মাল ছবি এবং উচ্চ-রেজোলিউশন ছবি ও ভিডিও",
          "প্রতিটি সমস্যার অবস্থানসহ বিস্তারিত রিপোর্ট",
          "অর্থোফটো ম্যাপ, থ্রিডি মডেল ও আগে-পরের নথি",
          "আকাশসীমা যাচাইসহ লুফটফার্টস্টিলসিনেট-এর নিয়ম অনুযায়ী পরিকল্পিত ফ্লাইট",
        ],
      },
      {
        slug: "fpv-video",
        title: "এফপিভি ড্রোন ভিডিও",
        short: "রেস্টুরেন্ট, ভেন্যু, অফিস ও প্রপার্টির সিনেমাটিক এক-টেকের এফপিভি ফ্লাই-থ্রু, এমন ভিডিও যা জায়গাটিকে একজন অতিথির চোখে দেখায়।",
        long: "একটি এফপিভি (ফার্স্ট-পারসন ভিউ) ড্রোন একটানা একটি শটে দরজা দিয়ে, টেবিলের পাশ দিয়ে ও করিডোর ধরে মসৃণভাবে উড়ে যায়, এমন ভিডিও যা দর্শককে থামিয়ে দেয়। এটি রেস্টুরেন্ট, ক্যাফে, হোটেল, অফিস, ভেন্যু এবং বিক্রয় বা ভাড়ার প্রপার্টির জন্য উপযুক্ত। আমরা আপনার সাথে রুট পরিকল্পনা করি, ফ্লাইট করি, এবং কালার গ্রেডিং ও লাইসেন্সকৃত মিউজিকসহ সম্পাদিত ভিডিও দিই, আপনার ওয়েবসাইট, ইনস্টাগ্রাম, টিকটক ও ইউটিউবের ফরম্যাটে। ভেতরের ফ্লাইট অতিথি ও কর্মীদের নিরাপত্তা মাথায় রেখে পরিকল্পনা করা হয়, আর বাইরের শট নরওয়ের ড্রোন নিয়ম মেনে চলে।",
        includes: [
          "রেস্টুরেন্ট, ভেন্যু, অফিস ও প্রপার্টির এক-টেকের ফ্লাই-থ্রু",
          "শুটের আগে আপনার সাথে রুট পরিকল্পনা",
          "কালার গ্রেডিং ও লাইসেন্সকৃত মিউজিকসহ সম্পাদিত ভিডিও",
          "ওয়েব ও সোশ্যাল মিডিয়ার জন্য ভার্টিক্যাল ও হরাইজন্টাল সংস্করণ",
          "অতিথি ও কর্মীদের আশেপাশে নিরাপদ ইনডোর ফ্লাইট",
        ],
      },
    ],
  },
  why: {
    heading: "বড় সরবরাহকারীর বদলে একটি ছোট দল কেন",
    items: [
      { title: "সরাসরি ইঞ্জিনিয়ারের সাথে যোগাযোগ", text: "যে ইঞ্জিনিয়ার বা পাইলট কাজের পরিধি ঠিক করেন, তিনিই কাজটি করেন। কোনো কল সেন্টার নেই, বার্তা পৌঁছে দেওয়ার জন্য কোনো অ্যাকাউন্ট ম্যানেজার নেই।" },
      { title: "এক অংশীদার, তিনটি বিভাগ", text: "সফটওয়্যার, নেটওয়ার্ক ও ডেটা সেন্টার সাপোর্ট, এবং ড্রোন ইন্সপেকশন, এমন একজন সরবরাহকারীর কাছ থেকে যিনি জানেন সব কীভাবে একসাথে কাজ করে।" },
      { title: "প্রয়োজনে সরাসরি উপস্থিত", text: "অসলো, বেরুম ও নুরফিয়োর্ডে সরাসরি, আর যখন সাইটে আসার দরকার নেই তখন সারা নরওয়েতে রিমোট সাপোর্ট।" },
      { title: "যাচাইযোগ্য মান", text: "WCAG 2.0 AA অনুযায়ী তৈরি সফটওয়্যার, নরওয়ের নিয়ম মেনে ড্রোন ফ্লাইট, এবং প্রতিটি কাজের পর একটি লিখিত রিপোর্ট।" },
    ],
  },
  how: {
    heading: "আমরা কীভাবে কাজ করি",
    steps: [
      { label: "১ · আলোচনা", title: "আপনার প্রয়োজন জানান", text: "ফোন করুন, বার্তা পাঠান বা সাইট ভিজিট বুক করুন। আমরা কাজ, স্থান ও সময়সূচি পরিষ্কার করি, এবং সাধারণত এক কার্যদিবসের মধ্যে উত্তর দিই।" },
      { label: "২ · কাজ", title: "সঠিক কাজে সঠিক মানুষ", text: "সফটওয়্যার, আইটি ও ডেটা সেন্টারের কাজ সামলান রিজভী। প্রতিটি ড্রোন মিশনের পরিকল্পনা ও ফ্লাইট করেন আতিকুর। যিনি কাজটি করছেন, আপনি সরাসরি তার সাথেই যোগাযোগ করেন।" },
      { label: "৩ · রিপোর্ট", title: "নথিভুক্ত ও সাপোর্টসহ", text: "প্রতিটি কাজ শেষ হয় একটি স্পষ্ট লিখিত রিপোর্ট বা হস্তান্তরের মাধ্যমে, আর চাইলে মাসিক চুক্তিতে চলমান সাপোর্ট চলতে থাকে।" },
    ],
  },
  meet: {
    heading: "আমাদের টিম",
    founderBio: "রিজভী ভেভক্রাফট প্রতিষ্ঠা করেছেন এবং প্রথম কল থেকে চূড়ান্ত হস্তান্তর পর্যন্ত সফটওয়্যার, নেটওয়ার্ক, আইটি সাপোর্ট ও ডেটা সেন্টারের কাজ সামলান। প্রতিটি কাজ নথিভুক্ত ও দীর্ঘস্থায়ী করে গড়া।",
    droneBio: "আতিকুর ড্রোন বিভাগ পরিচালনা করেন: প্রতিটি থার্মাল ও আরজিবি ইন্সপেকশন এবং এফপিভি শুটের পরিকল্পনা ও ফ্লাইট করেন, এবং পরে রিপোর্ট দেন।",
    founderChips: ["ইনফরমেটিক্সে মাস্টার্স, UiO", "AWS সার্টিফাইড", "WCAG 2.0 AA", "ডেটা সেন্টার ইঞ্জিনিয়ারিং"],
    droneChips: ["থার্মাল ইন্সপেকশন", "আরজিবি ইন্সপেকশন", "এফপিভি ভিডিও", "নরওয়ের ড্রোন নিয়ম"],
    websiteLabel: "ওয়েবসাইট",
    emailLabel: "ইমেইল",
    more: "আমাদের সম্পর্কে আরও",
    newTab: "নতুন ট্যাবে খোলে",
  },
  faq: {
    eyebrow: "সচরাচর জিজ্ঞাসা",
    heading: "যেসব প্রশ্নের উত্তর আগেই দেওয়া ভালো।",
    items: [
      {
        q: "আপনারা কোন কোন এলাকায় কাজ করেন?",
        a: "অসলো ও বেরুম জুড়ে, এবং নুরফিয়োর্ড ও বৃহত্তর পশ্চিম নরওয়েতে সরাসরি কাজ। রিমোট আইটি সাপোর্ট সারা দেশে পাওয়া যায়, এবং অন্যান্য জায়গায় যাতায়াত প্রতিটি কাজ অনুযায়ী ঠিক করা যায়।",
      },
      {
        q: "মাসিক সাপোর্ট চুক্তি কীভাবে কাজ করে?",
        a: "একটি নির্দিষ্ট মাসিক ফি-তে হেল্পডেস্ক, আপডেট, ডিভাইস ব্যবস্থাপনা ও নির্ধারিত সংখ্যক অন-সাইট ঘণ্টা অন্তর্ভুক্ত থাকে। ব্যবহার অনুযায়ী অর্থ দিতে চান? ঘণ্টাভিত্তিক সাপোর্টও পাওয়া যায়।",
      },
      {
        q: "আমাদের ডেটা সেন্টারের জন্য কি একজন ইঞ্জিনিয়ার দিতে পারবেন?",
        a: "হ্যাঁ, প্রতি টিকিট, প্রতি দিন বা দীর্ঘমেয়াদি চুক্তিতে। আমরা আপনার সাইটের প্রবেশাধিকার, নিরাপত্তা ও পরিবর্তন-ব্যবস্থাপনার নিয়ম মেনে কাজ করি এবং প্রতিটি কাজ নথিভুক্ত করি।",
      },
      {
        q: "ভবনের কাছে ড্রোন ওড়ানো কি বৈধ?",
        a: "হ্যাঁ, যদি ফ্লাইট নরওয়ের ড্রোন নিয়মের মধ্যে পরিকল্পিত হয়। আমরা আকাশসীমা মূল্যায়ন করি, প্রয়োজনীয় অনুমতি নিই (যেমন বিমানবন্দরের কাছে) এবং প্রয়োজনে প্রতিবেশীদের জানাই।",
      },
      {
        q: "ড্রোন ইন্সপেকশনের পর আমি কী পাব?",
        a: "চিহ্নিত ও অগ্রাধিকার অনুযায়ী সাজানো সমস্যাসহ একটি রিপোর্ট, সাথে সম্পূর্ণ ছবির সেট। প্রয়োজন অনুযায়ী থার্মাল মোজাইক, অর্থোফটো ও থ্রিডি মডেল যোগ করা যায়।",
      },
      {
        q: "আমার ওয়েবসাইটকে কি অ্যাক্সেসিবিলিটির শর্ত পূরণ করতে হবে?",
        a: "সাধারণ জনগণের জন্য ওয়েবসাইট বা অ্যাপ আছে এমন বেশিরভাগ নরওয়েজিয়ান প্রতিষ্ঠানকে সমতা ও বৈষম্য-বিরোধী আইন অনুযায়ী WCAG 2.0 AA পূরণ করতে হয়। আমরা বিদ্যমান সাইটকে প্রকৃত সাফল্যের মানদণ্ড অনুযায়ী অডিট করি, ত্রুটি সংশোধন করি এবং সম্মতি নথিভুক্ত করি।",
      },
      {
        q: "অন্য কেউ তৈরি করা সাইটের অ্যাক্সেসিবিলিটি কি ঠিক করতে পারবেন?",
        a: "হ্যাঁ। আমরা স্বয়ংক্রিয় টুলের পাশাপাশি কীবোর্ড ও স্ক্রিন রিডার দিয়ে পরীক্ষা করি, বিদ্যমান কোড বা সিএমএস-এ সমস্যাগুলো সংশোধন করি, তারপর পুনরায় পরীক্ষা করে কী এখন মানদণ্ড পূরণ করে তার একটি লিখিত রিপোর্ট দিই।",
      },
    ],
  },
  about: {
    eyebrow: "পরিচিতি",
    heading: "আপনার আইটি, অবকাঠামো ও ইন্সপেকশনের জন্য অসলোর একটি ছোট দল।",
    intro: "ভেভক্রাফট অসলো-ভিত্তিক একটি ইঞ্জিনিয়ারিং প্রতিষ্ঠান, যা নরওয়ে জুড়ে ছোট ব্যবসা, ডেটা সেন্টার অপারেটর ও সম্পত্তির মালিকদের সহায়তা করে। আমরা অ্যাক্সেসিবল সফটওয়্যার তৈরি করি, নেটওয়ার্ক ও আইটি সচল রাখি, ডেটা হলে দক্ষ হাতে কাজ করি, এবং ড্রোন দিয়ে ছাদ ও সোলার প্যানেল ইন্সপেকশন করি।",
    intro2: "রিজভী হাসান (অসলো বিশ্ববিদ্যালয় থেকে ইনফরমেটিক্সে মাস্টার্স: প্রোগ্রামিং ও সিস্টেম আর্কিটেকচার, এবং AWS Certified Cloud Practitioner) প্রতিষ্ঠিত ভেভক্রাফট একটি ছোট মূল দল এবং প্রয়োজন অনুযায়ী যুক্ত করা বিশ্বস্ত ফ্রিল্যান্স বিশেষজ্ঞদের নেটওয়ার্ক নিয়ে গড়া, আর প্রথম কল থেকে চূড়ান্ত রিপোর্ট পর্যন্ত একজনই যোগাযোগকারী।",
    factsHeading: "এক নজরে",
    facts: [
      { label: "অবস্থান", value: "অসলো, নরওয়ে" },
      { label: "সরাসরি কাজ", value: "অসলো, বেরুম ও নুরফিয়োর্ড" },
      { label: "রিমোট সাপোর্ট", value: "সারা নরওয়ে" },
      { label: "বিভাগ", value: "ডেভেলপমেন্ট · নেটওয়ার্ক, আইটি ও ডেটা সেন্টার · ড্রোন" },
      { label: "প্রতিষ্ঠান নম্বর", value: "838 166 172" },
    ],
    ambitionHeading: "আমরা কীভাবে কাজ করি",
    ambition: [
      {
        title: "যারা কাজ করেন, তাদের সাথেই কথা বলুন",
        text: "যে ইঞ্জিনিয়ার বা পাইলট কাজটি করেন, আপনি সরাসরি তার সাথেই কথা বলেন। কোনো অ্যাকাউন্ট ম্যানেজার নেই, কোনো হাতবদল নেই, মাঝপথে কোনো বার্তা হারায় না।",
      },
      {
        title: "প্রতিটি কাজ নথিভুক্ত",
        text: "পরিবর্তনের লগ, লেবেল করা ক্যাবলিং, এবং প্রতিটি সমস্যার অবস্থানসহ ইন্সপেকশন রিপোর্ট। কী করা হয়েছে ও কেন, আপনি সবসময় জানেন।",
      },
      {
        title: "নিরাপত্তা ও মান সবার আগে",
        text: "আমরা প্রতিটি সাইটের প্রবেশাধিকার ও পরিবর্তনের নিয়ম মানি, নরওয়ের ড্রোন নিয়মের মধ্যে ফ্লাইট করি, এবং WCAG 2.0 AA অনুযায়ী সফটওয়্যার তৈরি করি।",
      },
      {
        title: "দীর্ঘমেয়াদের জন্য গড়া",
        text: "মাসিক চুক্তি, দীর্ঘদিন সচল রাখা হার্ডওয়্যার, এবং নরওয়েতে বেড়ে ওঠা একটি প্রতিষ্ঠান যা এখানেই থাকতে চায়।",
      },
    ],
    cta: "যোগাযোগ করুন",
    founderRole: "প্রতিষ্ঠাতা ও সিটিও",
    founderBio: "রিজভী ভেভক্রাফটের ইঞ্জিনিয়ারিংয়ের নেতৃত্ব দেন: অ্যাক্সেসিবল ওয়েবসাইট ও অ্যাপ্লিকেশন, এআই ও ইমেজ প্রসেসিং, ক্লাউড, নেটওয়ার্ক, আইটি সাপোর্ট ও ডেটা সেন্টার ইঞ্জিনিয়ারিং। প্রতিটি সফটওয়্যার ও অবকাঠামোর কাজ রিজভী নিজেই পরিকল্পনা, তৈরি ও সাপোর্ট করেন।",
    photoAlt: "রিজভী হাসানের প্রতিকৃতি",
    servicesHeading: "আমরা যা করি",
    servicesCta: "সেবাসমূহ দেখুন",
    teamHeading: "টিম",
    ctaHeading: "কিছু ঠিক করা, তৈরি করা বা ইন্সপেকশন করা দরকার?",
    ctaText: "আপনার কী প্রয়োজন জানান। আমরা সাধারণত এক কার্যদিবসের মধ্যে উত্তর দিই।",
    droneLead: {
      role: "ড্রোন বিভাগের প্রধান ও ড্রোন পাইলট",
      bio: "আতিকুর ভেভক্রাফটের ড্রোন সেবার নেতৃত্ব দেন: প্রতিটি থার্মাল ও আরজিবি ইন্সপেকশন এবং প্রতিটি এফপিভি ভিডিওর পরিকল্পনা, ফ্লাইট ও ডেলিভারি, প্রতিটি মিশনে নিরাপত্তা ও নরওয়ের ড্রোন নিয়ম মেনে।",
      photoAlt: "আতিকুর রহমানের প্রতিকৃতি",
    },
  },
  contact: {
    eyebrow: "যোগাযোগ",
    heading: "আপনি কী তৈরি করছেন, জানান।",
    sub: "নতুন ওয়েব অ্যাপ্লিকেশন হোক, অ্যাক্সেসিবিলিটি অডিট হোক বা ধারাবাহিক ইঞ্জিনিয়ারিং সক্ষমতা, সরাসরি যোগাযোগ করুন। আমি ব্যক্তিগতভাবে সাড়া দিই, সাধারণত এক কার্যদিবসের মধ্যে।",
    labels: { phone: "ফোন", email: "ইমেইল", address: "ঠিকানা" },
    form: {
      heading: "একটি বার্তা পাঠান",
      name: "নাম",
      email: "ইমেইল",
      company: "প্রতিষ্ঠান",
      optional: "ঐচ্ছিক",
      message: "আমি কীভাবে সাহায্য করতে পারি?",
      submit: "বার্তা পাঠান",
      sending: "পাঠানো হচ্ছে…",
      success: "ধন্যবাদ, আপনার বার্তা পাঠানো হয়েছে। আমি সাধারণত এক কার্যদিবসের মধ্যে উত্তর দিই।",
      error: "কিছু একটা সমস্যা হয়েছে, বার্তাটি পাঠানো যায়নি। আবার চেষ্টা করুন, অথবা ফোন করুন:",
    },
  },
  seo: {
    homeTitle: "VevKraft (Vev-Kraft) | অসলোতে আইটি সাপোর্ট, ডেটা সেন্টার, ড্রোন ইন্সপেকশন ও ওয়েব ডেভেলপমেন্ট",
    homeDescription:
      "ভেভক্রাফট (Vev-Kraft) নরওয়ের ব্যবসার জন্য অসলো-ভিত্তিক সফটওয়্যার কনসালটেন্সি: অ্যাক্সেসিবল ওয়েব ডেভেলপমেন্ট, এআই ও ইমেজ প্রসেসিং, ক্লাউড মাইগ্রেশন, আইটি কনসালটেন্সি ও প্রশিক্ষণ, নেটওয়ার্ক ও আইটি সাপোর্ট, হার্ডওয়্যার লাইফসাইকেল ইঞ্জিনিয়ারিং, এবং ড্রোন ইন্সপেকশন ও এফপিভি ভিডিও।",
  },
  footer: { rights: "© {year} VEVKRAFT BY HASAN, অসলো, নরওয়ে।", backToTop: "উপরে ফিরে যান",
    clientsHeading: "ক্লায়েন্ট",
    contactHeading: "যোগাযোগ",
    address: "অসলো, নরওয়ে",
    orgNumber: "প্রতিষ্ঠান নম্বর",
    servicesHeading: "সেবাসমূহ",
  },
  servicePage: {
    allServices: "সব সেবা",
    includesHeading: "যা অন্তর্ভুক্ত",
    priceHeading: "শহরের সেরা দাম চান?",
    priceText: "আপনার কী প্রয়োজন জানান, আমি আপনার বাজেটের সাথে মানানসই একটি কোটেশন পাঠাব। কোনো বাধ্যবাধকতা নেই।",
    contactCta: "বার্তা পাঠান",
    orCall: "অথবা ফোন করুন",
    otherServices: "অন্যান্য সেবা",
    pilotHeading: "আপনার ড্রোন পাইলট",
  },
};

export const translations: Record<Lang, Dictionary> = { en, no, bn };
