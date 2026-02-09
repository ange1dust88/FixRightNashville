"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`w-full fixed top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto relative flex items-center justify-between px-8 py-2">
        <div className="flex flex-col items-center justify-center text-gray-700">
          <h1
            className={`text-2xl font-bold tracking-wider transition-colors duration-300 ${
              scrolled ? "text-rose-500" : "text-white"
            }`}
          >
            FixRight Nashville
          </h1>
          <h2
            className={`tracking-tighter transition-colors duration-300 ${
              scrolled ? "text-gray-700" : "text-white"
            }`}
          >
            Home Repairs • Furniture Assembly
          </h2>
        </div>

        <nav className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:flex space-x-8">
          {["Services", "Portfolio", "About", "Contact"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`transition ${
                scrolled
                  ? "text-gray-700 hover:text-rose-500"
                  : "text-white hover:text-rose-300"
              }`}
            >
              {item}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="tel:+14706297525"
            className={`flex items-center px-3 py-1 border rounded-lg transition ${
              scrolled
                ? "border-gray-700 text-gray-700 hover:bg-rose-500 hover:border-red-500 hover:text-white"
                : "border-white text-white hover:bg-rose-500 hover:border-red-500 hover:text-white"
            }`}
          >
            +1 470 629 7525
          </a>
        </div>

        <div className="md:hidden">
          <button
            className={`focus:outline-none ${scrolled ? "text-gray-700" : "text-white"}`}
          >
            ☰
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
