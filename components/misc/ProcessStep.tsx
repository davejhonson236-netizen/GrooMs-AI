"use client";

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  duration: string;
  index: number;
}

export default function ProcessStep({
  number,
  title,
  description,
  duration,
  index,
}: ProcessStepProps) {
  const isLeft = index % 2 === 0;

  return (
    <div className="relative flex items-start gap-6 md:gap-0">
      {/* Desktop timeline */}
      <div className="hidden md:flex md:w-1/2 md:justify-end md:pr-12 md:text-right">
        <div
          className={`transition-all duration-500 ${isLeft ? "md:block" : "md:hidden"}`}
        >
          {isLeft && (
            <div>
              <span className="text-5xl font-bold text-brand-600/20 font-mono">
                {number}
              </span>
              <h3 className="text-xl font-semibold mt-2">{title}</h3>
              <p className="text-dark-100 mt-2">{description}</p>
              <span className="inline-block mt-3 px-3 py-1 text-xs rounded-full bg-accent-600/10 text-accent-400 border border-accent-600/20">
                {duration}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Timeline dot */}
      <div className="relative flex-shrink-0 flex items-start pt-1">
        <div className="hidden md:flex w-8 h-8 rounded-full bg-brand-600 border-4 border-dark-800 z-10 items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-brand-400 animate-pulse-slow" />
        </div>
        <div className="md:hidden w-6 h-6 rounded-full bg-brand-600 border-2 border-dark-800 z-10 flex-shrink-0 mt-1" />
      </div>

      {/* Mobile + right side */}
      <div className={`flex-1 md:w-1/2 md:pl-12 ${!isLeft ? "md:block" : "md:hidden"}`}>
        <div className="md:hidden">
          <span className="text-3xl font-bold text-brand-600/20 font-mono">
            {number}
          </span>
        </div>
        <h3 className="text-xl font-semibold mt-1">{title}</h3>
        <p className="text-dark-100 mt-2">{description}</p>
        <span className="inline-block mt-3 px-3 py-1 text-xs rounded-full bg-accent-600/10 text-accent-400 border border-accent-600/20">
          {duration}
        </span>
      </div>
    </div>
  );
}