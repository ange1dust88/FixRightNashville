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
    <div className="py-22 container mx-auto px-8 lg:px-16" id="portfolio">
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
                title="work1"
                images={[
                  "/ourWorks/work1/work1_1.webp",
                  "/ourWorks/work1/work1_2.webp",
                  "/ourWorks/work1/work1_3.webp",
                  "/ourWorks/work1/work1_4.webp",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="work2"
                images={[
                  "/ourWorks/work2/work2_1.webp",
                  "/ourWorks/work2/work2_2.webp",
                  "/ourWorks/work2/work2_3.webp",
                  "/ourWorks/work2/work2_4.webp",
                  "/ourWorks/work2/work2_5.webp",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="work3"
                images={[
                  "/ourWorks/work3/work3_1.webp",
                  "/ourWorks/work3/work3_2.webp",
                  "/ourWorks/work3/work3_3.webp",
                  "/ourWorks/work3/work3_4.webp",
                  "/ourWorks/work3/work3_5.webp",
                  "/ourWorks/work3/work3_6.webp",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="work4"
                images={[
                  "/ourWorks/work4/work4_1.webp",
                  "/ourWorks/work4/work4_2.webp",
                  "/ourWorks/work4/work4_3.webp",
                  "/ourWorks/work4/work4_4.webp",
                  "/ourWorks/work4/work4_5.webp",
                  "/ourWorks/work4/work4_6.webp",
                  "/ourWorks/work4/work4_7.webp",
                  "/ourWorks/work4/work4_8.webp",
                  "/ourWorks/work4/work4_9.webp",
                  "/ourWorks/work4/work4_10.webp",
                  "/ourWorks/work4/work4_11.webp",
                  "/ourWorks/work4/work4_12.webp",
                  "/ourWorks/work4/work4_13.webp",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="work5"
                images={[
                  "/ourWorks/work5/work5_1.webp",
                  "/ourWorks/work5/work5_2.webp",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="work6"
                images={[
                  "/ourWorks/work6/work6_1.webp",
                  "/ourWorks/work6/work6_2.webp",
                  "/ourWorks/work6/work6_3.webp",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="work7"
                images={[
                  "/ourWorks/work7/work7_1.webp",
                  "/ourWorks/work7/work7_2.webp",
                  "/ourWorks/work7/work7_3.webp",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="work8"
                images={[
                  "/ourWorks/work8/work8_1.webp",
                  "/ourWorks/work8/work8_2.webp",
                  "/ourWorks/work8/work8_3.webp",
                  "/ourWorks/work8/work8_4.webp",
                  "/ourWorks/work8/work8_5.webp",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="work9"
                images={[
                  "/ourWorks/work9/work9_1.webp",
                  "/ourWorks/work9/work9_2.webp",
                  "/ourWorks/work9/work9_3.webp",
                  "/ourWorks/work9/work9_4.webp",
                  "/ourWorks/work9/work9_5.webp",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="work10"
                images={[
                  "/ourWorks/work10/work10_1.webp",
                  "/ourWorks/work10/work10_2.webp",
                  "/ourWorks/work10/work10_3.webp",
                  "/ourWorks/work10/work10_4.webp",
                ]}
              />
            </CarouselItem>

            <CarouselItem className="pl-4 md:basis-1/2 lg:basis-1/3 ">
              <OurWorksCard
                title="work11"
                images={[
                  "/ourWorks/work11/work11_1.webp",
                  "/ourWorks/work11/work11_2.webp",
                  "/ourWorks/work11/work11_3.webp",
                  "/ourWorks/work11/work11_4.webp",
                ]}
              />
            </CarouselItem>
          </CarouselContent>

          <CarouselPrevious className="absolute -top-8 left-0" />
          <CarouselNext className="absolute -top-8 left-12" />
        </Carousel>
      </RevealOnScroll>
    </div>
  );
}

export default OurWorks;
