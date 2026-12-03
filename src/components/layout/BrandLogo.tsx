import React from "react";

interface BrandLogoProps {
  logoUrl?: string | null;
  agencyName: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
}

/**
 * Renders the agency logo with explicit intrinsic dimensions to avoid CLS and
 * prefers the pre-sized WebP asset when using the default bundled mark.
 */
export function BrandLogo({
  logoUrl,
  agencyName,
  width = 122,
  height = 56,
  className = "h-8 w-auto max-w-[150px] object-contain sm:h-9",
  priority = false,
}: BrandLogoProps) {
  const isDefault =
    !logoUrl ||
    logoUrl === "/images/nextstep-mark.svg" ||
    logoUrl === "/logo/nextstep-header.png";

  const decoding = priority ? "sync" : "async";
  const fetchPriority = priority ? "high" : undefined;

  if (isDefault) {
    return (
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
    );
  }

  return (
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
}
