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
      ? "flex justify-center text-base px-4 md:py-2 lg:px-6 lg:py-3 lg:text-lg transition mx-auto mt-10 shadow uppercase  bg-white hover:bg-rose-500 hover:text-white duration-400 text-gray-950 "
      : "flex items-center px-4 py-2 text-lg uppercase border transition border-gray-700 text-gray-700 hover:bg-rose-500 hover:border-red-500 hover:text-white";

  return (
    <button onClick={handleScroll} className={className}>
      {children}
    </button>
  );
};

export default ScrollButton;
