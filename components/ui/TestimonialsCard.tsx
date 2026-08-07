import React from "react";
import Image from "next/image";

interface TestimonialsCardProps {
  name: string;
  text: string;
  rating: number;
  img: string;
}

function TestimonialsCard({ name, text, rating, img }: TestimonialsCardProps) {
  return (
    <div className="bg-white p-6  border border-gray-200 shadow-sm flex flex-col justify-between h-full">
      <div className="flex mb-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <svg
            key={index}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 576 512"
            className={`w-5 h-5 ${
              index < rating ? "text-[#fbbf24]" : "text-gray-300"
            }`}
            fill="currentColor"
          >
            <path d="M316.9 18c-5.4-11-16.6-18-28.9-18s-23.4 7-28.9 18L195 150.3 51.4 171.5c-12 1.8-22.1 10.2-25.8 21.7s-.3 24.2 8.9 32.7l103.9 101.2-24.5 142.8c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3L288 439.6l128.7 67.9c10.8 5.7 23.9 4.8 33.8-2.3s14.9-19.3 12.9-31.3l-24.5-142.8L541.6 226c9.2-8.5 12.6-21.2 8.9-32.7s-13.8-19.9-25.8-21.7L381 150.3 316.9 18z" />
          </svg>
        ))}
      </div>

      <p className="text-gray-600 mb-6 select-none">“{text}”</p>

      <div className="flex items-center justify-start text-sm gap-4">
        <Image
          src={img.startsWith("/") ? img : `/${img}`}
          alt={`Avatar of ${name}`}
          width={48}
          height={48}
          className="rounded-full select-none"
        />
        <span className="font-semibold text-gray-950 select-none">{name}</span>
      </div>
    </div>
  );
}

export default TestimonialsCard;
