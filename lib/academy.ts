export const academy = {
  name: "7 Days Academy",
  shortName: "7 Days",
  tagline: "A clearer path to your next milestone.",
  description:
    "7 Days Academy is an independent coaching and study-hall institution in Khammam, Telangana, supporting focused preparation for SI, Police Constable and Groups examinations.",
  address: "2nd Floor, Ravi Sweets Building, Mamillagudem Road, Station Road, Khammam, Telangana 507001, India.",
  phone: "+91 97014 37143",
  phoneHref: "tel:+919701437143",
  phoneLabel: "Call +91 97014 37143",
  canonicalUrl: "https://www.7daysacademy.example",
  socials: {
    instagram: "https://www.instagram.com/7days_digital_classes/",
    facebook: "https://www.facebook.com/p/7-days-academy-100065007802301/",
    youtube: "https://www.youtube.com/@SiddhuGaddam-b8u",
    youtubeVerified: false,
  },
  offerings: [
    { number: "01", title: "SI preparation", text: "A structured environment for serious Sub-Inspector exam preparation." },
    { number: "02", title: "Police Constable", text: "Focused support for aspirants preparing for Police Constable examinations." },
    { number: "03", title: "Groups exams", text: "A calm, consistent base for Telangana Groups exam preparation." },
  ],
} as const;
