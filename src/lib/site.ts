const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.copinstant.com"
).replace(/\/$/, "");

export const site = {
  name: "Copinstant",
  url: siteUrl,
  legalName: "Copinstant León",
  phone: "605 31 30 89",
  phoneHref: "tel:+34605313089",
  email: "copinstant@hotmail.com",
  emailHref: "mailto:copinstant@hotmail.com",
  address: {
    street: "C. Jaime Balmes, 8, Bajo",
    district: "La Palomera",
    city: "24007 León",
    country: "España",
    full: "C. Jaime Balmes, 8, Bajo, 24007 León",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=C.%20Jaime%20Balmes%2C%208%2C%20Bajo%2C%2024007%20Le%C3%B3n",
  mapsEmbed:
    "https://maps.google.com/maps?q=C.%20Jaime%20Balmes%2C%208%2C%20Bajo%2C%2024007%20Le%C3%B3n&t=m&z=16&output=embed&iwloc=near",
  shopUrl: "https://imprime.copinstant.com/",
  catalogUrl: "https://imprime.copinstant.com/es/catalog",
  legal: {
    notice: "https://imprime.copinstant.com/es/p/general-conditions",
    privacy: "https://imprime.copinstant.com/es/p/privacy",
    terms: "https://imprime.copinstant.com/es/p/general-conditions",
  },
  social: {
    instagram: "",
    facebook: "",
  },
} as const;

export const hours = [
  { day: "monday", open: "8:30 – 14:00", afternoon: "14:30 – 19:30", closed: false },
  { day: "tuesday", open: "8:30 – 14:00", afternoon: "14:30 – 19:30", closed: false },
  { day: "wednesday", open: "8:30 – 14:00", afternoon: "14:30 – 19:30", closed: false },
  { day: "thursday", open: "8:30 – 14:00", afternoon: "14:30 – 19:30", closed: false },
  { day: "friday", open: "8:30 – 14:00", afternoon: "14:30 – 19:30", closed: false },
  { day: "saturday", open: "10:00 – 14:00", afternoon: "", closed: false },
  { day: "sunday", open: "", afternoon: "", closed: true },
] as const;
