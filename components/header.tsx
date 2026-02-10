"use client";

import { useState, useEffect } from "react";

const NAV_ITEMS = ["Services", "Portfolio", "Reviews", "FAQ", "Contact"];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 150);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => setMenuOpen(false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  const burgerColor = menuOpen
    ? "bg-gray-950"
    : scrolled
      ? "bg-gray-950"
      : "bg-white";

  const handleScroll = (id: string) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-md"
            : "bg-linear-to-b from-neutral-900/90 to-transparent"
        }`}
      >
        <div className="lg:container mx-auto px-6 py-3 flex items-center justify-between relative">
          <a href="#" className="flex flex-col leading-tight">
            <span
              className={`text-xl font-bold tracking-wide transition-colors ${
                scrolled ? "text-rose-500" : "text-white"
              }`}
            >
              FixRight Nashville
            </span>
            <span
              className={`text-sm transition-colors ${
                scrolled ? "text-gray-700" : "text-white/90"
              }`}
            >
              Home Repairs • Furniture Assembly
            </span>
          </a>

          <nav className="hidden lg:flex gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => handleScroll(item)}
                className={`transition ${
                  scrolled
                    ? "text-gray-700 hover:text-rose-500"
                    : "text-white hover:text-rose-500"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          <a
            href="tel:+14706297525"
            className={`hidden lg:flex items-center px-4 py-1 border transition ${
              scrolled
                ? "border-gray-700 text-gray-700 hover:bg-rose-500 hover:border-rose-500 hover:text-white"
                : "border-white text-white hover:bg-rose-500 hover:border-rose-500 hover:text-white"
            }`}
          >
            +1 470 629 7525
          </a>
        </div>
      </header>
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="fixed top-4 right-4 w-8 h-8 flex items-center justify-center z-50 lg:hidden"
        aria-label="Toggle menu"
      >
        <span
          className={`absolute w-6 h-0.5 transition-all duration-300 ${
            menuOpen ? "rotate-45" : "-translate-y-2"
          } ${burgerColor}`}
        />
        <span
          className={`absolute w-6 h-0.5 transition-opacity duration-200 ${
            menuOpen ? "opacity-0" : "opacity-100"
          } ${burgerColor}`}
        />
        <span
          className={`absolute w-6 h-0.5 transition-all duration-300 ${
            menuOpen ? "-rotate-45" : "translate-y-2"
          } ${burgerColor}`}
        />
      </button>

      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      <aside
        className={`fixed top-0 right-0 h-screen w-72 bg-white z-40
          transform transition-transform duration-300
          ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-6 flex flex-col h-full gap-8">
          <span className="text-xs tracking-widest text-gray-400">
            NAVIGATION
          </span>

          <nav className="flex flex-col gap-4 text-lg font-medium">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => handleScroll(item)}
                className="text-gray-800 hover:text-rose-500 transition text-left"
              >
                {item}
              </button>
            ))}
          </nav>

          <div>
            <span className="text-xs tracking-widest text-gray-400">
              SOCIALS
            </span>
            <div className="mt-4 flex flex-col gap-3">
              <a href="#" className="hover:text-rose-500 transition">
                Instagram
              </a>
              <a href="#" className="hover:text-rose-500 transition">
                Telegram
              </a>
            </div>
          </div>

          <a
            href="tel:+14706297525"
            className="mt-auto border border-gray-800 px-4 py-2 text-center
              hover:bg-rose-500 hover:border-rose-500 hover:text-white transition"
          >
            +1 470 629 7525
          </a>
        </div>
      </aside>
    </>
  );
}

export default Header;
