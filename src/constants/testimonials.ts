export type Testimonial = {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  service: string;
  rating: number;
  avatar?: string;
  verified: boolean;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Raj Patel",
    role: "IT Contractor",
    location: "Harrow",
    quote:
      "Keyur and the team have been looking after my limited company accounts for 3 years. Always responsive, always accurate, and they've saved me thousands in tax through proper planning. I'd recommend Velly Pro to any contractor.",
    service: "Limited Company Accounting",
    rating: 5,
    verified: true,
  },
  {
    id: "t2",
    name: "Sarah Mensah",
    role: "Freelance Designer",
    location: "London",
    quote:
      "Switched from my previous accountant and wish I'd done it sooner. Fixed fees with no surprises, the self-assessment was filed weeks before the deadline, and I got a tax refund I didn't even know I was owed!",
    service: "Self Assessment",
    rating: 5,
    verified: true,
  },
  {
    id: "t3",
    name: "Mohammed Al-Rashid",
    role: "Property Landlord",
    location: "Wembley",
    quote:
      "As a landlord with 4 rental properties, my tax return used to stress me out completely. Velly Pro handle everything — they even spotted I was overpaying on Section 24. Brilliant, knowledgeable team.",
    service: "Landlord Tax",
    rating: 5,
    verified: true,
  },
  {
    id: "t4",
    name: "Priya Sharma",
    role: "Restaurant Owner",
    location: "Wembley",
    quote:
      "The payroll service is excellent. My staff are paid accurately every month, RTI is filed on time, and auto-enrolment is completely handled. Took so much stress off my plate. Worth every penny.",
    service: "Payroll Services",
    rating: 5,
    verified: true,
  },
  {
    id: "t5",
    name: "Tom Whitfield",
    role: "E-commerce Founder",
    location: "Harrow",
    quote:
      "Started my limited company with Velly Pro from day one. They set everything up, advised on the best business structure, and handle all my accounts. Great value for the level of service provided.",
    service: "Startup Accounting",
    rating: 5,
    verified: true,
  },
  {
    id: "t6",
    name: "Aisha Okonkwo",
    role: "NHS Doctor (Side Income)",
    location: "London",
    quote:
      "Had a complex self-assessment with locum income, rental property, and investments. Keyur handled it all seamlessly and ensured I was fully compliant. The WhatsApp support is a fantastic touch.",
    service: "Self Assessment",
    rating: 5,
    verified: true,
  },
];
