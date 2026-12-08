// Shared business details used across the header, hero, contact page and footer.
// Inbox the contact form delivers to (via FormSubmit); not shown on the site.
export const CONTACT_EMAIL = "thisisrizve@gmail.com";
// Public business email and organisation number shown in the footer.
export const PUBLIC_EMAIL = "post@vev-kraft.no";
export const ORG_NUMBER = "838 166 172";
export const CONTACT_PHONE = "+47 947 29 244";
export const CONTACT_PHONE_HREF = "+4794729244";
export const ADDRESS_MAP_URL = "https://www.google.com/maps/search/?api=1&query=Oslo%2C+Norway";
export const LINKEDIN_URL = "https://www.linkedin.com/company/vevkraft/";

export const CLIENTS = [
  "Altivon",
  "Celestial Invention",
  "Måm Asian Diner",
  "Akersel AS",
  "Hannah Luu Bygdøy Asiatisk",
  "AA Consultant Group",
];

// Head of the drone department; shown on the About page and the drone service pages.
export const DRONE_LEAD = {
  name: "Atiqur Rahman",
  photo: "/atiqur-rahman.jpg",
  website: "https://atiq.no",
  email: "atiqur@drone.vev-kraft.no",
};

// Founder details shown on the home page team cards.
export const FOUNDER = {
  name: "Rizve Hasan",
  photo: "/rizve-hasan.jpg",
  website: "https://rizve.no",
  email: "rizve@vev-kraft.no",
};
export const DRONE_SERVICE_SLUGS = ["drone-inspection", "fpv-video"];
// Services linked from Rizve's card on the About page.
export const FOUNDER_SERVICE_SLUGS = ["accessible-web-development", "network-it-support"];

// Home page service groups; titles and copy live in translations (`groups.items`, same order).
export const SERVICE_GROUPS = [
  {
    image: "/hero/01-web-development.svg",
    slugs: ["accessible-web-development", "ai-image-processing", "cloud-migration"],
  },
  {
    image: "/hero/06-network-datacentre.svg",
    slugs: ["network-it-support", "it-consultancy-training", "hardware-lifecycle"],
  },
  {
    image: "/hero/05-image-processing.svg",
    slugs: ["drone-inspection", "fpv-video"],
  },
];
