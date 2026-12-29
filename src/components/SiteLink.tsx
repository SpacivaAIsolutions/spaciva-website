"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

/**
 * next/link that only prefetches once the visitor shows intent (hover, keyboard focus or touch).
 * The default prefetches every link in view, which made phones download the code for about ten
 * other pages while the first one was still settling.
 */
export default function SiteLink({ onMouseEnter, onFocus, onTouchStart, ...props }: Omit<ComponentProps<typeof Link>, "prefetch">) {
  const [active, setActive] = useState(false);

  return (
    <Link
      {...props}
      prefetch={active ? null : false}
      onMouseEnter={(e) => {
        setActive(true);
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        setActive(true);
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        setActive(true);
        onTouchStart?.(e);
      }}
    />
  );
}
