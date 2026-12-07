"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const variants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 } }),
};

export function Reveal({ children, className, index = 0, as = "div" }: { children: ReactNode; className?: string; index?: number; as?: "div" | "li" | "section" }) {
  const Cmp = (motion as unknown as Record<string, typeof motion.div>)[as] ?? motion.div;
  return (
    <Cmp className={className} custom={index} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} variants={variants}>
      {children}
    </Cmp>
  );
}
