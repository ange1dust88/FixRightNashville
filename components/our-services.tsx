import ServiceCard from "./ui/ServiceCard";
import RevealOnScroll from "./ui/RevealOnScroll";

function OurServices() {
  return (
    <section id="services" className="bg-[#edeae1] py-22">
      <div className="container mx-auto px-8 lg:px-16">
        <RevealOnScroll>
          <h2 className="uppercase text-gray-950 text-center pb-16 text-5xl font-semibold">
            list of services we provide
          </h2>
        </RevealOnScroll>

        <RevealOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              title="Interior Repairs"
              iconPath="M277.8 8.6c-12.3-11.4-31.3-11.4-43.5 0l-224 208c-9.6 9-12.8 22.9-8 35.1S18.8 272 32 272l16 0 0 176c0 35.3 28.7 64 64 64l288 0c35.3 0 64-28.7 64-64l0-176 16 0c13.2 0 25-8.1 29.8-20.3s1.6-26.2-8-35.1l-224-208zM240 320l32 0c26.5 0 48 21.5 48 48l0 96-128 0 0-96c0-26.5 21.5-48 48-48z"
              items={[
                "Drywall repair and painting",
                "Flooring repairs",
                "General home repairs",
              ]}
              imageSrc="/services-1.webp"
              alt="Interior repairs handyman service in Nashville, TN"
              href="/services/interior-repairs"
            />

            <ServiceCard
              title="Installation and Assembly"
              iconPath="M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 39.9l-29.9 51.8c-7.6 13.1-23.4 19.2-37.8 14.4l-67.8-22.5c-12.1 9.1-25.3 16.7-39.3 22.8l-14.4 69.9c-3.1 14.9-16.2 25.5-31.3 25.5l-59.8 0c-15.2 0-28.3-10.7-31.3-25.5l-14.4-69.9c-14.1-6-27.2-13.7-39.3-22.8L73.5 432.3c-14.4 4.8-30.2-1.2-37.8-14.4L5.8 366.1c-7.6-13.2-4.9-29.8 6.5-39.9l53.4-47.5c-.9-7.4-1.3-15-1.3-22.7s.5-15.3 1.3-22.7L12.3 185.8c-11.4-10.1-14-26.8-6.5-39.9L35.7 94.1c7.6-13.2 23.4-19.2 37.8-14.4l67.8 22.5c12.1-9.1 25.3-16.7 39.3-22.8L195.1 9.5zM256.3 336a80 80 0 1 0 -.6-160 80 80 0 1 0 .6 160z"
              items={[
                "Furniture assembly",
                "Shelving and storage installation",
                "TV mounting",
              ]}
              imageSrc="/services-2.jpg"
              alt="Installation and Assembly in Nashville, TN"
              href="/services/installation-assembly"
            />

            <ServiceCard
              title="Doors, Windows and Hardware"
              iconPath="M32 64C32 28.7 60.7 0 96 0L352 0c35.3 0 64 28.7 64 64l0 384c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32L32 64zM320 288a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"
              items={[
                "Door and window repair",
                "Lock and handle replacement",
                "Hinge repair and replacement",
              ]}
              imageSrc="/services-3.jpg"
              alt="Doors, Windows and Hardware handyman service in Nashville, TN"
              href="/services/doors-windows-hardware"
            />

            <ServiceCard
              title="Outdoor Maintenance"
              iconPath="M224-32c7 0 13.7 3.1 18.3 8.5l136 160c6.1 7.1 7.4 17.1 3.5 25.6S369.4 176 360 176l-24.9 0 75.2 88.5c6.1 7.1 7.4 17.1 3.5 25.6S401.4 304 392 304l-38.5 0 88.8 104.5c6.1 7.1 7.4 17.1 3.5 25.6S433.4 448 424 448l-168 0 0 64c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64-168 0c-9.4 0-17.9-5.4-21.8-13.9s-2.6-18.5 3.5-25.6L94.5 304 56 304c-9.4 0-17.9-5.4-21.8-13.9s-2.6-18.5 3.5-25.6L112.9 176 88 176c-9.4 0-17.9-5.4-21.8-13.9s-2.6-18.5 3.5-25.6l136-160C210.3-28.9 217-32 224-32z"
              items={[
                "Outdoor maintenance",
                "Fence repair and maintenance",
                "Gate adjustment and repair",
              ]}
              imageSrc="/services-4.jpg"
              alt="Outdoor Maintenance in Nashville, TN"
              href="/services/outdoor-maintenance"
            />

            <ServiceCard
              title="Custom Wall Printing"
              iconPath="M432 32H48C21.5 32 0 53.5 0 80v352c0 26.5 21.5 48 48 48h384c26.5 0 48-21.5 48-48V80c0-26.5-21.5-48-48-48zm-21.3 357.9l-85-127.5c-7.5-11.3-20.3-18.2-34.3-18.2s-26.8 6.9-34.3 18.2l-85 127.5c-6 9-15.4 14.3-25.5 14.3-10.1 0-19.5-5.3-25.5-14.3l-41-61.5c-4.5-6.8-11.7-10.8-19.6-10.8-7.9 0-15.1 4-19.6 10.8L20.3 368c-7.6 11.4-11.3 24.8-11.3 38.5V80c0-8.8 7.2-16 16-16h384c8.8 0 16 7.2 16 16v306.9c0-13.6-3.7-27-11.3-38.5zm-147.1-211.6c-17.6 0-32 14.4-32 32s14.4 32 32 32 32-14.4 32-32-14.4-32-32-32z"
              items={[
                "Custom murals and graphics",
                "UV-printed on any surface",
                "Long-lasting, fade-resistant",
              ]}
              imageSrc="/wallPainting/IMG_9194.JPG"
              alt="Custom wall printing and graphics in Nashville, TN"
              href="/services/custom-wall-printing"
            />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

export default OurServices;
