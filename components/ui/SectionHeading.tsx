"use client";

import type { ReactNode } from "react";
import GradientText from "@/components/ui/GradientText";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  className?: string;
  align?: "left" | "center";
  /** Custom gradient colors for the title. Falls back to the default cyan/blue palette. */
  gradientColors?: string[];
  /** @deprecated No longer rendered. Kept for API compat. */
  number?: string;
}

export function SectionHeading({
  title,
  subtitle,
  children,
  className = "",
  align = "left",
  gradientColors,
}: SectionHeadingProps) {
  const colors = gradientColors ?? ["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"];

  return (
    <div
      className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : ""} ${className}`}
    >
      <h2 className="heading-2 text-foreground mb-3">
        <GradientText
          colors={colors}
          animationSpeed={4}
          showBorder={false}
        >
          {title}
        </GradientText>
      </h2>
      {subtitle && (
        <p className="text-body max-w-2xl" style={align === "center" ? { margin: "0 auto" } : undefined}>
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}
