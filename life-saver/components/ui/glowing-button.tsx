"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/utils/cn";

interface GlowingButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "glass";
  size?: "sm" | "md" | "lg";
}

export const GlowingButton: React.FC<GlowingButtonProps> = ({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}) => {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm rounded-xl",
    md: "px-6 py-3 text-base rounded-2xl",
    lg: "px-8 py-4 text-lg rounded-2xl",
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-accent-indigo via-accent-violet to-accent-pink text-white font-semibold shadow-[0_0_20px_rgba(99,102,241,0.35)] border border-white/20",
    secondary:
      "bg-white/10 text-white font-medium border border-white/10 hover:bg-white/20 hover:border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.2)]",
    glass:
      "glass-button text-slate-200 font-medium hover:text-white",
  };

  return (
    <motion.button
      whileHover={{ 
        scale: 1.03,
        boxShadow: variant === "primary" ? "0 0 30px rgba(139,92,246,0.6)" : undefined
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 450, damping: 14 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 cursor-pointer outline-none relative overflow-hidden transition-all duration-300 active:scale-95",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
};
