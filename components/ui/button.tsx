"use client";

import React from "react";
import { motion } from "framer-motion";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "gold" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  size = "md",
  children,
  className = "",
  ...props
}: ButtonProps) {
  // Map out premium styling tokens
  const baseStyle =
    "font-sans font-semibold tracking-wide rounded-xl inline-flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-teal/50";

  const variants = {
    primary:
      "bg-brand-teal text-white hover:bg-brand-teal-hover shadow-premium-teal",
    secondary:
      "bg-brand-navy text-white hover:bg-brand-navy-light shadow-luxury",
    gold:
      "bg-brand-gold text-brand-navy hover:bg-brand-gold-hover hover:text-brand-navy-dark shadow-premium-gold",
    outline:
      "bg-transparent border-2 border-brand-teal text-brand-teal hover:bg-brand-teal/5",
    ghost:
      "bg-transparent text-brand-navy hover:bg-brand-teal/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const combinedClassName = `${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={combinedClassName}
      suppressHydrationWarning
      {...(props as any)}
    >
      {children}
    </motion.button>
  );
}
