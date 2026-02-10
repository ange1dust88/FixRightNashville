"use client";
import React from "react";
import TestimonialsCard from "./ui/TestimonialsCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import RevealOnScroll from "./ui/RevealOnScroll";

function Testimonials() {
  return (
    <section className="py-22 container mx-auto px-8 lg:px-16" id="reviews">
      <RevealOnScroll>
        <h2 className="uppercase text-gray-950 text-center mb-4 text-5xl font-semibold">
          What <span className="text-rose-500">Our Customers</span> Are Saying
        </h2>
        <p className="text-center mb-16 text-lg">
          Reviews from{" "}
          <a
            href=" https://www.thumbtack.com/tn/antioch/handyman/fixright-nashville/service/562898019708526607"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-rose-500 duration-200"
          >
            Thumbtack
          </a>
        </p>
      </RevealOnScroll>

      <RevealOnScroll>
        <Carousel
          className="w-full relative"
          opts={{
            align: "start",
            slidesToScroll: 1,
          }}
          plugins={[
            Autoplay({
              delay: 6000,
            }),
          ]}
        >
          <CarouselContent className="-ml-4">
            <CarouselItem className="pl-4 basis-1/1 md:basis-1/2 lg:basis-1/4">
              <TestimonialsCard
                name="Liudmyla L."
                rating={5}
                text="Artur helped us with a bunch of small home fixes — tightening cabinets, adjusting a door, patching a few marks in the drywall. He handled everything with care and didn’t overcharge. Really appreciate good honest work like this."
                img={"testimonials/testi-2.webp"}
              />
            </CarouselItem>
            <CarouselItem className="pl-4  basis-1/1 md:basis-1/2 lg:basis-1/4">
              <TestimonialsCard
                name="Tetiana Y."
                rating={5}
                text="Artur did a great job fixing a hole in our drywall. Showed up on time, worked quick, and the patch looks perfect — you can’t even tell anything was there. Super friendly guy too. Would definitely hire him again"
                img={"testimonials/testi-3.webp"}
              />
            </CarouselItem>
            <CarouselItem className=" pl-4 basis-1/1 md:basis-1/2 lg:basis-1/4">
              <TestimonialsCard
                name="Julia S."
                rating={5}
                text="Hired Artur to paint our guest bedroom and I’m really happy with the result. Clean lines, no mess, and he finished faster than I expected. The room looks brand new now. Highly recommend!"
                img={"testimonials/testi-4.webp"}
              />
            </CarouselItem>
            <CarouselItem className="pl-4  basis-1/1 md:basis-1/2 lg:basis-1/4">
              <TestimonialsCard
                name="Andrew W."
                rating={5}
                text="I needed some shelves and a dresser put together, and Artur knocked it out with no trouble at all. He came prepared, set everything up solid, and even cleaned up the packaging. Great service!"
                img={"testimonials/testi-5.webp"}
              />
            </CarouselItem>
            <CarouselItem className="pl-4  basis-1/1 md:basis-1/2 lg:basis-1/4">
              <TestimonialsCard
                name="Valentyn P."
                rating={5}
                text="We had a couple rough spots and dents on our walls, and Artur patched and painted everything so smooth it looks like a new house. Super professional and very easy to work with. I’ll be calling him again for sure."
                img={"testimonials/testi-6.webp"}
              />
            </CarouselItem>

            <CarouselItem className="pl-4  basis-1/1 md:basis-1/2 lg:basis-1/4">
              <TestimonialsCard
                name="Jacob S."
                rating={5}
                text="Artur was on time, and did a great job! Very polite and good at what he does. Would definitely use him again"
                img={"testimonials/testi-7.webp"}
              />
            </CarouselItem>

            <CarouselItem className="pl-4  basis-1/1 md:basis-1/2 lg:basis-1/4">
              <TestimonialsCard
                name="Dmytro L."
                rating={5}
                text="Definitely definitely recommended. Everything was done perfectly fast and good price. Thank you so much."
                img={"testimonials/testi-8.webp"}
              />
            </CarouselItem>
            <CarouselItem className="pl-4  basis-1/1 md:basis-1/2 lg:basis-1/4">
              <TestimonialsCard
                name="Veronica W."
                rating={5}
                text="Came in and save me from replacing my frame. Repaired it. Everything worked it well"
                img={"testimonials/testi-9.webp"}
              />
            </CarouselItem>
            <CarouselItem className="pl-4 basis-1/1 md:basis-1/2 lg:basis-1/4">
              <TestimonialsCard
                name="Jillian J."
                rating={5}
                text="Artur and his partner were very punctual everyday because the job took roughly 3 days. Everything was assembled professionally and sturdy. I am very pleased with everything."
                img={"testimonials/testi-10.webp"}
              />
            </CarouselItem>
          </CarouselContent>
          <CarouselNext className="absolute top-8 right-4" />
          <CarouselPrevious className="absolute top-8 right-16 left-auto" />
        </Carousel>
      </RevealOnScroll>
    </section>
  );
}

export default Testimonials;
