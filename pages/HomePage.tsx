import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import HomeSection from "@/components/HomeSection";
import ProductSection from "@/components/ProductSection";
import React from "react";
import ClientReviewBox from "../components/ClientReview";

const HomePage = () => {
  return (
    <div>
      <HomeSection />
      <ClientReviewBox />

      <AboutSection />
      <ProductSection />
      <ContactSection />
    </div>
  );
};

export default HomePage;
