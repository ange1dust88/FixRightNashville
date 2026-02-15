"use client";

import { motion } from "framer-motion";
import { Variants } from "framer-motion";

const letter: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.1, ease: [0.3, 0, 0.1, 0.5] },
  },
};

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035 } },
};

const renderWord = (word: string) => (
  <motion.span className="inline-block mr-2 lg:mr-6" key={word}>
    {word.split("").map((char, idx) => (
      <motion.span key={idx} variants={letter} className="inline-block">
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </motion.span>
);

const renderText = (text: string) => text.split(" ").map(renderWord);

function HeroTitle() {
  return (
    <motion.h1
      variants={container}
      initial="hidden"
      animate="visible"
      className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl uppercase font-semibold text-center mb-2 text-shadow-2xl text-white whitespace-normal wrap-break-word"
    >
      {renderText("FixRight")}
      {renderText("Handyman")}
      <br />
      {renderText("Service in Nashville")}
    </motion.h1>
  );
}

export default HeroTitle;
