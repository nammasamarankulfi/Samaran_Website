import type { Metadata } from "next";
import {
  Berkshire_Swash,
  Poppins,
  Oswald,
  Catamaran,
  Inter,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import WhatsappButton from "@/components/WhatsappButton";
import FooterSection from "@/components/FooterSection";
import LenisProvider from "@/components/LenisProvider";
import Script from "next/script";

const berkshire = Berkshire_Swash({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-berkshire",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const oswald = Oswald({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const catamaran = Catamaran({
  weight: ["400"],
  subsets: ["latin", "tamil"],
  variable: "--font-catamaran",
  display: "swap",
});

const inter = Inter({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Samaran Foods - Pure Dairy Product in Ilayangudi",
    template: "%s | Samaran Foods",
  },
  description:
    "Samaran Foods offers pure and fresh kulfi, paneer, and honey, crafted with authentic taste and trusted quality in Ilayangudi, Tamil Nadu.",
  metadataBase: new URL("https://samaranfoods.com"),
  keywords: [
    "samaran foods",
    "traditional kulfi",
    "fresh kulfi",
    "fresh paneer",
    "pure honey",
    "raw honey",
    "frozen items near me",
    "dairy products in sivaganga",
    "dairy products in ilayangudi",
    "dairy products",
    "dairy products in tamil nadu",
    "milk products in tamil nadu",
  ],
  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://samaranfoods.com/#organization",
      name: "Samaran Foods",
      url: "https://samaranfoods.com/",
      logo: {
        "@type": "ImageObject",
        url: "https://samaranfoods.com/samaranLogo.webp",
      },
      sameAs: [
        "https://www.facebook.com/profile.php?id=61565219919689",
        "https://www.instagram.com/samaranfoods/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://samaranfoods.com/#website",
      name: "Samaran Foods",
      url: "https://samaranfoods.com/",
      publisher: {
        "@id": "https://samaranfoods.com/#organization",
      },
      inLanguage: ["en-IN", "ta-IN"],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${berkshire.variable} ${poppins.variable} ${oswald.variable} ${catamaran.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(globalSchema).replace(/</g, "\\u003c"),
          }}
        />

        <LenisProvider>
          {/* NAVBAR */}
          <Navbar />

          {/* PAGE CONTENT */}
          <main className="min-h-full flex flex-col">
            <WhatsappButton />

            {children}
          </main>

          <FooterSection />
        </LenisProvider>

        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
              strategy="afterInteractive"
            />

            <Script id="google-analytics" strategy="afterInteractive">
              {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){window.dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
      `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
