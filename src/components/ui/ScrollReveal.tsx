import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { spring, transition as motionTransition } from "../../lib/motion";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function ScrollReveal({ children, delay = 0, className = "" }: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{
        delay,
        opacity: motionTransition.reveal,
        y: spring.entrance,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
