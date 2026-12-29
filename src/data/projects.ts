export type Project = {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  liveUrl?: string;
  sourceUrl?: string;
  googlePlayUrl?: string;
  /** Interactive demo that opens in a popup */
  demo?: "sentio";
};

export const projects: Project[] = [
  {
    title: "Inception OS",
    description:
      "A modular platform where every product is assembled from shared packages: authentication and organizations, a partner address book, file handling with a PDF viewer and editor, and PDF signing with qualified certificates. I built those packages, so a new module starts from working building blocks instead of from zero, and led the frontend integration with Raiffeisen, OTP and Erste Bank.",
    image: "/images/projects/inception.jpg",
    techStack: [
      "React",
      "TypeScript",
      "TanStack Query",
      "SCSS",
      "i18next",
      "Vite",
    ],
  },
  {
    title: "Moje eSanduce",
    description:
      "The official mobile app for the Serbian Government's eUprava portal, used by over 50k active citizens. A secure digital mailbox to receive, view and manage official documents, news and notifications. I was responsible for the mobile app, which connects to eUprava's existing authentication service.",
    image: "/images/projects/esanduce.jpg",
    techStack: ["React Native", "Expo", "TypeScript", "TanStack Query", "EAS"],
    googlePlayUrl:
      "https://play.google.com/store/apps/details?id=rs.gov.edostava",
  },
  {
    title: "ePoštar - Serbian Post",
    description:
      "Serbian Post's electronic delivery platform with legally valid proof of receipt. It sends documents for signature, registered mail, bills to pay and personal delivery, through its own service, eUprava or email to unregistered recipients. I built the frontend of the whole system: registration, back office, the user app, the public delivery app opened from email or SMS links, and the mobile app.",
    image: "/images/projects/epostar.webp",
    techStack: ["React", "React Native", "TypeScript"],
    liveUrl: "https://epostar.posta.rs",
  },
  {
    title: "Design System Library",
    description:
      "Comprehensive component library, built from scratch, with 50+ reusable components, extensive documentation, and theming support. Used by the whole organization.",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=450&fit=crop",
    techStack: ["React", "Storybook", "SCSS", "CSS Variables", "Rollup"],
  },
  {
    title: "Sentio Home",
    description:
      "A smart home system I design end to end, used every day in several homes by my family and friends. A React Native app with a wall-tablet kiosk mode, climate, vacuum and weather control and an automation editor, all talking to Home Assistant in real time. Plus my own ESP32 devices: a Zigbee presence sensor with mmWave radar and a camera streamer.",
    image: "/images/projects/sentio.webp",
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Zustand",
      "Home Assistant WebSocket API",
      "ESP-IDF",
      "Zigbee2MQTT",
    ],
    demo: "sentio",
  },
  {
    title: "Memo Flip - Memory game",
    description:
      "A memory game for kids and adults that I designed and built on my own, from the UI to the Google Play release. It has a calm kids mode and a competitive mode with moves, time, stars and best scores, along with several tile sets, light and dark themes and two languages. I tuned animations and board rendering for smooth play on Android, generated all sound effects in code, and wrote a Python pipeline that turns AI-generated illustration grids into optimized WebP tiles.",
    image: "/images/projects/memo-flip.webp",
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Reanimated",
      "Expo Router",
      "EAS",
    ],
    googlePlayUrl:
      "https://play.google.com/store/apps/details?id=com.sadzak23.memoflip",
  },
  {
    title: "Truly Yours Catering",
    description:
      "A WordPress to Next.js migration focused on performance and speed. While following the client’s specific design, I developed a custom event price calculator that sends automated, accurate quotes directly to the user's email.",
    image: "/images/projects/tyc.jpg",
    techStack: ["Next.js", "TypeScript", "SCSS", "Node.js", "Webpack"],
    liveUrl: "https://www.trulyyourscateringco.com",
  },
  {
    title: "Personal Portfolio",
    description:
      "The site you are currently visiting, designed with a focus on high performance and minimalist aesthetics. It is hosted on Vercel to ensure seamless deployment and optimized global delivery.",
    image: "/images/projects/portfolio.jpg",
    techStack: ["Next.js", "TypeScript", "SCSS", "Framer Motion"],
    liveUrl: "https://alex.sadzak.net",
    sourceUrl: "https://github.com/Sadzak23/portfolio",
  },
  {
    title: "Pong game",
    description:
      "A logic-heavy project inspired by John Crickett’s coding challenge. It is currently a competitive local 2-player game where I implemented the entire game loop and ball physics using custom mathematical functions. Built without AI or external libraries.",
    image: "/images/projects/pong.jpg",
    techStack: ["React", "TypeScript", "SCSS", "Vite"],
    liveUrl: "https://pong-game.sadzak.net",
    sourceUrl: "https://github.com/Sadzak23/pong",
  },
];
