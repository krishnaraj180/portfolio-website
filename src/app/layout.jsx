import "./globals.css";
import { portfolio } from "@/data/portfolio";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://krishnaraj-portfolio.vercel.app";

export const metadata = {
  title: "Krishnaraj | MERN Stack & Creative Web Developer",
  description:
    "Explore Krishnaraj's developer portfolio, featuring modern web applications, React, Next.js, MERN stack projects, and interactive digital experiences.",
  keywords: [
    "Krishnaraj R",
    "Full Stack Developer",
    "React developer",
    "MERN developer",
    "Next.js",
    "Node.js",
    "Web portfolio",
  ],
  authors: [{ name: "Krishnaraj R." }],
  robots: { index: true, follow: true },
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: "Krishnaraj R. | Full Stack Developer",
    description:
      "Selected projects, skills and experience from full stack developer Krishnaraj R., specializing in React, Next.js and the MERN ecosystem.",
    siteName: "Krishnaraj R. Portfolio",
    images: [
      {
        url: "/images/social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Krishnaraj R. Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishnaraj R. | Full Stack Developer",
    description:
      "Selected projects, skills and experience from full stack developer Krishnaraj R.",
    images: ["/images/social-preview.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Krishnaraj R.",
  jobTitle: "Full Stack Developer",
  url: siteUrl,
  email: portfolio.email,
  telephone: portfolio.phone,
  address: {
    "@type": "PostalAddress",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/krishnaraj180",
    "https://linkedin.com/in/krishnaraj180",
  ],
  knowsAbout: [
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JavaScript",
    "TypeScript",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={cn("font-sans", "font-sans", geist.variable)}
      style={{
        "--color-background": portfolio.theme.background,
        "--color-surface": portfolio.theme.surface,
        "--color-raised": portfolio.theme.raised,
        "--color-text": portfolio.theme.text,
        "--color-muted": portfolio.theme.muted,
        "--color-subtle": portfolio.theme.subtle,
        "--accent-color": portfolio.theme.accent,
        "--secondary-color": portfolio.theme.secondary,
      }}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300..900&family=Space+Grotesk:wght@400..700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
