"use client";

export function FiligreeDivider({ showStars = false }: { showStars?: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center my-6 select-none" aria-hidden="true">
      {showStars && (
        <div className="flex items-center gap-1.5 mb-2 text-[#D4B483] text-xs tracking-[0.35em]">
          <span>★</span>
          <span>★</span>
          <span className="text-[#F0D9A8] text-sm">★</span>
          <span>★</span>
          <span>★</span>
        </div>
      )}
      <div className="flex items-center justify-center w-full max-w-md gap-3 px-4">
        <svg className="w-28 sm:w-36 h-6 text-[#D4B483]" viewBox="0 0 160 28" fill="none">
          <path
            d="M158 14H46C34 14 30 4 20 4C12 4 8 10 12 16C15 20 22 19 23 14C24 10 20 8 17 10"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M46 14C34 14 30 24 20 24C12 24 8 18 12 12"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
        <div className="w-2.5 h-2.5 rotate-45 border border-[#F0D9A8] bg-[#D4B483]/30 shrink-0" />
        <svg className="w-28 sm:w-36 h-6 text-[#D4B483] scale-x-[-1]" viewBox="0 0 160 28" fill="none">
          <path
            d="M158 14H46C34 14 30 4 20 4C12 4 8 10 12 16C15 20 22 19 23 14C24 10 20 8 17 10"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M46 14C34 14 30 24 20 24C12 24 8 18 12 12"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      </div>
    </div>
  );
}
