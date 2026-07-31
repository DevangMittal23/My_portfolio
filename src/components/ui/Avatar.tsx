import Image from "next/image";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const photo = site.avatarUrl?.trim();

/**
 * Brand avatar. Uses a real square photo when `site.avatarUrl` is set,
 * otherwise renders a polished SVG avatar (person silhouette in the brand
 * gradient). Sizing/rounding/hover come from the passed `className`.
 */
export function Avatar({
  className,
  alt = site.name,
}: {
  className?: string;
  alt?: string;
}) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden",
        className
      )}
    >
      {photo ? (
        <Image
          src={photo}
          alt={alt}
          width={96}
          height={96}
          className="h-full w-full object-cover"
          priority
        />
      ) : (
        <AvatarMark />
      )}
    </span>
  );
}

function AvatarMark() {
  return (
    <svg
      viewBox="0 0 40 40"
      width="100%"
      height="100%"
      role="img"
      aria-label={site.name}
    >
      <defs>
        <linearGradient
          id="dm-av-bg"
          x1="3"
          y1="1"
          x2="37"
          y2="39"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#4f8bff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
        <radialGradient id="dm-av-hi" cx="0.28" cy="0.2" r="0.9">
          <stop stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="0.6" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="dm-av-fig"
          x1="20"
          y1="8"
          x2="20"
          y2="35"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#e8ecff" stopOpacity="0.88" />
        </linearGradient>
      </defs>

      {/* Badge */}
      <rect width="40" height="40" rx="11" fill="url(#dm-av-bg)" />
      <rect width="40" height="40" rx="11" fill="url(#dm-av-hi)" />

      {/* Avatar figure */}
      <circle cx="20" cy="15.4" r="5.9" fill="url(#dm-av-fig)" />
      <path
        d="M9.2 34c0-6.5 4.9-9.9 10.8-9.9S30.8 27.5 30.8 34Z"
        fill="url(#dm-av-fig)"
      />

      {/* Inner ring */}
      <rect
        x="0.75"
        y="0.75"
        width="38.5"
        height="38.5"
        rx="10.25"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.18"
      />
    </svg>
  );
}
