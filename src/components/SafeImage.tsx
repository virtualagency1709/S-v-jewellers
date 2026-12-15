"use client";

import { useState } from "react";
import Image, { ImageProps } from "next/image";

export function SafeImage({ alt, src, className = "", ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`w-full h-full flex flex-col items-center justify-center bg-[#11171F] border border-[#D4B483]/30 ${className}`}>
        <div className="w-16 h-16 rounded-full border-2 border-[#D4B483]/70 flex items-center justify-center bg-[#1B2430] shadow-[0_0_24px_rgba(212,180,131,0.25)]">
          <span className="font-heading text-xl font-bold gold-gradient-text tracking-wider">SV</span>
        </div>
        <span className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#D4B483]">S. V. Jewellers</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
