"use client"

import { motion } from "motion/react";
import Image from 'next/image';
import ownerImg from "../../public/owner_img.webp";
import { Sparkles } from 'lucide-react';


function AboutHero() {
  return (
    <section className="relative max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pt-28 lg:pt-36 pb-20">

        <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#557763]">
         
          <h2 lang="en">Samaran Foods
            <span> / </span>
          About Us

          </h2>
          
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center mt-5">

          <motion.div
            
            initial="hidden"
            animate="show"
            className="lg:col-span-7"
          >
         

            <h1 className="text-[clamp(2rem,5vw,6.8rem)] leading-[1.02] tracking-[-0.065em] font-semibold">
               பாரம்பரியத்தின்
              <br />
              <span className="text-[#63846D] italic font-normal">
                மணம் மாறாத
              </span>
              <br />
              உண்மையான சுவை.
            </h1>

            <p className="max-w-xl mt-8 text-base sm:text-lg leading-[1.9] text-[#59675C]">
              இயற்கையின் தூய்மையையும் பாரம்பரிய சுவையையும் ஒன்றிணைத்து,
              ஒவ்வொரு குடும்பத்திற்கும் தரமான உணவுப் பொருட்களை
              வழங்குவதே Samaran Foods-ன் நோக்கம்.
            </p>

         
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative max-w-[490px] mx-auto">



              <div className="relative rounded-3xl overflow-hidden bg-[#E8E5D9]">
                <Image
                  src={ownerImg}
                  alt="Samaran Foods Founder"
                  title="Samaran Foods Founder"
                  width={800}
                  height={1000}
                  priority
                  sizes="(max-width: 1024px) 100vw, 490px"
                  className="w-full h-[440px] sm:h-[570px] object-cover object-top"
                />
              </div>

              <div className="absolute -bottom-5 right-0 bg-white p-5 sm:p-6 shadow-xl shadow-[#1B4332]/10 rounded-xl w-[180px] lg:w-[230px]">
                <div className="flex items-center gap-2 text-[#64866E]">
                  <Sparkles size={16} />
                  <span className="text-[10px] font-bold tracking-widest uppercase" lang="en">
                    Our Philosophy
                  </span>
                </div>
                <p className="mt-3 lg:text-lg text-md font-semibold leading-snug">
                  தரம் என்பது எங்கள்
                  <span className="text-[#63846D]  text-md"> அடையாளம்.</span>
                </p>
              </div>

              
            </div>
          </motion.div>

        </div>
      </section>
  )
}

export default AboutHero