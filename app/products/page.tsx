
import ProductClient from "@/pages/ProductPage";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title:
    "Samaran Products | Kulfi & Paneer – Pure Dairy Products in Ilayangudi",

  description:
    "Samaran Foods Ilayangudi offers pure and hygienic dairy products including traditional kulfi and fresh paneer. Made from real milk with authentic taste and trusted quality.",

  keywords: [
    "dairy products",
    "kulfi",
    "paneer",
    "ghee",
    "curd",
    "milk products",
    "best milk company",
    "ilayangudi",
    "samaran foods",
    "samaran kulfi",
    "samaran paneer",
    "dairy products in ilayangudi",
  ],

  alternates: {
    canonical: "https://samaranfoods.com/products",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Samaran Foods Products – Pure Dairy Products",
    description:
      "Traditional kulfi and fresh paneer made with pure milk and modern hygiene at Samaran Foods, Ilayangudi.",
    url: "https://samaranfoods.com/products",
    siteName: "Samaran Foods",
    images: [
      {
        url: "https://samaranfoods.com/samaran_banner.webp",
        width: 1200,
        height: 630,
        alt: "Samaran Foods Product Banner",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Samaran Foods Products – Pure Dairy Products",
    description:
      "Traditional kulfi and fresh paneer made with pure milk and modern hygiene at Samaran Foods, Ilayangudi.",
    images: ["https://samaranfoods.com/samaran_banner.webp"],
    site: "@NKulfi4677",
  },
};

// Collection Page Schema
const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Samaran Foods Products",
  url: "https://samaranfoods.com/products",
};

// Kulfi Schema
const kulfiSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Samaran Kulfi",
  image: "https://samaranfoods.com/samaran_banner.webp",
  description: "Traditional fresh kulfi made from pure milk.",
  brand: {
    "@type": "Brand",
    name: "Samaran Foods",
  },
  offers: {
    "@type": "Offer",
    url: "https://samaranfoods.com/products",
    priceCurrency: "INR",
    price: "60",
    availability: "https://schema.org/InStock",
  },
};

// Paneer Schema
const paneerSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Samaran Paneer",
  image: "https://samaranfoods.com/samaran_banner.webp",
  description: "Hygienic fresh paneer made from pure milk.",
  brand: {
    "@type": "Brand",
    name: "Samaran Foods",
  },
  offers: {
    "@type": "Offer",
    url: "https://samaranfoods.com/products",
    priceCurrency: "INR",
    price: "100",
    availability: "https://schema.org/InStock",
  },
};
export const instant = false;
export default function ProductPage() {
  return (
    <>
      {/* Collection Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Kulfi Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(kulfiSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Paneer Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(paneerSchema).replace(/</g, "\\u003c"),
        }}
      />

      <ProductClient />
    </>
  );
}
