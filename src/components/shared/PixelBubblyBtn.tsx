import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";

interface PixelBubblyBtnProps extends React.HTMLAttributes<HTMLElement> {
  href?: string;
  className?: string;
  as?: "a" | "div" | "button";
}

export function PixelBubblyBtn({ href, className, as = "a", children, ...props }: PixelBubblyBtnProps) {
  const Component = as === "a" && href ? Link : as;
  const combinedClassName = cn("pixel-bubbly-btn", className);
  
  if (Component === Link && href) {
    return (
      <Link href={href} className={combinedClassName} {...(props as any)}>
        {children}
      </Link>
    );
  }

  return (
    <Component className={combinedClassName} {...(props as any)}>
      {children}
    </Component>
  );
}
