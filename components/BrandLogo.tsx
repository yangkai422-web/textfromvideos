import { useId } from "react";

type BrandLogoProps = {
  size?: "sm" | "md";
  showDomain?: boolean;
  hideTextOnMobile?: boolean;
};

export function BrandLogo({
  size = "md",
  showDomain = true,
  hideTextOnMobile = false,
}: BrandLogoProps) {
  const gradId = useId();
  const boxSize = size === "sm" ? 26 : 32;

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={boxSize}
        height={boxSize}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0 rounded-[8px] shadow-[0_2px_8px_-2px_rgba(20,83,45,0.32)]"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="4"
            y1="2"
            x2="28"
            y2="30"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#196638" />
            <stop offset="100%" stopColor="#14532d" />
          </linearGradient>
        </defs>
        <rect width="32" height="32" rx="8" fill={`url(#${gradId})`} />
        <rect
          x="0.5"
          y="0.5"
          width="31"
          height="31"
          rx="7.5"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
        />
        <path
          d="M8.5 10.6C8.5 9.75 9.42 9.22 10.16 9.65L15.4 12.75C16.12 13.18 16.12 14.22 15.4 14.65L10.16 17.75C9.42 18.18 8.5 17.65 8.5 16.8V10.6Z"
          fill="#FFFFFF"
        />
        <rect x="18" y="10.2" width="6.2" height="2" rx="1" fill="#A7F3D0" />
        <rect
          x="18"
          y="14.2"
          width="4.6"
          height="2"
          rx="1"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
        <rect
          x="8.5"
          y="20.2"
          width="15.7"
          height="2"
          rx="1"
          fill="#FFFFFF"
          fillOpacity="0.88"
        />
      </svg>
      <span
        className={`${hideTextOnMobile ? "hidden sm:inline" : "inline"} ${
          size === "sm"
            ? "text-[14px] font-semibold tracking-[-0.02em] text-ink"
            : "text-[15px] font-semibold tracking-[-0.02em] text-ink"
        }`}
      >
        TextFromVideos
        {showDomain ? (
          <span className="font-normal text-muted">.com</span>
        ) : null}
      </span>
    </span>
  );
}
