"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Phone } from "lucide-react";
import { gtmEvent } from "@/lib/gtm";

const NAV_ITEMS = ["Services", "Portfolio", "Reviews", "FAQ", "Contact"];
const PHONE_HREF = "tel:+14706297525";
const PHONE_DISPLAY = "+1 470 629 7525";

interface HeaderProps {
  solid?: boolean;
}

function Header({ solid = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isSolid = solid || scrolled;

  useEffect(() => {
    if (solid) return;
    const onScroll = () => setScrolled(window.scrollY > 150);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [solid]);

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

  const handleScroll = (id: string) => {
    const targetId = id.toLowerCase();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      setMenuOpen(false);
    } else {
      window.location.href = `/#${targetId}`;
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-40 transition-all duration-400 h-20 ${
          isSolid
            ? "bg-[#ae7b46] shadow-md"
            : "bg-linear-to-b from-neutral-900/70 to-transparent"
        }`}
      >
        <div className="lg:container mx-auto px-6 py-1 flex items-center justify-between relative">
          <button
            onClick={() => handleScroll("hero")}
            className="flex flex-col leading-tight cursor-pointer"
          >
            <Image
              src="/fixright-handyman-nashville.png"
              alt="FixRight Handyman Services Nashville"
              width={180}
              height={72}
              priority
              className="h-18 w-auto"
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
            href={PHONE_HREF}
            onClick={() => gtmEvent("phone_click", { location: "header" })}
            className="hidden lg:flex items-center px-4 py-1 border transition border-white text-white bg-black/20 hover:bg-black hover:border-black hover:text-white duration-400"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </header>

      <a
        href={PHONE_HREF}
        onClick={() => gtmEvent("phone_click", { location: "header-mobile" })}
        aria-label="Call FixRight"
        className={`fixed top-4 right-16 w-10 h-10 flex items-center justify-center z-50 lg:hidden transition-colors duration-300 ${
          menuOpen ? "text-gray-950" : "text-white"
        }`}
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
      </a>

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
            href={PHONE_HREF}
            onClick={() => gtmEvent("phone_click", { location: "burger-menu" })}
            className="mt-auto border py-2 flex justify-center border-black text-black  hover:bg-black hover:border-black hover:text-white duration-400"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </aside>
    </>
  );
}

export default Header;
