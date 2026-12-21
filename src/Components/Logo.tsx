import React from "react";
import leafLogo from "@/assets/logo-leaf.webp";

const Logo = ({
  inverted = false,
}: {
  inverted?: boolean;
}): React.ReactElement => (
  <span className="flex items-center gap-3">
    <img
      src={leafLogo}
      alt=""
      width={54}
      height={48}
      className="h-12 w-[3.4rem] object-contain"
    />
    <span
      className={`font-display text-2xl font-semibold tracking-tight ${
        inverted ? "text-cream" : "text-ink"
      }`}
    >
      Tamyluga
    </span>
  </span>
);

export default Logo;
