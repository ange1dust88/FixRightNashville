import RevealOnScroll from "./ui/RevealOnScroll";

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
                  href="tel:+14706297525"
                  className="hover:text-gray-300/70 transition duration-400"
                >
                  +1 470 629 7525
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
        <div className="container mx-auto  mt-8 text-sm text-white text-center border-t pt-8">
          © 2026 FixRight. All rights reserved.
        </div>
      </RevealOnScroll>
    </footer>
  );
}

export default Footer;
