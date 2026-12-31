"use client";
import { useState } from "react";

type Props = {
  date: string;
  title: string;
  place: string;
  details: string[];
};

export default function ExperienceItem({ date, title, place, details }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-white/30 bg-white/10 shadow-lg shadow-black/30 backdrop-blur-md">
      {/* clickable header */}
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-left"
      >
        <div>
          <p className="font-mono text-sm text-[#7a94dd]">{date}</p>
          <h3 className="text-xl font-bold text-white">{title}</h3>
          <p className="text-md text-white/70">{place}</p>
        </div>

        {/* triangle */}
        <span
          className={`h-3 w-4 shrink-0 bg-white transition-transform duration-300 [clip-path:polygon(0_0,100%_0,50%_100%)] ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* dropdown content */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="list-disc space-y-2 px-9 pb-5 text-md text-white/90">
            {details.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}