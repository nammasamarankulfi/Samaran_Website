
import AboutPageClient from "@/pages/AboutPage";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "About Us – Samaran Foods | Trusted Dairy Brand",

  description:
    "Samaran Foods offers 100% pure and fresh dairy products including kulfi, paneer. Made with traditional taste and modern hygiene to ensure real quality in every bite.",

  keywords: [
    "dairy products",
    "kulfi",
    "paneer",
    "ghee",
    "curd",
    "milk products",
    "samaran foods",
    "samaran panner",
    "samaran kulfi",
    "samaran",
    "best milk company",
    "ilayangudi",
  ],

  alternates: {
    canonical: "https://samaranfoods.com/about",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "About us - Samaran Foods | Trusted Dairy Brand",
    description:
      "100% pure and fresh dairy products made with real taste and trusted quality.",
    url: "https://samaranfoods.com/about",
    siteName: "Samaran Foods",
    images: [
      {
        url: "https://samaranfoods.com/samaranLogo.webp",
        width: 1200,
        height: 630,
        alt: "Samaran Foods Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "About Us - Samaran Pure Dairy | Fresh Milk Products",
    description:
      "100% pure and fresh dairy products made with real taste and trusted quality.",
    images: ["https://samaranfoods.com/samaranLogo.webp"],
    site: "@NKulfi4677",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Samaran Foods",
  url: "https://samaranfoods.com/about",
  description:
    "About Samaran Foods dairy brand and its commitment to quality",
  isPartOf: {
    "@type": "WebSite",
    name: "Samaran Foods",
    url: "https://samaranfoods.com",
  },
  about: {
    "@type": "Organization",
    name: "Samaran Foods",
  },
};

export const instant = false;
export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <AboutPageClient />
    </>
  );
}
