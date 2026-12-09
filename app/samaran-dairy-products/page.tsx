import ProductClient from "@/pages/ProductPage";
import type { Metadata } from "next";

const BASE_URL = "https://samaranfoods.com";
const PAGE_URL = `${BASE_URL}/samaran-dairy-products`;
const BANNER = `${BASE_URL}/banner/samaran_banner.webp`;

export const metadata: Metadata = {
  title: "Samaran Dairy Products | Kulfi, Paneer & Pure Honey in Ilayangudi",

  description:
    "Explore Samaran Foods dairy products including traditional kulfi, fresh paneer and pure honey. Quality products with authentic taste in Ilayangudi.",

  keywords: [
    "samaran foods",
    "samaran dairy products",
    "dairy products",
    "kulfi",
    "samaran kulfi",
    "fresh paneer",
    "samaran paneer",
    "pure honey",
    "samaran honey",
    "milk products",
    "dairy products in ilayangudi",
    "kulfi in ilayangudi",
    "paneer in ilayangudi",
    "honey in ilayangudi",
  ],

  alternates: {
    canonical: PAGE_URL,
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Samaran Foods | Kulfi, Paneer & Honey",
    description:
      "Discover traditional kulfi, fresh paneer and pure honey from Samaran Foods, Ilayangudi.",
    url: PAGE_URL,
    siteName: "Samaran Foods",
    images: [
      {
        url: BANNER,
        width: 1200,
        height: 630,
        alt: "Samaran Foods Kulfi, Paneer and Honey Products",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Samaran Foods | Kulfi, Paneer & Honey",
    description:
      "Traditional kulfi, fresh paneer and pure honey from Samaran Foods.",
    images: [BANNER],
    site: "@NKulfi4677",
  },
};

// Collection Page Schema
const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${PAGE_URL}#webpage`,
  name: "Samaran Foods Dairy Products",
  url: PAGE_URL,
  description:
    "Explore Samaran Foods products including traditional kulfi, fresh paneer and pure honey.",
  image: BANNER,
  isPartOf: {
    "@id": "https://samaranfoods.com/#website",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "Samaran Foods Products",
    numberOfItems: 3,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Samaran Kulfi",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Samaran Paneer",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Samaran Honey",
      },
    ],
  },
};

export const instant = false;

export default function ProductPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, "\\u003c"),
        }}
      />

      <ProductClient />
    </>
  );
}
