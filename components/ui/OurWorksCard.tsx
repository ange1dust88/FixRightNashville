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
  title: string;
  images: string[];
}

function OurWorksCard({ title, images }: OurWorksCardProps) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="w-full h-96 overflow-hidden">
        <img
          src={images[images.length - 1]}
          loading="lazy"
          alt={title}
          className="w-full h-full max-w-125 max-h-100 object-cover"
        />
      </div>
      <div className="flex justify-between items-center mt-2">
        <h3 className="text-gray-950 text-2xl my-2">{title}</h3>

        <Dialog open={open} onOpenChange={setOpen} modal={false}>
          <DialogTrigger
            className="flex items-center px-4 py-1 text-lg border-black text-black border   hover:bg-black hover:text-white duration-400 transition"
            onClick={() => setOpen(true)}
          >
            Watch photos
          </DialogTrigger>

          {open && (
            <DialogContent className="p-0 border-none max-w-5xl">
              <VisuallyHidden>
                <DialogTitle>{title}</DialogTitle>
              </VisuallyHidden>
              <Carousel className="w-full" opts={{ loop: true }}>
                <CarouselContent className="h-full">
                  {images.map((img, index) => (
                    <CarouselItem key={index} className="h-full">
                      <div className="h-full w-full flex items-center justify-center">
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
          )}
        </Dialog>
      </div>
    </div>
  );
}

export default OurWorksCard;
