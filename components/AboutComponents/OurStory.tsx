"use client"

import { motion } from "motion/react";

function OurStory() {
  return (
    <section className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 py-10 sm:py-15">

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <p className="text-xs tracking-[0.2em] uppercase font-semibold text-[#64866E]" lang="en">
              Our Story
            </p>

            <h2 className="text-2xl sm:text-6xl leading-[1.12] tracking-tight font-semibold mt-5">
              ஒரு சிறிய
              
              தொடக்கம்.
              <br />
              <span className="text-[#76917B] italic font-normal">
                ஒரு பெரிய கனவு.
              </span>
            </h2>
          </motion.div>

          <motion.div
            
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-7 lg:pt-12"
          >
            <p className="text-lg sm:text-xl leading-[1.9] text-[#405346]">
              Samaran Foods-ன் பயணம் தரமான உணவுப் பொருட்களை
              மக்களிடம் கொண்டு சேர்க்க வேண்டும் என்ற நோக்கத்துடன்
              தொடங்கியது.
            </p>

            <p className="mt-7 text-base leading-[2] text-[#68746A]">
              வாடிக்கையாளர்களின் நம்பிக்கையை அடிப்படையாகக் கொண்டு,
              பாரம்பரிய சுவை மற்றும் நவீன தயாரிப்பு நடைமுறைகளை
              ஒன்றிணைத்து தொடர்ந்து வளர்ந்து வருகிறோம். ஒவ்வொரு
              தயாரிப்பிலும் தரம், சுத்தம் மற்றும் வாடிக்கையாளர்
              திருப்திக்கு முக்கியத்துவம் அளிக்கிறோம்.
            </p>

            <div className="flex items-center gap-4 mt-10">
              <div className="w-12 h-px bg-[#64866E]" />
              <span className="text-xs uppercase tracking-[0.2em] text-[#64866E]" lang="en">
                Our Journey Continues
              </span>
            </div>
          </motion.div>

        </div>
      </section>
  )
}

export default OurStory