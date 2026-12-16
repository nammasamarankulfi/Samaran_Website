"use client"

import Image from 'next/image'

import { motion } from "motion/react";
import { ArrowRight } from 'lucide-react';

import { AboutProductPage } from '@/data/AboutPageData';
import { useRouter } from "next/navigation";


function AboutProducts() {
    const router = useRouter()
  return (
    <section className="bg-[#F0EDE4] py-10 sm:py-15">

        <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">

            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#64866E]" lang='en'>
                Made With Care
              </p>

              <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight mt-4">
                எங்கள் தயாரிப்புகள்
              </h2>

              <p className="text-sm text-[#778078] mt-4">
                ஒவ்வொரு தயாரிப்பிலும் தரத்தின் தனித்துவம்.
              </p>
            </div>

            <button
              onClick={() => router.push("/samaran-dairy-products")}
              className="flex items-center gap-3 text-sm font-semibold text-[#1B4332] group"
            >
              அனைத்தையும் பார்க்க
              <ArrowRight size={17} className="group-hover:translate-x-2 transition-transform" />
            </button>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7 gap-10">

            {AboutProductPage.map((item, index) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: index * 0.12 }}
                viewport={{ once: true }}
                onClick={() => router.push("/samaran-dairy-products")}
                className="group cursor-pointer"
              >

                <div className="relative overflow-hidden rounded-2xl bg-[#c6961c] aspect-[4/4.2]">

                  <Image
                    src={item.img}
                    alt={item.title}
                    width={800}
                    height={850}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* <span className="absolute top-5 left-5 text-xs font-semibold bg-white/90 text-[#1B4332] rounded-full px-4 py-2">
                    {item.number}
                  </span>

                  <div className="absolute bottom-5 right-5 bg-white w-11 h-11 rounded-full flex items-center justify-center group-hover:bg-[#1B4332] group-hover:text-white transition-colors">
                    <ArrowUpRight size={19} />
                  </div> */}

                </div>

                <div className="pt-5">
                  <p className="text-xs tracking-wide text-[#78917D]">
                    {item.subtitle}
                  </p>

                  <h3 className="text-3xl  font-berkshire text-[#1B4332] mt-2" lang='en'>
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#727D73] mt-2">
                    {item.desc}
                  </p>
                </div>

              </motion.article>
            ))}

          </div>
        </div>
      </section>
  )
}

export default AboutProducts