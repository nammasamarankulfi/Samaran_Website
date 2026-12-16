

function BrandIntro() {
  return (
      <section className="bg-[#1B4332] text-white py-16 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16">

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">

            <div className="md:col-span-7">
              <p className="text-xs tracking-[0.2em] uppercase text-[#B5CFB9]" lang="en">
                Who We Are
              </p>

              <h2 className="text-2xl sm:text-5xl leading-tight font-medium mt-5 max-w-2xl">
                சுவையில் பாரம்பரியம்.
                <br />
                <span className="text-[#B5CFB9] italic">
                  தரத்தில் தனித்துவம்.
                </span>
              </h2>
            </div>

            <div className="md:col-span-5">
              <p className="text-sm sm:text-base leading-[1.9] text-white/75">
                Samaran Foods என்பது இளையான்குடியை மையமாகக் கொண்டு
                செயல்படும் பால் பொருள் தயாரிப்பு நிறுவனம். பால்,
                பன்னீர், குல்ஃபி மற்றும் தேன் போன்ற தயாரிப்புகள்
                மூலம் தரமான உணவுப் பொருட்களை மக்களிடம் கொண்டு
                சேர்க்கிறோம்.
              </p>
            </div>

          </div>

          <div className="grid lg:grid-cols-4 grid-cols-2 gap-5 sm:gap-10 mt-16 pt-5 border-t border-white/15">

            {[
              ["100%", "தரத்தின் மீது கவனம்"],
              ["தினசரி", "புதிய தயாரிப்புகள்"],
               ["இயற்கை", "சுவையும் தரமும்"],
              ["தமிழகம்", "எங்கள் விநியோக இலக்கு"],
            ].map(([number, label]) => (
              <div key={label}>
                <h3 className="text-2xl sm:text-4xl font-semibold">
                  {number}
                </h3>
                <p className="text-[10px] sm:text-sm text-white/65 mt-2">
                  {label}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>
  )
}

export default BrandIntro