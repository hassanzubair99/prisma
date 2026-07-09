import { motion, useInView } from "motion/react";
import { useRef } from "react";

interface StyleSegment {
  text: string;
  className: string;
}

interface WordsPullUpMultiStyleProps {
  segments: StyleSegment[];
}

export function WordsPullUpMultiStyle({ segments }: WordsPullUpMultiStyleProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const wordVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 10 },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="inline-flex flex-wrap justify-center"
    >
      {segments.map((segment, sIndex) => {
        const words = segment.text.split(" ");
        return words.map((word, wIndex) => (
          <motion.span
            key={`${sIndex}-${wIndex}`}
            variants={wordVariants}
            className={`mr-2 last:mr-0 ${segment.className}`}
          >
            {word}
          </motion.span>
        ));
      })}
    </motion.div>
  );
}
