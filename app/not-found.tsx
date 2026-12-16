
import Link from "next/link";
import { Home, SearchX, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#FAFCF8] flex items-center justify-center px-6">

      {/* Background Decorations */}
      <div className="absolute -top-40 -right-32 h-[450px] w-[450px] rounded-full bg-green-100/50 blur-[100px]" />
      <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-lime-100/40 blur-[100px]" />

      {/* Decorative Circles */}
      <div className="absolute top-[18%] left-[12%] h-3 w-3 rounded-full bg-green-400/40 animate-pulse" />
      <div className="absolute bottom-[20%] right-[14%] h-5 w-5 rounded-full border border-green-300/60" />

      <div className="relative z-10 pt-30 lg:pt-10 mx-auto w-full max-w-3xl text-center">

      
        {/* 404 */}
        <div className="relative">
          <h1 className="select-none text-[130px] leading-[0.9] font-black tracking-[-0.09em] text-transparent bg-clip-text bg-gradient-to-b from-green-700 via-green-600 to-green-400 sm:text-[200px]">
            404
          </h1>

          <span className="absolute right-[16%] top-[5%] h-3 w-3 rounded-full bg-lime-400" />
        </div>

        {/* Content */}
        <div className="mt-10 space-y-5">

          <div className="inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-green-600" />
            <span className="text-xs font-semibold tracking-[0.15em] text-green-800 uppercase">
              Freshness Not Found
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-[#173D27] sm:text-5xl">
            Oops! This Page
            <span className="block mt-2 text-green-600">
              Has Gone Missing.
            </span>
          </h2>

          <p className="mx-auto max-w-lg text-sm leading-7 text-gray-500 sm:text-base">
            Looks like the page you're searching for isn't here.
            Let's get you back to discovering fresh and natural goodness
            with Samaran Foods.
          </p>

        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center mb-10">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 rounded-full bg-green-700 px-8 py-4 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(21,128,61,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-green-800 hover:shadow-[0_15px_35px_rgba(21,128,61,0.25)]"
          >
            <Home size={18} />
            Back to Home
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

      </div>
    </main>
  );
}
