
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
    canonical: "https://samaranfoods.com/contact",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Contact Samaran Foods – Trusted Dairy Brand",
    description:
      "Reach out to Samaran Foods for fresh and hygienic dairy products in Ilayangudi, Tamil Nadu. Call or email for more information.",
    url: "https://samaranfoods.com/contact",
    siteName: "Samaran Foods",
    images: [
      {
        url: "https://samaranfoods.com/samaranLogo.webp",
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
    images: ["https://samaranfoods.com/samaranLogo.webp"],
    site: "@NKulfi4677",
  },
};

// LocalBusiness JSON-LD Schema
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Samaran Foods",
  image: "https://samaranfoods.com/samaranLogo.webp",
  telephone: "+91-9629340194",
  email: "nammasamarankulfi@gmail.com",
  url: "https://samaranfoods.com/contact",

  address: {
    "@type": "PostalAddress",
    addressLocality: "Ilayangudi",
    addressRegion: "Tamil Nadu",
    postalCode: "630702",
    addressCountry: "IN",
  },

  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9629340194",
    contactType: "customer service",
    areaServed: "IN",
    availableLanguage: ["English", "Tamil"],
  },

  sameAs: [
    "https://www.facebook.com/profile.php?id=61565219919689",
    "https://www.instagram.com/nammasamaranfood",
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
