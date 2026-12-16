"use client"
import { principles } from '@/data/AboutPageData';
import { Milk } from 'lucide-react';
import { motion } from "motion/react";


function WhyChooseUs() {
  return (
      <section className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 py-10 sm:py-15">

        <div className="grid lg:grid-cols-12 gap-14">

          <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">

            <p className="text-xs tracking-[0.2em] font-semibold uppercase text-[#64866E]" lang='en'>
              Why Samaran
            </p>

            <h2 className="text-4xl sm:text-5xl leading-tight font-semibold mt-5">
              நம்பிக்கைக்கு
              <br />
              <span className="text-[#76917B] italic font-normal">
                ஒரு பெயர்.
              </span>
            </h2>

            <p className="mt-6 text-base leading-[1.9] text-[#68746A] max-w-sm">
              எங்கள் ஒவ்வொரு செயலிலும் தரம், சுத்தம் மற்றும்
              வாடிக்கையாளர்களின் நம்பிக்கையை முன்னிலைப்படுத்துகிறோம்.
            </p>

            <div className="mt-10 flex items-center gap-3 text-[#64866E]">
              <Milk size={22} />
              <span className="text-xs font-semibold tracking-widest uppercase">
                Quality In Every Product
              </span>
            </div>

          </div>

          <div className="lg:col-span-7 border-t border-[#D9DED5]">

            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55 }}
                  className="group py-8 border-b border-[#D9DED5] grid grid-cols-12 gap-4 items-start"
                >

                  <span className="col-span-2 text-sm font-mono text-[#8A9B8B] pt-2">
                    {item.number}
                  </span>

                  <div className="col-span-8">
                    <h3 className="text-xl sm:text-2xl font-semibold group-hover:text-[#64866E] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-sm leading-[1.8] text-[#758076] mt-3 max-w-md">
                      {item.desc}
                    </p>
                  </div>

                  <div className="col-span-2 flex justify-end">
                    <div className="w-11 h-11 rounded-full bg-[#EDF0E9] flex items-center justify-center text-[#52745B] group-hover:bg-[#1B4332] group-hover:text-white transition-all">
                      <Icon size={20} />
                    </div>
                  </div>

                </motion.div>
              );
            })}

          </div>
        </div>
      </section>
  )
}

export default WhyChooseUs