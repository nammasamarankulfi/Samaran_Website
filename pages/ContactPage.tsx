"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";

const ContactPageClient = () => {
  return (
    <div
      className="w-full relative pt-15 mt-20 pb-9 px-6 md:px-20 "
      style={{ fontFamily: "var(--font-poppins)" }}
    >
      {/* CONTENT */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-1 lg:grid-cols-2  lg:gap-16 md:gap-10 relative z-10">
        {/* LEFT SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          {/* LOGO */}
          <Image
            src="/samaranLogo.webp"
            alt="Samaran Foods Logo"
            width={192}
            height={96}
            priority
            className="w-48 mb-4 aspect-[2/1] rounded-2xl object-contain"
          />

          {/* SEO HEADING */}
          <h1
            className="text-xl font-semibold uppercase"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Contact Samaran Foods – Get in Touch for Fresh Dairy Products
          </h1>

          <h2
            className="text-md font-semibold uppercase"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Samaran Foods Industries – Ilayangudi, Tamil Nadu
          </h2>

          {/* ADDRESS */}
          <div className="flex items-start gap-2 text-gray-700 text-sm md:text-md">
            <MapPin className="mt-1 shrink-0" />

            <p>
              <strong>Address:</strong> Samaran Food Industries
              <br />
              Ilayangudi, Sivaganga District,
              <br />
              Tamil Nadu – 630702
            </p>
          </div>

          {/* PHONE */}
          <p className="flex items-center gap-2 text-gray-700 text-sm md:text-md">
            <Phone className="shrink-0" />

            <strong>Phone:</strong>

            <span>
              <a href="tel:+919629340194">9629340194</a>
              {", "}
              <a href="tel:+918489701768">8489701768</a>
            </span>
          </p>

          {/* EMAIL */}
          <p className="flex items-center gap-2 text-gray-700 text-sm md:text-md">
            <Mail className="shrink-0" />

            <strong>Email:</strong>

            <a href="mailto:nammasamarankulfi@gmail.com">
              nammasamarankulfi@gmail.com
            </a>
          </p>

          {/* DESCRIPTION */}
          <p className="text-gray-600 text-sm md:text-md">
            Contact us for fresh and hygienic <strong>dairy products</strong>{" "}
            including
            <strong> kulfi</strong>, <strong>paneer</strong>,{" "}
            <strong>honey</strong> and
            <strong> milk</strong>. We are committed to providing high-quality
            products with authentic taste.
          </p>
        </motion.div>

        {/* RIGHT SECTION - CONTACT FORM */}
        <div className="min-h-[520px]">
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default ContactPageClient;
