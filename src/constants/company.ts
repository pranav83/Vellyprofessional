export const COMPANY = {
  name: "Velly Professional Services Ltd",
  shortName: "Velly Pro",
  tagline: "Expert Accountants for Small & Medium Businesses Across the UK",
  description:
    "Velly Professional Services provides expert accountancy, payroll, self-assessment, and tax services to SMEs, sole traders, landlords, and startups across the UK. Fixed fees, dedicated accountants, 1-day response guarantee.",
  founded: 2012,
  experience: "10+",
  clients: "500+",
  responseTime: "1 Business Day",

  contact: {
    phone: "07886105783",
    phoneFormatted: "+44 7886 105783",
    email: "admin@vellypro.co.uk",
    whatsapp: "https://wa.link/tr7q41",
    address: {
      line1: "9 St Mary View",
      line2: "Kenton",
      city: "Harrow",
      postcode: "HA3 8ED",
      country: "United Kingdom",
      full: "9 St Mary View, Kenton, Harrow, HA3 8ED",
    },
  },

  hours: {
    weekdays: "Monday – Friday",
    time: "9:00am – 5:30pm",
    note: "Out-of-hours support available",
  },

  social: {
    linkedin: "https://www.linkedin.com/company/velly-professional-services",
    twitter: "https://twitter.com/vellypro",
    facebook: "https://www.facebook.com/vellypro",
    instagram: "https://www.instagram.com/vellypro",
  },

  seo: {
    siteUrl: "https://vellypro.co.uk",
    twitterHandle: "@vellypro",
    locale: "en_GB",
    themeColor: "#2d1b6b",
  },

  brand: {
    purple: "#2d1b6b",
    purpleDark: "#1e1149",
    purpleMid: "#3d2a9e",
    magenta: "#d91e8c",
    magentaDark: "#b01572",
    gradient: "linear-gradient(135deg, #d91e8c 0%, #7b2fbe 50%, #2d1b6b 100%)",
    logo: "/images/logo.png",
    logoAlt: "Velly Professional Services — Vision For Perfect Solution",
    tagline: "Vision For Perfect Solution",
  },

  team: [
    {
      name: "Keyur Shah",
      role: "Founder & Lead Accountant",
      credentials: "ACCA",
      bio: "Over 10 years of hands-on experience working in industry, payroll bureaus, and large accountancy firms. Keyur founded Velly Professional Services to bring enterprise-level expertise to SMEs at fair, transparent prices.",
      image: "/images/team/keyur-shah.jpg",
    },
  ],

  accreditations: ["HMRC Recognised", "Making Tax Digital Ready", "ICO Registered", "ACCA Qualified"],

  stats: [
    { value: "500+", label: "Happy Clients", icon: "users" },
    { value: "10+", label: "Years Experience", icon: "calendar" },
    { value: "1 Day", label: "Response Guarantee", icon: "clock" },
    { value: "£0", label: "Hidden Fees", icon: "shield" },
  ],
} as const;
