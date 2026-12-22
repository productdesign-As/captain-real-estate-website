/** Company details used in the header, footer, contact sections and messages. */
export const site = {
  name: "Captain Real Estate",
  legalName: "Captain Real Estate Group",
  phone: { label: "416.848.2000", href: "tel:+14168482000" },
  email: { label: "info@captainrealestate.ca", href: "mailto:info@captainrealestate.ca" },
  address: {
    line1: "2510 Countryside Dr., Unit 5",
    line2: "Brampton, ON L6R 3T4",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=2510+Countryside+Dr+%235%2C+Brampton%2C+ON+L6R+3T4",
  },
  social: {
    instagram: "https://www.instagram.com/captain.ltd/",
    facebook: "https://www.facebook.com/CaptainRealEstateLtd/",
  },
} as const;

/** Homepage sections that appear in the main navigation, in page order. */
export const homeSections = [
  { id: "projects", label: "Projects" },
  { id: "difference", label: "The Captain Difference" },
  { id: "expertise", label: "Expertise" },
  { id: "about", label: "About" },
] as const;
