

const Mission = () => {
  return (
    <section className="relative w-full bg-[#173D2D] text-white py-10 sm:py-15 overflow-clip">

        <div className="absolute -right-40 -top-40 w-[500px] h-[500px] rounded-full border border-white/[0.07]" />
        <div className="absolute -right-20 -top-20 w-[300px] h-[300px] rounded-full border border-white/[0.07]" />

        <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 relative">

          <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-15">

            <p className="text-xs tracking-[0.25em] uppercase text-[#B2CDB5]" lang="en">
              What Drives Us
            </p>

            <h2 className="text-2xl sm:text-6xl font-semibold tracking-tight mt-5">
              எங்கள் நோக்கமும்
              <br />
              <span className="italic font-normal text-[#B2CDB5]">
                எங்கள் பார்வையும்.
              </span>
            </h2>

          </div>

          <div className="grid md:grid-cols-2 gap-12 md:gap-20">

            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#B2CDB5]">
                01 / Our Mission
              </span>

              <h3 className="text-3xl font-semibold mt-6">
                எங்கள் நோக்கம்
              </h3>

              <p className="text-base sm:text-lg text-white/70 leading-[1.9] mt-6">
                தரமான, சுத்தமான மற்றும் நம்பிக்கையான உணவுப்
                பொருட்களை ஒவ்வொரு குடும்பத்திற்கும் கொண்டு
                சேர்ப்பதே எங்கள் முக்கிய நோக்கம்.
              </p>
            </div>

            <div className="md:border-l md:border-white/15 md:pl-16">
              <span className="text-xs uppercase tracking-[0.2em] text-[#B2CDB5]">
                02 / Our Vision
              </span>

              <h3 className="text-3xl font-semibold mt-6">
                எங்கள் பார்வை
              </h3>

              <p className="text-base sm:text-lg text-white/70 leading-[1.9] mt-6">
                தரம் மற்றும் வாடிக்கையாளர் நம்பிக்கையின் மூலம்
                தமிழகத்தின் நம்பகமான உணவுப் பொருள் பிராண்டுகளில்
                ஒன்றாக வளர்வதே எங்கள் எதிர்கால இலக்கு.
              </p>
            </div>

          </div>

    
        </div>
      </section>
  )
}

export default Mission