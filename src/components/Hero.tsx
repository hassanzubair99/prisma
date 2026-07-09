import { motion } from "motion/react";
import { Navbar } from "./Navbar";
import { WordsPullUp } from "./WordsPullUp";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="h-screen p-4 md:p-6">
      <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden">
        <Navbar />
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
        <div className="absolute inset-0 noise-overlay opacity-[0.7] mix-blend-overlay pointer-events-none" />

        <div className="absolute bottom-10 left-6 right-6 grid grid-cols-12 gap-6 items-end pb-8">
          <div className="col-span-12 lg:col-span-8">
            <WordsPullUp
              text="Prisma"
              className="text-[19vw] font-medium leading-[0.85] tracking-[-0.07em] text-[#E1E0CC]"
              showAsterisk
            />
          </div>
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <motion.p
              className="text-[#DEDBC8]/70 text-sm md:text-base leading-[1.2]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Prisma is a worldwide network of visual artists, filmmakers and storytellers bound not by place, status or labels but by passion and hunger to unlock potential through our unique perspectives.
            </motion.p>
            <motion.button
              className="bg-[#DEDBC8] text-black rounded-full px-6 py-2 flex items-center justify-between gap-4 font-medium group w-fit"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              Join the lab
              <div className="bg-black rounded-full w-10 h-10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ArrowRight className="w-5 h-5 text-[#DEDBC8]" />
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
