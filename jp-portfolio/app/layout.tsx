import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Jonathan Plaisted — Full Stack Developer",
  description:
    "Full stack developer building marketing sites in Next.js and WordPress, with GA4, Google Tag Manager, and schema markup built in.",
  metadataBase: new URL("https://jonathanplaisted.com"),
  openGraph: {
    title: "Jonathan Plaisted — Full Stack Developer",
    description: "53 production sites. Next.js, headless CMSs, WordPress, GA4, GTM, schema.",
    url: "https://jonathanplaisted.com",
    type: "website",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jonathan Plaisted",
  jobTitle: "Full Stack Developer",
  url: "https://jonathanplaisted.com",
  email: "mailto:jonathan.plaisted@outlook.com",
  sameAs: ["https://www.linkedin.com/in/jonathan-plaisted/"],
  knowsAbout: ["Next.js", "React", "WordPress", "Strapi", "Google Analytics 4", "Google Tag Manager", "Schema markup"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        {children}
      </body>
    </html>
  );
}
