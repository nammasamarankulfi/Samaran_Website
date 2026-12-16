'use client'

import { motion } from "framer-motion";
import cowImg from "../public/cow.webp";
import grassImg from "../public/grass.webp";
import ContactForm from "./ContactForm";
import Image from "next/image";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const ContactSection = () => {
  return (
    <section className="w-full min-h-[70vh] bg-[#e9f5e9] relative py-10 ">
      <Image
        src={grassImg}
        width={1000}
        height={1000}
        loading="lazy"
        alt="grass image"
        className="absolute md:-bottom-30 lg:-bottom-50 -bottom-15 left-0 w-full h-auto z-0"
      />

      <Image
        src={cowImg}
        width={320}
        height={340}
        loading="lazy"
        alt="cow image"
        className="absolute md:-left-5 md:bottom-50 -top-6 md:top-5 -left-7 w-48 h-50 md:w-64 md:h-65 lg:w-80 lg:h-85 select-none"
      />

      <motion.div
        className="relative z-10 max-w-2xl mx-auto text-center px-4"
        variants={fadeUp}
        viewport={{ once: true, amount: 0.15 }}
        initial="hidden"
        whileInView="show"
      >
        <h2
          className="text-3xl md:text-4xl font-semibold text-black mt-15 md:mt-8"
          style={{ fontFamily: "Berkshire Swash" }}
        >
          Contact Us
        </h2>

        <p
          className="text-gray-700 mb-8 mt-5 "
          style={{ fontFamily: "poppies" }}
        >
          Distributors & retailers are welcome. Minimum order details on
          request.
        </p>

        {/* FORM START */}
        <ContactForm />
      </motion.div>
    </section>
  );
};

export default ContactSection;
