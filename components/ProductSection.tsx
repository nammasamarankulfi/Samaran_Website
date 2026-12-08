"use client";

import { motion } from "framer-motion";
import { Button } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

import productSectionBg from "../public/productSectionBg.webp";

import { HomeProductsData } from "@/data/HomePageData";

const ProductSection = () => {
  return (
    <>
      {/* PRODUCT SECTION */}
      <section className="w-full py-10 min-h-[90vh] relative bg-cover bg-center bg-no-repeat px-6">
        <Image
          src={productSectionBg}
          alt="Product section background"
          fill
          className="object-cover object-center -z-10"
        />
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative">
          <h2
            className="text-center text-4xl font-bold text-white mb-14"
            style={{ fontFamily: "Berkshire Swash" }}
          >
            Our Products
          </h2>

          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
            {HomeProductsData.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{
                  rotateX: 10,
                  rotateY: -10,
                  scale: 1.03,
                }}
                className="relative bg-white/60 rounded-3xl p-5 shadow-2xl transform-gpu perspective-1000 backdrop-blur-md overflow-visible"
              >
                {/* BEST SALE BADGE */}
                {item.badge && (
                  <div
                    className="
      absolute top-0 left-0 z-30
      w-[85px]
      bg-gradient-to-br from-[#F8E7B0] via-[#D4AF62] to-[#A87927]
      text-[#241707]
      px-3 py-2
      text-center
      shadow-[0_5px_18px_rgba(0,0,0,0.25)]
      border border-[#FBE9B6]
      rounded-sm
      transition-all duration-300
      hover:scale-105
    "
                    style={{ fontFamily: "var(--font-oswald)" }}
                  >
                    <div className="text-xl font-bold leading-tight tracking-wider">
                      {item.badge}
                    </div>
                  </div>
                )}

                {/* PRODUCT IMAGE */}
                <Image
                  src={item.img}
                  alt={item.title}
                  title={item.title}
                  width={600}
                  height={400}
                  loading="lazy"
                  className="w-full h-72 object-cover rounded-xl mb-5"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />

                {/* PRODUCT TITLE */}
                <h3 className="text-3xl font-berkshire text-gray-800 mb-2">
                  {item.title}
                </h3>

                {/* PRODUCT DESCRIPTION */}
                <p
                  className="text-gray-800 text-md leading-relaxed mb-4"
                  style={{ fontFamily: "Catamaran" }}
                >
                  {item.description}
                </p>

                <Link
                  href="/samaran-dairy-products"
                  className="mt-1 block w-full font-oswald bg-[#166534] hover:bg-[#14532d] transition-colors text-white text-center py-3 rounded-xl "
                 
                >
                  More Details
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductSection;
