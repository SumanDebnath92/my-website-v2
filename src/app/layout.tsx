import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import { preload } from "react-dom";
import "./globals.css";
import { SITE, SITE_URL } from "./site";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  keywords: SITE.keywords,
  applicationName: SITE.shortTitle,
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: SITE.shortTitle,
    title: SITE.title,
    description: SITE.description,
    locale: "en_IN",
    firstName: "Suman",
    lastName: "Debnath",
    username: "SumanDebnath92",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Paste the code from Google Search Console ("HTML tag" method) into NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION.
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

/** Structured data: tells Google who this site is about (name, role, location, profiles) and what the site is. */
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE.name,
      givenName: "Suman",
      familyName: "Debnath",
      jobTitle: SITE.jobTitle,
      description: SITE.description,
      url: SITE_URL,
      image: `${SITE_URL}/profile.png`,
      email: `mailto:${SITE.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE.location.city,
        addressRegion: SITE.location.region,
        addressCountry: SITE.location.country,
      },
      sameAs: [SITE.linkedin, SITE.github],
      knowsAbout: SITE.knowsAbout,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE.shortTitle,
      description: SITE.description,
      inLanguage: "en",
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: SITE.title,
      mainEntity: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#05070d",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // The particle portrait is drawn from this image: start fetching it with the HTML, not after the scripts load.
  preload("/profile.webp", { as: "image", type: "image/webp", fetchPriority: "high" });
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body>
        {/*
          Runs before anything else on the page:
          · a refresh always starts on page 1 (the browser must not restore the old scroll position first);
          · safety net — if the site's JavaScript fails or is extremely slow (old phone browsers, in-app browsers,
            bad networks), remove the intro's dark layer after 10 s so visitors still see the page.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{history.scrollRestoration='manual'}catch(e){}" +
              "window.__introFailsafe=setTimeout(function(){if(!window.__introStarted){window.__introSkipped=true;var el=document.getElementById('opening-intro');if(el)el.style.display='none'}},10000);",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
