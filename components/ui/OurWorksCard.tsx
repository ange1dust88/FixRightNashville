import Image from "next/image";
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

interface OurWorksCardProps {
  images: string[];
}

function OurWorksCard({ images }: OurWorksCardProps) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="w-full h-96 overflow-hidden relative">
        <Image
          src={images[images.length - 1].startsWith("/") ? images[images.length - 1] : `/${images[images.length - 1]}`}
          alt={`Handyman work preview in Nashville, TN`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
            <DialogContent className="p-0 border-none max-w-5xl">
              <VisuallyHidden>
                <DialogTitle></DialogTitle>
              </VisuallyHidden>
              <Carousel className="w-full" opts={{ loop: true }}>
                <CarouselContent className="h-full">
                  {images.map((img, index) => (
                    <CarouselItem key={index} className="h-full">
                      <div className="h-full w-full flex items-center justify-center relative">
                        <Image
                          src={img.startsWith("/") ? img : `/${img}`}
                          alt={`Handyman work example ${index + 1} in Nashville, TN`}
                          fill
                          className="object-contain"
                          sizes="90vw"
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
