import HomePage from "@/pages/HomePage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute:
      "Samaran Foods | Buy Traditional Kulfi, Fresh Paneer & Pure Honey",
  },
  description:
    "Discover Samaran Foods for traditional kulfi, fresh paneer and pure honey in Ilayangudi, Tamil Nadu. 100% pure, fresh and hygienically made.",

  openGraph: {
    title: "Samaran Foods - Fresh Dairy Products",
    description: "Discover fresh Kulfi, Paneer and Honey from Samaran Foods.",
    url: "/",
    siteName: "Samaran Foods",
    images: [
      {
        url: "/banner/samaran_banner.webp",
        width: 1200,
        height: 630,
        alt: "Samaran Foods Kulfi, Paneer and Honey",
      },
    ],
    locale: "en-IN",
    alternateLocale: ["ta-IN"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Samaran Foods - Traditional Kulfi, Fresh Paneer & Pure Honey",
    description:
      "Explore traditional Kulfi, fresh Paneer and pure Honey from Samaran Foods.",
    images: ["/banner/samaran_banner.webp"],
  },

  alternates: {
    canonical: "/",
  },
};
export default function Home() {
  return <HomePage />;
}
