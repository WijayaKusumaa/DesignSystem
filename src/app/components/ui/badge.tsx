import React from "react";
import { cn } from "./Button";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  bgClass?: string;
  colorClass?: string;
  borderClass?: string;
  dot?: boolean;
  dotClass?: string;
  size?: "sm" | "md";
  outline?: boolean;
}

export function Badge({ 
  children, 
  bgClass, 
  colorClass, 
  borderClass, 
  dot, 
  dotClass, 
  size = "md", 
  outline,
  className,
  ...props 
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium border",
        outline ? "bg-transparent" : bgClass,
        colorClass,
        borderClass,
        size === "sm" ? "px-2 py-[1px] text-[10px]" : "px-2.5 py-[3px] text-xs",
        className
      )}
      {...props}
    >
      {dot && (
        <span 
          className={cn("rounded-full shrink-0", dotClass, size === "sm" ? "w-[5px] h-[5px]" : "w-1.5 h-1.5")} 
        />
      )}
      {children}
    </span>
  );
}
