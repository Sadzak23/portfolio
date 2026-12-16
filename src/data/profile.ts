export const proof = [
  { value: "10", unit: "yrs", label: "writing code people use every day" },
  { value: "7", unit: "yrs", label: "of professional React and TypeScript" },
  { value: "−40%", label: "dev time from 7 shared npm packages" },
  { value: "4+", label: "banks and the Serbian government" },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  text: string;
  highlights?: string[];
};

export const experience: Job[] = [
  {
    company: "Inception",
    role: "Lead Frontend Engineer",
    period: "2021 – now",
    text: "I lead the frontend of Inception OS, an enterprise document platform with 15+ modules, and built the shared component libraries every product uses. I mentor the team and set our coding standards.",
    highlights: [
      "E-delivery, invoicing, digital signatures, archiving",
      "Frontend integration for OTP, Raiffeisen, Erste and 3Bank",
      "7 shared @inceptionbg packages, −40% development time",
      "Moje eSanduče, the eUprava mobile app, built solo",
    ],
  },
  {
    company: "IT Corner",
    role: "Frontend Developer",
    period: "2019 – 2021",
    text: "Built parts of a Mercedes dealership CRM and service platform: customer portal, service booking and real-time parts inventory.",
  },
  {
    company: "Own clubs & freelance",
    role: "Software Engineer",
    period: "2016 – now",
    text: "My first production apps were for my own running club and fitness studio: memberships, training schedules and real-time features, used by 150+ active members. That grew into React, Next.js and React Native work for clients.",
  },
  {
    company: "Running Tribe & Reborn",
    role: "Founder",
    period: "2015 – 2023",
    text: "Built a running club to 2,000+ members with an 8-person management team, and ran a fitness studio with a team of 18.",
  },
];

export const traits = [
  {
    title: "Persistence",
    text: "16 years of competitive karate, with medals at European and World championships. Then 100+ finished races, from 10K to half and full marathons, with a few wins along the way.",
    images: [
      { src: "/images/karate-medals.webp", alt: "Aleksandar's karate medals" },
      { src: "/images/phuket-win.webp", alt: "Winning a race" },
      { src: "/images/medals.webp", alt: "A wall of race medals" },
    ],
  },
  {
    title: "Leadership",
    text: "I grew a running club to 2,000+ members and ran a fitness studio with a team of 18 coaches, nutritionists, doctors and marketers, for 8 years. For 7 years I also coordinated the Sport SIG (special interest group) of Mensa Serbia.",
    images: [
      { src: "/images/tribe1.webp", alt: "Running Tribe members on a group run" },
      { src: "/images/reborn.webp", alt: "Reborn training" },
    ],
  },
  {
    title: "Split-second decisions",
    text: "High-adrenaline sports taught me to stay focused and decide fast when the pressure is real.",
    images: [
      { src: "/images/snowboard.webp", alt: "Aleksandar with his snowboard in the mountains" },
      { src: "/images/skydive.webp", alt: "Aleksandar on a skydive by an airplane" },
    ],
  },
  {
    title: "Learning on my own",
    text: "I taught myself to code to build what my businesses needed. The first apps I shipped were for my own club and studio.",
    images: [
      { src: "/images/coding.webp", alt: "Aleksandar coding at his desk" },
      { src: "/images/crafting1.webp", alt: "Aleksandar soldering electronics at his workbench" },
    ],
  },
  // Hidden until there is a photo for it
  // {
  //   title: "Integrity",
  //   text: "When running several businesses stopped leaving room for my family, I handed them over and made engineering my full-time profession.",
  // },
  {
    title: "Communication",
    text: "I've given 10+ talks on fitness, nutrition, healthy lifestyle and mental well-being, spoken about health on national TV (RTS, N1, Studio B, Pink and others) and co-organized the European Mensa Annual Gathering in Belgrade in 2018.",
    images: [
      { src: "/images/rts.webp", alt: "Aleksandar as a guest on RTS television" },
      { src: "/images/N1.webp", alt: "Aleksandar as a guest on N1 television" },
      { src: "/images/pink.webp", alt: "Aleksandar as a guest on Pink television" },
    ],
  },
];

export const sentioStack = [
  "React Native",
  "Expo",
  "TypeScript",
  "Zustand",
  "Home Assistant WebSocket API",
  "ESP-IDF",
  "Zigbee2MQTT",
];
