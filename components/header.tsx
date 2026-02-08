import React from "react";
import Link from "next/link";

function Header() {
  return (
    <header className="w-full bg-white shadow-md fixed top-0 z-50">
      <div className=" mx-auto relative flex items-center justify-between px-8 py-2">
        <div className="flex flex-col items-center justify-center text-gray-700">
          {" "}
          <h1 className="text-2xl font-bold tracking-wider text-rose-500">
            FixRight Nashville
          </h1>{" "}
          <h2 className=" tracking-tighter">
            {" "}
            Home Repairs • Furniture Assembly{" "}
          </h2>{" "}
        </div>

        <nav className=" absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:flex space-x-8">
          <Link
            href="#services"
            className="text-gray-700 hover:text-rose-500 transition"
          >
            Services
          </Link>
          <Link
            href="#portfolio"
            className="text-gray-700 hover:text-rose-500 transition"
          >
            Portfolio
          </Link>
          <Link
            href="#about"
            className="text-gray-700 hover:text-rose-500 transition"
          >
            About
          </Link>
          <Link
            href="#contact"
            className="text-gray-700 hover:text-rose-500 transition"
          >
            Contact
          </Link>
        </nav>

        <div className="hidden md:block">
          <a
            href="tel:+14706297525"
            className="flex items-center px-3 py-1 border-gray-700 border text-gray-700 rounded-lg hover:bg-rose-500 transition hover:border-red-500 hover:text-white"
          >
            +1 470 629 7525
          </a>
        </div>

        <div className="md:hidden">
          <button className="text-gray-700 focus:outline-none">☰</button>
        </div>
      </div>
    </header>
  );
}

export default Header;
