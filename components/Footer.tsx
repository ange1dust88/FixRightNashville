"use client";

import Link from "next/link";
import RevealOnScroll from "./ui/RevealOnScroll";
import { gtmEvent } from "@/lib/gtm";

function Footer() {
  return (
    <footer className="text-white pt-16 pb-8 bg-[#161615]">
      <div className="container mx-auto px-8 lg:px-16 flex flex-col md:flex-row justify-between gap-8 uppercase">
        <RevealOnScroll>
          <div className="flex flex-col">
            <h2 className="font-bold  text-4xl">FixRight </h2>
          </div>
        </RevealOnScroll>

        <div className="flex gap-8 lg:gap-32 flex-col lg:flex-row">
          <RevealOnScroll delay={0.3}>
            <div className="flex flex-col space-y-6">
              <div className="flex flex-col">
                <span className="font-semibold text-gray-300">Phone</span>{" "}
                <a
                  href="tel:+16152439032"
                  onClick={() =>
                    gtmEvent("phone_click", { location: "footer" })
                  }
                  className="hover:text-gray-300/70 transition duration-400"
                >
                  +1 (615) 243-9032
                </a>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-gray-300">Email</span>{" "}
                <a
                  href="mailto:fixrightnashville@gmail.com"
                  className="hover:text-gray-300/70 transition duration-400"
                >
                  fixrightnashville@gmail.com
                </a>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-gray-300">
                  Working Hours
                </span>
                <div className="flex items-center gap-1">
                  <time dateTime="08:00">8:00</time> -{" "}
                  <time dateTime="18:00">18:00</time> Mon-Sun
                </div>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.6}>
            <div className="flex flex-col space-y-2">
              <span className="font-semibold">Social Media</span>
              <div className="flex flex-col space-y-1">
                <a
                  className="hover:text-gray-300/70 transition duration-400"
                  href="https://www.instagram.com/__fixrightnashville__"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
                {/*
                <a
                  href="#"
                  className="hover:text-gray-300/70 transition duration-400"
                >
                  WhatsApp
                </a>
                <a
                  href="https://www.facebook.com/"
                  className="hover:text-gray-300/70 transition duration-400"
                >
                  FaceBook
                </a>
                 */}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
      <RevealOnScroll delay={0.9}>
        <div className="container mx-auto mt-8 text-sm text-white border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-3 text-center">
          <span>© 2026 FixRight. All rights reserved.</span>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="hover:text-gray-300/70 transition duration-400"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-gray-300/70 transition duration-400"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </RevealOnScroll>
    </footer>
  );
}

export default Footer;
