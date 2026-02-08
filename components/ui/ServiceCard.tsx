import React from "react";

interface ServiceCardTypes {
  title: string;
  iconPath: any;
  items: any;
  imageSrc: string;
  alt: string;
}

function ServiceCard({
  title,
  iconPath,
  items,
  imageSrc,
  alt,
}: ServiceCardTypes) {
  return (
    <div className="group relative overflow-hidden bg-white py-16 px-8 flex flex-col items-start transition-shadow duration-300 shadow-xs">
      <div className="absolute inset-0 w-full h-full object-cover -left-full group-hover:left-0 transition-all duration-300">
        <div className="absolute bg-gray-900 opacity-30 h-full w-full"></div>
        <img src={imageSrc} alt={alt} className="w-full h-full object-cover" />
      </div>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        height={72}
        width={56}
        className="mb-4 relative z-10 text-gray-950 group-hover:text-white transition-colors duration-300"
        fill="currentColor"
      >
        <path d={iconPath} />
      </svg>

      <h3 className="uppercase text-xl text-gray-950 font-semibold my-2 relative z-10 group-hover:text-white transition-colors duration-300">
        {title}
      </h3>

      <ul className="text-gray-500 relative z-10 space-y-1 group-hover:text-white transition-colors duration-300">
        {items.map((item: any, idx: any) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ServiceCard;
