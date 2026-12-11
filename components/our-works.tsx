"use client";
import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import OurWorksCard from "./ui/OurWorksCard";
import Autoplay from "embla-carousel-autoplay";
import RevealOnScroll from "./ui/RevealOnScroll";

function OurWorks() {
  return (
    <section className="py-22 container mx-auto px-8 lg:px-16" id="portfolio">
      <RevealOnScroll>
        <h2 className="uppercase text-gray-950 text-center pb-16 text-5xl font-semibold">
          see Our Works
        </h2>
      </RevealOnScroll>

      <RevealOnScroll>
        <Carousel
          className="w-full"
          opts={{
            align: "center",
            slidesToScroll: 1,
          }}
          plugins={[
            Autoplay({
              delay: 6000,
            }),
          ]}
        >
          <CarouselContent className="-ml-4">
            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                images={[
                  "/fireplay/IMG_0055.PNG",
                  "/fireplay/IMG_0052.PNG",
                  "/fireplay/IMG_0053.PNG",
                  "/fireplay/IMG_0054.PNG",
                  "/fireplay/IMG_0056.PNG",
                  "/fireplay/IMG_0047.PNG",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                images={[
                  "/ourWorks/work1/work1_1.jpg",
                  "/ourWorks/work1/work1_2.jpg",
                  "/ourWorks/work1/work1_3.jpg",
                  "/ourWorks/work1/work1_4.jpg",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                images={[
                  "/ourWorks/work2/work2_1.jpg",
                  "/ourWorks/work2/work2_2.jpg",
                  "/ourWorks/work2/work2_3.jpg",
                  "/ourWorks/work2/work2_4.jpg",
                  "/ourWorks/work2/work2_5.jpg",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                images={[
                  "/ourWorks/work3/work3_1.jpg",
                  "/ourWorks/work3/work3_2.jpg",
                  "/ourWorks/work3/work3_3.jpg",
                  "/ourWorks/work3/work3_4.jpg",
                  "/ourWorks/work3/work3_5.jpg",
                  "/ourWorks/work3/work3_6.jpg",
                  "/ourWorks/work3/work3_7.jpg",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                images={[
                  "/ourWorks/work4/work4_1.jpg",
                  "/ourWorks/work4/work4_2.jpg",
                  "/ourWorks/work4/work4_3.jpg",
                  "/ourWorks/work4/work4_4.jpg",
                  "/ourWorks/work4/work4_5.jpg",
                  "/ourWorks/work4/work4_6.jpg",
                  "/ourWorks/work4/work4_7.jpg",
                  "/ourWorks/work4/work4_8.jpg",
                  "/ourWorks/work4/work4_9.jpg",
                  "/ourWorks/work4/work4_10.jpg",
                  "/ourWorks/work4/work4_11.jpg",
                  "/ourWorks/work4/work4_12.jpg",
                  "/ourWorks/work4/work4_13.jpg",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                images={[
                  "/ourWorks/work5/work5_1.jpg",
                  "/ourWorks/work5/work5_2.jpg",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                images={[
                  "/ourWorks/work6/work6_1.jpg",
                  "/ourWorks/work6/work6_2.jpg",
                  "/ourWorks/work6/work6_3.jpg",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                images={[
                  "/ourWorks/work7/work7_1.jpg",
                  "/ourWorks/work7/work7_2.jpg",
                  "/ourWorks/work7/work7_3.jpg",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                images={[
                  "/ourWorks/work8/work8_1.jpg",
                  "/ourWorks/work8/work8_2.jpg",
                  "/ourWorks/work8/work8_3.jpg",
                  "/ourWorks/work8/work8_4.jpg",
                  "/ourWorks/work8/work8_5.jpg",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                images={[
                  "/ourWorks/work9/work9_1.jpg",
                  "/ourWorks/work9/work9_2.jpg",
                  "/ourWorks/work9/work9_3.jpg",
                  "/ourWorks/work9/work9_4.jpg",
                  "/ourWorks/work9/work9_5.jpg",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                images={[
                  "/ourWorks/work10/work10_1.jpg",
                  "/ourWorks/work10/work10_2.jpg",
                  "/ourWorks/work10/work10_3.jpg",
                  "/ourWorks/work10/work10_4.jpg",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard images={["/ourWorks/work12/work12_1.jpg"]} />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard images={["/ourWorks/work13/work13_1.jpg"]} />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard images={["/ourWorks/work14/work14_1.jpg"]} />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard images={["/ourWorks/work15/work15_1.jpg"]} />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard images={["/ourWorks/work16/work16_1.jpg"]} />
            </CarouselItem>
          </CarouselContent>

          <CarouselPrevious className="absolute -top-8 left-0" />
          <CarouselNext className="absolute -top-8 left-12" />
        </Carousel>
      </RevealOnScroll>
    </section>
  );
}

export default OurWorks;
