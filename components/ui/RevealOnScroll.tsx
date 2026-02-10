"use client";

import { motion } from "framer-motion";
import React from "react";

interface RevealOnScrollProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
}

function RevealOnScroll({ children, delay = 0, y = 20 }: RevealOnScrollProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

export default RevealOnScroll;
