"use client";

import React from "react";

interface ScrollButtonProps {
  id: string;
  variant?: "ghost" | "white";
  children: React.ReactNode;
}

const ScrollButton = ({ id, variant, children }: ScrollButtonProps) => {
  const handleScroll = () => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const className =
    variant === "white"
      ? "flex justify-center text-base px-4 py-2  md:py-2 lg:px-6 lg:py-3 lg:text-lg transition mx-auto mt-10 shadow uppercase  bg-white hover:bg-black hover:text-white duration-400 text-gray-950 cursor-pointer"
      : "flex items-center px-4 py-2 text-lg uppercase border border-black text-black  hover:bg-black hover:border-black hover:text-white duration-400 cursor-pointer";

  return (
    <button onClick={handleScroll} className={className}>
      {children}
    </button>
  );
};
export default ScrollButton;
