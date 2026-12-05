
"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  Leaf,
  ShieldCheck,
  Heart,
  Award,
  Sparkles,
  Milk,
} from "lucide-react";
import AboutHero from "@/components/AboutComponents/AboutHero";
import BrandIntro from "@/components/AboutComponents/BrandIntro";
import OurStory from "@/components/AboutComponents/OurStory";
import ProductSection from "@/components/ProductSection";
import AboutProducts from "@/components/AboutComponents/AboutProducts";
import WhyChooseUs from "@/components/AboutComponents/WhyChooseUs";
import Mission from "@/components/AboutComponents/Mission";



const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};





export default function AboutPageClient() {


  return (
    <main className="w-full bg-[#FBF9F4] text-[#182D21]">

      {/* HERO */}
      <AboutHero/>
      

      {/* BRAND INTRO */}
      <BrandIntro/>
   

      {/* OUR STORY */}
      <OurStory/>
     

      {/* PRODUCTS */}
      <AboutProducts/>
     
      {/* WHY CHOOSE US */}
      <WhyChooseUs/>
    

      {/* MISSION / VISION */}
      <Mission/>
      



    </main>
  );
}
