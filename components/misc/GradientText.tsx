"use client";

import { cn } from "@/lib/utils";

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "span" | "p";
  variant?: "gold" | "multi";
}

export default function GradientText({
  children,
  className,
  as: Tag = "span",
  variant = "gold",
}: GradientTextProps) {
  return (
    <Tag className={cn(variant === "gold" ? "gradient-text-gold" : "gradient-text-multi", className)}>
      {children}
    </Tag>
  );
}