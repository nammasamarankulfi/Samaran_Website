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

export const metadata: Metadata = {
  title: {
    default: "Samaran Foods – Pure Dairy Products in Ilayangudi",
    template: "%s | Samaran Foods",
  },
  description:
    "Samaran Foods offers 100% pure and fresh dairy products including traditional kulfi, soft paneer, and honey. Made with authentic taste and trusted quality in Ilayangudi, Tamil Nadu.",
  metadataBase: new URL("https://samaranfoods.com"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${berkshire.variable} ${poppins.variable} ${oswald.variable} ${catamaran.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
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
