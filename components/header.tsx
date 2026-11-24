"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const NAV_ITEMS = ["Services", "Portfolio", "Reviews", "FAQ", "Contact"];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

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

  const burgerColor = menuOpen ? "bg-gray-950" : "bg-white";

  // Sections only exist on the landing page; elsewhere, navigate home to the section.
  const handleScroll = (id: string) => {
    const sectionId = id.toLowerCase();
    setMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    router.push(sectionId === "hero" ? "/" : `/#${sectionId}`);
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-40 transition-all duration-400 h-20 ${
          scrolled
            ? "bg-[#ae7b46] shadow-md"
            : "bg-linear-to-b from-neutral-900/70 to-transparent"
        }`}
      >
        <div className="lg:container mx-auto px-6 py-1 flex items-center justify-between relative">
          <button
            onClick={() => handleScroll("hero")}
            className="flex flex-col leading-tight cursor-pointer relative h-18 w-32"
          >
            <Image
              src="/fixright-handyman-nashville.png"
              alt="FixRight Handyman Services Nashville"
              fill
              className="object-contain"
            />
          </button>

          <nav className="hidden lg:flex gap-8 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => handleScroll(item)}
                className="
                  relative
                  text-white
                  cursor-pointer
                  transition-colors
                  after:content-['']
                  after:absolute
                  after:left-1/2
                  after:bottom-0
                  after:h-0.5
                  after:w-0
                  after:bg-white
                  after:transition-all
                  after:duration-400
                  after:origin-center
                  hover:after:w-full
                  hover:after:left-0
                "
              >
                {item}
              </button>
            ))}
          </nav>

          <a
            href="tel:+16152439032"
            className="hidden lg:flex items-center px-4 py-1 border transition border-white text-white bg-black/20 hover:bg-black hover:border-black hover:text-white duration-400"
          >
            +1 (615) 243-9032
          </a>
        </div>
      </header>
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="fixed top-4 right-4 w-10 h-10 flex items-center justify-center z-50 lg:hidden cursor-pointer"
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
          transform transition-transform duration-400
          ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-6 flex flex-col h-full gap-8">
          <span className="text-xs tracking-widest text-gray-600">
            NAVIGATION
          </span>

          <nav className="flex flex-col gap-4 text-lg font-medium">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => handleScroll(item)}
                className="text-gray-800 hover:text-gray-400 duration-400 transition text-left cursor-pointer"
              >
                {item}
              </button>
            ))}
          </nav>

          <div>
            <span className="text-xs tracking-widest text-gray-600">
              SOCIALS
            </span>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href="https://www.instagram.com/__fixrightnashville__"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-800 hover:text-gray-400 duration-400 transition text-lg "
              >
                Instagram
              </a>
              {/*
              <a
                href="#"
                className="text-gray-800 hover:text-gray-400 duration-400 transition text-lg "
              >
                Telegram
              </a>
               */}
            </div>
          </div>

          <a
            href="tel:+16152439032"
            className="mt-auto border py-2 flex justify-center border-black text-black  hover:bg-black hover:border-black hover:text-white duration-400"
          >
            +1 (615) 243-9032
          </a>
        </div>
      </aside>
    </>
  );
}

export default Header;
