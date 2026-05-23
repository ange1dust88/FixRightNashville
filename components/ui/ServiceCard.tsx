import Image from "next/image";

interface ServiceCardTypes {
  title: string;
  iconPath: string;
  items: string[];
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
    <div className="group relative overflow-hidden bg-white pt-20 pb-8 px-8 justify-between flex flex-col  items-start transition-shadow duration-400 shadow-xs">
      <div className="absolute inset-0 w-full h-full -left-full group-hover:left-0 transition-all duration-400">
        <div className="absolute bg-linear-to-t from-neutral-900/90 to-transparent h-full w-full z-10"></div>
        <div className="absolute bg-neutral-900 opacity-40 h-full w-full z-10"></div>
        <Image
          src={imageSrc}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 512 512"
        height={72}
        width={56}
        className="mb-4 relative z-10 text-gray-950 group-hover:text-white transition-colors duration-400"
        fill="currentColor"
      >
        <path d={iconPath} />
      </svg>
      <div>
        <h3 className="uppercase text-xl text-gray-950 font-semibold my-2 relative z-10 group-hover:text-white transition-colors duration-400 text-shadow-2xl">
          {title}
        </h3>

        <ul className="text-gray-500 relative z-10 space-y-1 group-hover:text-white transition-colors duration-400 text-shadow-2xl">
          {items.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ServiceCard;
