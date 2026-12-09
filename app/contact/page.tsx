
import ContactPageClient from "@/pages/ContactPage";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Contact Samaran Foods | Dairy Products in Ilayangudi",

  description:
    "Get in touch with Samaran Foods, Ilayangudi – leading provider of pure dairy products including kulfi, paneer, ghee, and milk. Contact us via phone or email for orders and inquiries.",

  keywords: [
    "Samaran Foods contact",
    "dairy products Ilayangudi",
    "kulfi",
    "paneer",
    "ghee",
    "milk",
    "Samaran Foods email",
    "Samaran Foods phone number",
  ],

  alternates: {
    canonical: "/contact",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Contact Samaran Foods – Trusted Dairy Brand",
    description:
      "Reach out to Samaran Foods for fresh and hygienic dairy products in Ilayangudi, Tamil Nadu. Call or email for more information.",
    url: "/contact",
    siteName: "Samaran Foods",
    images: [
      {
        url: "/samaranLogo.webp",
        alt: "Samaran Foods Logo",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact Samaran Foods – Trusted Dairy Brand",
    description:
      "Reach out to Samaran Foods for fresh and hygienic dairy products in Ilayangudi, Tamil Nadu. Call or email for more information.",
    images: ["/samaranLogo.webp"],
    site: "@NKulfi4677",
  },
};

// LocalBusiness JSON-LD Schema
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
    "@id": "https://samaranfoods.com/#organization",
  name: "Samaran Foods",
  image: "https://samaranfoods.com/samaranLogo.webp",
  url: "https://samaranfoods.com/contact",
  telephone: "+91-9629340194",
  email: "nammasamarankulfi@gmail.com",
  priceRange: "₹40 - ₹780",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Vijayangudi",
    addressLocality: "Ilayangudi",
    addressRegion: "Tamil Nadu",
    postalCode: "630702",
    addressCountry: "IN",
  },

  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9629340194",
     email: "nammasamarankulfi@gmail.com",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Tamil"],
  },

  sameAs: [
    "https://www.facebook.com/profile.php?id=61565219919689",
    "https://www.instagram.com/samaranfoods/",
  ],

  openingHours: "Mo-Su 09:00-18:00",
};
export const instant = false

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <ContactPageClient />
    </>
  );
}
