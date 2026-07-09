import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { WordsPullUpMultiStyle } from "./WordsPullUpMultiStyle";
import { AnimatedLetter } from "./AnimatedLetter";

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const text = "Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals.";
  
  const characters = text.split("");

  return (
    <section className="bg-black py-20 px-6">
      <div className="bg-[#101010] max-w-6xl mx-auto rounded-3xl p-12 text-center">
        <p className="text-[#DEDBC8] text-xs mb-6">Visual arts</p>
        <div className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl leading-[0.9] text-[#E1E0CC] mb-12">
            <WordsPullUpMultiStyle
              segments={[
                { text: "I am Marcus Chen,", className: "font-normal" },
                { text: "a self-taught director.", className: "font-serif italic" },
                { text: "I have skills in color grading, visual effects, and narrative design.", className: "font-normal" },
              ]}
            />
        </div>
        
        <div ref={containerRef} className="mt-12 text-[#DEDBC8] text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
          {characters.map((char, i) => {
            const start = i / characters.length - 0.1;
            const end = i / characters.length + 0.05;
            const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);
            return (
              <AnimatedLetter key={i} char={char} opacity={opacity} />
            );
          })}
        </div>
      </div>
    </section>
  );
}
