"use client";

import { motion } from "framer-motion";
import { Variants } from "framer-motion";

const letter: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1], // ✅
    },
  },
};

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
    },
  },
};

const renderText = (text: string) =>
  text.split("").map((char, index) => (
    <motion.span key={index} variants={letter} className="inline-block">
      {char === " " ? "\u00A0" : char}
    </motion.span>
  ));

function HeroTitle() {
  return (
    <motion.h1
      variants={container}
      initial="hidden"
      animate="visible"
      className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl uppercase font-semibold text-center mb-2 text-shadow-2xl text-white"
    >
      {renderText("FixRight ")}
      <span className="text-rose-500">
        {renderText("Handyman")}
        <br />
        {renderText(" Service")}
      </span>
      {renderText(" in Nashville")}
    </motion.h1>
  );
}

export default HeroTitle;
