"use client";
import { motion } from "motion/react";
import homeSectionBgDes from "../public/homeSectionBgDes.webp";
import homeSectionBgMob from "../public/homeSetionBgMob.webp";
import Link from "next/link";
import Image, { getImageProps } from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const HomeSection = () => {
  return (
    <div
      className="min-h-screen md:min-h-[80vh] lg:min-h-[95vh] relative text-white"
      id="homeSection"
    >
      {/* LCP IMAGE - DESKTOP */}
      <Image
        src="/homeSectionBgDes.webp"
        alt="Samaran Products"
        title="Samaran Product"
        fill
        priority
        sizes="(max-width: 767px) 0px, 100vw"
        className="hidden object-cover object-center md:block"
      />

      {/* LCP IMAGE - MOBILE */}
      <Image
        src="/homeSetionBgMob.webp"
        alt="Samaran Products"
        title="Samaran Product"
        fill
        priority
        sizes="(width: 767px) 0px, 50vw"
        className="object-cover object-center md:hidden"
      />

      <div className="absolute inset-0 bg-black/30" aria-hidden="true" />

      <main className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center relative z-10">
        <motion.section
          className="text-left md:pl-4"
          initial="hidden"
          animate="show"
          variants={fadeUp}
        >
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-serif leading-tight mt-13 mb-3"
            style={{
              fontFamily: "var(--font-berkshire)",
              textShadow: "3px 3px 8px rgba(0,0,0,0.6)",
            }}
          >
            Samaran Pure Dairy. <br />
            Real Taste.
            <br /> <span className="block">Fresh &amp; Trusted Products</span>
          </h1>

          <h2
            className="max-w-lg text-md opacity-90 mb-6"
            style={{ fontFamily: "var(--font-poppins)", fontStyle: "italic" }}
          >
            Freshly crafted kulfi, paneer, and other milk products made with
            100% pure milk by Samaran.
            <br /> Bringing traditional dairy goodness with modern hygiene and
            consistency.
          </h2>

          <div className="flex gap-4 flex-wrap">
            <Link
              href="/products"
              className="
    inline-flex items-center
    bg-white text-green-700
    px-6 py-3 rounded-full
    font-medium shadow
    transition-transform duration-300
    hover:scale-105 active:scale-95
  "
            >
              View Products
            </Link>

            <Link
              href="/contact"
              className="
    inline-flex items-center
    bg-transparent border border-white text-white
    px-6 py-3 rounded-full
    font-medium shadow
    transition-transform duration-300
    hover:scale-105 active:scale-95
  "
            >
              Enquire Now
            </Link>
          </div>
        </motion.section>

        <aside className="relative flex flex-col items-center md:items-end mb-50">
          <motion.blockquote
            className="text-xl sm:text-2xl font-serif text-right max-w-xs relative -bottom-58 lg:left-30 left-0 lg:bottom-1 md:max-w-md"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 1, delay: 0.3 }}
            style={{
              fontFamily: "var(--font-catamaran)",
              textShadow: "3px 3px 8px rgba(0,0,0,0.6)",
            }}
          >
            &ldquo;ஆரோக்கியமான உணவு <br /> ஆரோக்கியமான வாழ்க்கை.&rdquo;
          </motion.blockquote>
        </aside>
      </main>
    </div>
  );
};

export default HomeSection;
