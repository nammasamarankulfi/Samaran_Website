import AboutPageClient from "@/pages/AboutPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "About Samaran Foods | Our Story, Tradition & Quality",
  },
  description:
    "Discover the story behind Samaran Foods. We craft 100% pure, fresh kulfi, paneer and dairy products with traditional taste and modern hygiene standards",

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
    canonical: "/about"
  },


  openGraph: {
    title: "About us - Samaran Foods | Trusted Dairy Brand",
    description:
      "Discover the story behind Samaran Foods. We craft 100% pure, fresh kulfi, paneer and dairy products with traditional taste and modern hygiene standards",
    url: "/about",
    siteName: "Samaran Foods",
    images: [
      {
        url: "/owner_img.webp",
        width: 1200,
        height: 630,
        alt: "Samaran Foods Owner",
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
    images: ["/owner_img.webp"],
    site: "@NKulfi4677",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://samaranfoods.com/about#webpage",
  name: "About Samaran Foods",
  url: "https://samaranfoods.com/about",
  description:
    "Learn about Samaran Foods, our dairy brand and our commitment to quality, authentic taste and fresh products.",
  isPartOf: {
    "@id": "https://samaranfoods.com/#website",
  },
  about: {
    "@id": "https://samaranfoods.com/#organization",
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
      <div lang="ta">
      <AboutPageClient />

      </div>

    </>
  );
}
