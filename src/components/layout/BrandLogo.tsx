import React from "react";

interface BrandLogoProps {
  logoUrl?: string | null;
  agencyName: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  surface?: "light" | "dark";
}

/**
 * Renders the agency logo with explicit intrinsic dimensions to avoid CLS and
 * preserves legibility of the white-and-red default mark on light canvases via a
 * crisp obsidian studio badge.
 */
export function BrandLogo({
  logoUrl,
  agencyName,
  width = 122,
  height = 56,
  className = "h-8 w-auto max-w-[150px] object-contain sm:h-9",
  priority = false,
  surface = "light",
}: BrandLogoProps) {
  const isDefault =
    !logoUrl ||
    logoUrl === "/images/nextstep-mark.svg" ||
    logoUrl === "/logo/nextstep-header.png";

  const decoding = priority ? "sync" : "async";
  const fetchPriority = priority ? "high" : undefined;

  const imgEl = isDefault ? (
    <picture>
      <source srcSet="/logo/nextstep-header.webp" type="image/webp" />
      <img
        src="/logo/nextstep-header.png"
        alt={agencyName}
        width={width}
        height={height}
        decoding={decoding}
        fetchPriority={fetchPriority}
        className={className}
      />
    </picture>
  ) : (
    <img
      src={logoUrl}
      alt={agencyName}
      width={width}
      height={height}
      decoding={decoding}
      fetchPriority={fetchPriority}
      className={className}
    />
  );

  if (surface === "light") {
    return (
      <span className="inline-flex items-center border border-[#090A0E] bg-[#090A0E] px-2.5 py-1 shadow-[0_6px_16px_-8px_rgba(9,10,14,0.35)]">
        {imgEl}
      </span>
    );
  }

  return imgEl;
}
