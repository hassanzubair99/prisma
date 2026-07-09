import { motion } from "motion/react";

interface AnimatedLetterProps {
  char: string;
  opacity: any;
}

export function AnimatedLetter({ char, opacity }: AnimatedLetterProps) {
  return (
    <motion.span style={{ opacity }}>{char}</motion.span>
  );
}
