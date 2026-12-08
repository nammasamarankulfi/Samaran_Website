
"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

const HomeSection = () => {
  return (
    <section
      id="homeSection"
      className="relative isolate min-h-[650px] lg:min-h-[700px] lg:min-h-screen overflow-hidden text-white"
    >
      {/* Desktop Background */}
      <Image
        src="/nammaSamaranProduct.webp"
        alt="Samaran Products"
        fill
        priority
        sizes="80vw"
       
        className="hidden md:block object-cover object-center "
      />

      {/* Mobile Background */}
      <Image
        src="/nammaSamaranProductMob.webp"
        alt="Samaran Products"
        fill
        priority
        sizes="50vw"
        className="block md:hidden object-cover object-center"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 -z-0" />

      {/* Content */}
      <main className="relative z-10 max-w-7xl mx-auto min-h-[650px] lg:min-h-[700px] px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* Left Content */}
        <motion.div
          className="text-left md:pl-4"
          initial="hidden"
          animate="show"
          variants={fadeUp}
        >
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-tight mt-15 mb-5"
            style={{
              fontFamily: "var(--font-berkshire)",
              textShadow: "3px 3px 8px rgba(0,0,0,0.6)",
            }}
          >
            Samaran Pure Dairy.
            <br />
            Real Taste.
            <br />
            <span className="block">
              Fresh &amp; Trusted Products
            </span>
          </h1>

          <h2
            className="max-w-lg text-base sm:text-lg opacity-90 mb-60 md:mb-6"
            style={{
              fontFamily: "var(--font-poppins)",
              fontStyle: "italic",
              textShadow: "3px 3px 8px rgba(0,0,0,0.6)",
            }}
          >
            Freshly crafted kulfi, paneer, and other milk products made
            with 100% pure milk by Samaran.
            <br />
            Bringing traditional dairy goodness with modern hygiene
            and consistency.
          </h2>

          {/* Buttons */}
          <div className="flex gap-4 flex-wrap items-center ">
            <Link
              href="/samaran-dairy-products"
              className="bg-white text-green-700 px-6 py-3 rounded-full font-medium shadow transition-transform duration-300 hover:scale-105 active:scale-95"
            >
              View Products
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center bg-transparent border border-white text-white px-6 py-3 rounded-full font-medium shadow transition-transform duration-300 hover:scale-105 active:scale-95"
            >
              Enquire Now
            </Link>
          </div>
        </motion.div>

        {/* Right Content */}
        <aside className="relative flex items-center justify-center md:justify-end">
          <motion.blockquote
            className="text-xl sm:text-2xl font-serif text-right max-w-xs md:max-w-md"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            style={{
              fontFamily: "var(--font-catamaran)",
              textShadow: "3px 3px 8px rgba(0,0,0,0.6)",
            }}
          >
            &ldquo;ஆரோக்கியமான உணவு
            <br />
            ஆரோக்கியமான வாழ்க்கை.&rdquo;
          </motion.blockquote>
        </aside>
      </main>
    </section>
  );
};

export default HomeSection;
