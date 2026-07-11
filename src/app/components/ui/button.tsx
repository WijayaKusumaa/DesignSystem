import React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion } from "motion/react";

/** Utility to merge tailwind classes */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variantClassName?: string;
}

export function Button({ 
  children, 
  variantClassName = "bg-white text-black hover:bg-neutral-200 border-transparent",
  className,
  disabled,
  ...props 
}: ButtonProps) {
  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center px-3.5 py-1.5 rounded-md text-sm font-medium border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-neutral-500/50 focus:ring-offset-1 focus:ring-offset-neutral-950",
        disabled ? "bg-neutral-900 text-neutral-700 border-neutral-900 cursor-not-allowed opacity-70 hover:bg-neutral-900 hover:border-neutral-900 hover:text-neutral-700" : variantClassName,
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
