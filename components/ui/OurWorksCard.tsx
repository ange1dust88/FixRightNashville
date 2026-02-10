import React from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface OurWorksCardProps {
  title: string;
  images: string[];
}

function OurWorksCard({ title, images }: OurWorksCardProps) {
  return (
    <div>
      <div className="w-full h-96 overflow-hidden">
        <img
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex justify-between items-center mt-2">
        <h3 className="text-gray-950 text-2xl my-2">{title}</h3>

        <Dialog>
          <DialogTrigger className="flex items-center px-4 py-1 text-lg border-gray-700 border text-gray-700  hover:bg-rose-500 transition hover:border-rose-500 hover:text-white">
            Watch photos
          </DialogTrigger>

          <DialogContent className="p-0 border-none max-w-5xl">
            <VisuallyHidden>
              <DialogTitle>{title}</DialogTitle>
            </VisuallyHidden>

            <Carousel
              className="w-full"
              opts={{
                loop: true,
              }}
            >
              <CarouselContent>
                {images.map((img, index) => (
                  <CarouselItem key={index}>
                    <div className="w-full bg-black flex items-center justify-center">
                      <img
                        src={img}
                        alt={`${title} ${index + 1}`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

export default OurWorksCard;
