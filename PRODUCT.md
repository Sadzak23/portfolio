# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: technical recruiters and hiring managers** screening many candidates for frontend roles. They give the site seconds, scan for name, role, seniority, real employers and proof, then decide whether to open the CV or reach out.
- **Secondary: engineering leads / CTOs** in a later interview stage. They read deeper: architecture decisions, libraries, how he leads and mentors, how he works with AI, and whether the claims hold up (the site itself is evidence of his craft).
- Markets: remote roles for EU or US companies, and companies in Serbia. Preferred: remote, Central European working hours or flexible; not night shifts on US time. He is not in a position to be picky.

## Product Purpose

Personal portfolio of Aleksandar Sadžak (alex.sadzak.net) that gets him hired during a job change. Success: a recruiter understands within the first screen who he is and why he is worth an interview, and contacts him or downloads the CV.

## Positioning

- **Target role:** Lead Frontend Engineer. Also open to medior/senior frontend developer roles, and to some management roles (not his preference).
- **Core strength:** frontend (React, TypeScript, React Native, Next.js), shared component libraries and design-system-style packages, enterprise and government software. Understands backend principles well enough to lead and collaborate, has not built backends professionally, learns fast. Do not present him as a backend or full-stack engineer.
- **AI:** AI-assisted development is presented as his normal, current way of working, and paired with proof that he built seriously before AI and understands how things work under the hood (fundamentals, architecture, hand-built projects such as Memory Game and Pong written without AI or libraries).
- **What no other candidate can copy:** 16 years of competitive karate with European and World championship medals, 8 years founding and running a running club (2,000+ members) and a fitness studio with a team of 18, Mensa Serbia sport coordinator, TV appearances. These show character (persistence, discipline, integrity, leadership, performing under pressure) through concrete examples, never through generic adjectives.

## Operating Context

Visitors arrive from a job application, LinkedIn profile or a recruiter's message, often on mobile. They compare him against many similar developer portfolios. The CV PDF is a parallel artifact and must stay consistent with the site.

## Capabilities and Constraints

- Existing Next.js 16 App Router site, SCSS with CSS variables, framer-motion, next-themes (light/dark), nodemailer contact API route. Hosted on Vercel.
- Content language: English.
- Contact email on the site: sadzak23@gmail.com.
- Projects section will be reworked into case studies in a later step.
- Open: name, stack and visuals for the smart home project (see Evidence).

## Brand Commitments

- Name: Aleksandar Sadžak; existing "AS" logo (`public/logo.svg`).
- Voice: calm engineering precision first; sport, music and discipline act as his signature and proof of character. Show, don't tell: replace phrases like "works well under pressure", "hard-working", "persistent" with the real example that proves them.
- Visual direction (chosen 2026-12-11): the category standard on purpose, a clean modern developer portfolio executed at full craft (dark ground, gold accent from the logo, portrait, stat row). Convention is the commitment, no smuggled quirk.
- Every claim must be true and traceable to his CV or confirmed story. No invented metrics, testimonials or clients.

## Evidence on Hand

- **Inception (May 2021 to present), Lead Frontend Engineer:** Inception OS / ePismonosa enterprise document management (15+ modules: e-delivery, invoicing, digital signatures, archiving, forms); FE integration for government institutions and banks (OTP, Raiffeisen, 3Bank, Erste); mentors the team and sets coding standards.
- **Shared npm libraries (solo FE):** 7 `@inceptionbg/*` packages (iui, main, address-book, dashboard, file-utils, public-ui, sign) with Storybook; cut development time by 40% across enterprise apps.
- **Moje eSanduče (solo FE, React Native):** Serbian government digital inbox app for eUprava, serving thousands of citizens, biometric auth.
- **IT Corner (Dec 2019 to May 2021):** Mercedes dealership CRM and service platform (team member).
- **Freelance (2016 to present):** first private engagements were sites and apps for his own businesses; Running Tribe app (React, Ionic, Firebase, 150+ active members, full stack via Firebase); Truly Yours Catering (WordPress to Next.js migration, quote calculator).
- **Sentio Home (current personal project):** smart home system built on Home Assistant, in daily use in several houses by his family and friends. Expo / React Native app (`D:\1Posao\IT\MyProjects\HA\Sentio`: Expo Router, Zustand, i18next, Reanimated, `home-assistant-js-websocket`; features: home tiles, climate, vacuum, weather, kiosk/wall-tablet mode, automation admin, auth), a React + Vite web dashboard (`HA\WebDashboard`), and custom ESP32 devices (`D:\1Posao\IT\IoT`: ESP32-C6 Zigbee multi-sensor with LD2410C mmWave presence via Zigbee2MQTT, ESP32-S3 camera/streamer), plus integrations with existing devices (e.g. LG TV) and automations. App icon at `HA\Sentio\assets\images\Sentio.png`; screenshots to be supplied.
- **Fun projects for his kids:** small games and tools, Memory Game and Pong so far (built without AI or libraries); more to be added.
- **Experience framing (his choice):** 10 years of programming (since 2016, starting with production apps for his own clubs) and 7 years of professional experience in companies (since 2019).
- This portfolio.
- Photos in `public/images/` (hero portrait, karate medals, Running Tribe, TV appearances RTS and N1, guitar, snowboard, coding); project images in `public/images/projects/`; CV at `public/Aleksandar Sadzak Resume.pdf`.
- Absent, do not fabricate: testimonials, client quotes, Lighthouse scores (not yet measured), metrics beyond those above.

## Product Principles

1. Proof before personality: name, role, employers and numbers come first; the athlete story explains why he is the right hire, it doesn't open the pitch.
2. Show character through examples, never adjectives.
3. Respect the recruiter's seconds: the essentials must be clear without opening a modal or scrolling far.
4. The site is itself evidence of his craft: accessible, fast, and well built, as expected from a lead.
5. Truth only: everything traceable to the CV or his confirmed story.

## Accessibility & Inclusion

Target WCAG 2.2 AA in both themes: contrast, keyboard and focus, accessible dialogs, reduced-motion support.
