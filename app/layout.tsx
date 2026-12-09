import type { Metadata } from "next";
import {
  Berkshire_Swash,
  Poppins,
  Oswald,
  Catamaran,
  Inter,
  Hind_Madurai,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import WhatsappButton from "@/components/WhatsappButton";
import FooterSection from "@/components/FooterSection";
import LenisProvider from "@/components/LenisProvider";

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

// export const metadata: Metadata = {
//   title: {
//     default: "Samaran Foods – Pure Dairy Products in Ilayangudi",
//     template: "%s | Samaran Foods",
//   },
//   description:
//     "Samaran Foods offers pure and fresh kulfi, paneer, and honey, crafted with authentic taste and trusted quality in Ilayangudi, Tamil Nadu.",
//   metadataBase: new URL("https://samaranfoods.com"),
// };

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
  robots:{
    index:true,
    follow:true
  },
  openGraph:{
    title:"Samaran Foods - Fresh Dairy Products",
    description:"Discover fresh Kulfi, Paneer and Honey from Samaran Foods.",
    url:"https://samaranfoods.com/",
    siteName:"Samaran Foods",
    images:[{
      url:"/banner/samaran_banner.webp",
      width:1200,
      height:630,
      alt:"Samaran Foods Products"
    }
  ],
  locale:"en-IN",
  alternateLocale:["ta-IN"],
  type:"website"
  },
  twitter:{
    card:"summary_large_image",
    title:"Samaran Foods – Fresh Dairy Products",
    description:"Explore our fresh Kulfi, Paneer and Honey products.",
    images:["/banner//samaran_banner.webp"]
  },
  alternates:{
    canonical:"/",
    
  },
  icons:{
    icon:"/favicon.ico",
    shortcut:"/favicon.ico"
  }
  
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
      __html: JSON.stringify(globalSchema).replace(
        /</g,
        "\\u003c"
      ),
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
      </body>
    </html>
  );
}
