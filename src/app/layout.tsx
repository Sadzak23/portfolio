import "@/styles/App.scss";
import { bebasNeue, poppins } from "@/utils/fonts";

import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import { MotionProvider } from "@/components/MotionProvider";

const siteUrl = "https://alex.sadzak.net";
const title = "Aleksandar Sadžak · Lead Frontend Engineer";
const description =
  "Lead Frontend Engineer in Belgrade. React and React Native for banks and the Serbian government, and shared libraries that cut development time by 40%.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  icons: "/logo.svg",
  authors: [{ name: "Aleksandar Sadžak", url: siteUrl }],
  openGraph: {
    type: "profile",
    url: siteUrl,
    title,
    description,
    siteName: "Aleksandar Sadžak",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0d0d0d" },
    { media: "(prefers-color-scheme: light)", color: "#f5f5f5" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aleksandar Sadžak",
  jobTitle: "Lead Frontend Engineer",
  url: siteUrl,
  email: "mailto:alex.sadzak@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Belgrade",
    addressCountry: "RS",
  },
  sameAs: [
    "https://www.linkedin.com/in/aleksandar-sadzak",
    "https://github.com/Sadzak23",
  ],
  knowsAbout: [
    "React",
    "React Native",
    "TypeScript",
    "Next.js",
    "Design systems",
  ],
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => (
  <html lang="en" suppressHydrationWarning>
    <body className={`${poppins.variable} ${bebasNeue.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
        <MotionProvider>{children}</MotionProvider>
      </ThemeProvider>
    </body>
  </html>
);

export default RootLayout;
