import React from "react";

const Logo = ({ className = "", showText = true, size = "md" }) => {
  const iconSize = size === "lg" ? "h-10 w-10" : "h-8 w-8";
  const textSize = size === "lg" ? "text-xl" : "text-[15px]";

  return (
    <span className={`inline-flex shrink-0 items-center gap-2 ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={`${iconSize} shrink-0 rounded-lg ring-1 ring-black/10 dark:ring-white/20`}
      >
        <rect width="64" height="64" rx="16" fill="#0E0F12" />
        <path
          d="M14 40.5C14 38.0147 16.0147 36 18.5 36H45.5C47.9853 36 50 38.0147 50 40.5V43H14V40.5Z"
          fill="#F5B700"
        />
        <path
          d="M20.5 36L25 23.8C25.7 21.9 27.5 20.6 29.5 20.6H34.5C36.5 20.6 38.3 21.9 39 23.8L43.5 36H20.5Z"
          stroke="#F5B700"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <circle cx="21" cy="44" r="4.5" fill="#F6F6F3" stroke="#0E0F12" strokeWidth="2" />
        <circle cx="43" cy="44" r="4.5" fill="#F6F6F3" stroke="#0E0F12" strokeWidth="2" />
        <path
          d="M16 51.5H48"
          stroke="#F5B700"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />
      </svg>
      {showText && (
        <span
          className={`font-sans ${textSize} font-bold lowercase leading-none tracking-tight text-zinc-900 dark:text-white whitespace-nowrap`}
        >
          car rental
        </span>
      )}
    </span>
  );
};

export default Logo;
