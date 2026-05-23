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
import { useState } from "react";
import Image from "next/image";

interface OurWorksCardProps {
  images: string[];
}

function OurWorksCard({ images }: OurWorksCardProps) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="relative w-full h-96 overflow-hidden">
        <Image
          src={images[images.length - 1]}
          alt="Handyman work preview in Nashville, TN"
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex justify-end items-center mt-2">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger
            className="flex items-center px-4 py-1 text-lg border-black text-black border  hover:bg-black hover:text-white duration-400 transition"
            onClick={() => setOpen(true)}
          >
            Watch photos
          </DialogTrigger>

          {open && (
            <DialogContent className="p-0 border-none shadow-none bg-transparent max-w-5xl">
              <VisuallyHidden>
                <DialogTitle></DialogTitle>
              </VisuallyHidden>
              <Carousel className="w-full" opts={{ loop: true }}>
                <CarouselContent className="h-full">
                  {images.map((img, index) => (
                    <CarouselItem key={index} className="h-full">
                      <div className="relative h-[70vh] w-full flex items-center justify-center">
                        <Image
                          src={img}
                          alt={`Handyman work example ${index + 1} in Nashville, TN`}
                          fill
                          sizes="(min-width: 1024px) 80vw, 100vw"
                          className="object-contain"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </div>
  );
}

export default OurWorksCard;
