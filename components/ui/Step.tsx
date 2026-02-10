import React from "react";

interface StepProps {
  step: string;
  title: string;
  description: string;
  iconPath: string;
}

function Step({ step, title, description, iconPath }: StepProps) {
  return (
    <div className="relative flex flex-col items-center text-center">
      <div className="relative z-10 w-20 h-20 flex items-center justify-center rounded-full bg-rose-500 text-white font-semibold text-lg mb-6">
        <svg
          className="text-gray-950"
          width={42}
          height={42}
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
        >
          <path d={iconPath} />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-gray-950 my-2 uppercase">
        {step} - {title}
      </h3>

      <p className="text-gray-500 max-w-xs text-balance">{description}</p>
    </div>
  );
}

export default Step;
