import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  tone?: "default" | "inverse";
}

export default function Logo({ className = "", tone = "default" }: LogoProps) {
  const isInverse = tone === "inverse";

  return (
    <a
      href="#home"
      className={`inline-flex items-center gap-2.5 group ${className}`}
    >
      <Image
        src="/images/leadership/mdtt-mark.png"
        alt=""
        width={35}
        height={35}
        priority={!isInverse}
        className="h-[35px] w-[35px] rounded-[11px] border border-slate-200/80 bg-white p-[3px] object-contain transition-transform duration-200 group-hover:scale-105"
      />

      <div className="flex flex-col">
        <span
          className={`font-display text-[17px] font-semibold tracking-[-0.06em] ${
            isInverse ? "text-white" : "text-slate-900"
          } leading-none group-hover:text-blue-600 transition-colors`}
        >
          MDTT
        </span>
        <span
          className={`text-[7px] font-bold tracking-[0.12em] uppercase ${
            isInverse ? "text-[#c5d0c7]" : "text-slate-500"
          } mt-0.5`}
        >
          Tech Solutions
        </span>
      </div>
    </a>
  );
}