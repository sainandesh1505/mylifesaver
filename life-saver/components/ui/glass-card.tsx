"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/utils/cn";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  hoverGlow?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  glow = false,
  hoverGlow = true,
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      whileHover={
        hoverGlow
          ? {
              y: -5,
              boxShadow: "0 20px 40px 0 rgba(99, 102, 241, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.12)",
              borderColor: "rgba(99, 102, 241, 0.35)",
            }
          : undefined
      }
      className={cn(
        "glass-panel rounded-3xl p-6 transition-colors duration-300 relative overflow-hidden",
        glow && "glass-panel-glow",
        className
      )}
      {...props}
    >
      {/* Dynamic gradient highlight overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none opacity-30" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
