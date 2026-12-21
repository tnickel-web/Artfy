import React from "react";
import leafLogo from "@/assets/Header.png";

const Logo = ({
  inverted = false,
}: {
  inverted?: boolean;
}): React.ReactElement => (
  <span className="flex items-center gap-2.5">
    <img
      src={leafLogo}
      alt=""
      width={36}
      height={32}
      className="h-8 w-9 object-contain"
    />
    <span
      className={`font-display text-[1.35rem] font-semibold tracking-tight ${
        inverted ? "text-cream" : "text-ink"
      }`}
    >
      Tamyluga
    </span>
  </span>
);

export default Logo;
