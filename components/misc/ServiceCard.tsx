"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  tags: string[];
  index: number;
}

export default function ServiceCard({
  icon,
  title,
  description,
  tags,
  index,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <div
        className={cn(
          "liquid-glass liquid-glass-hover rounded-3xl p-8 md:p-10 h-full",
          "flex flex-col gap-6 relative overflow-hidden"
        )}
      >
        {/* Gold accent line at top */}
        <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-brand-600/30 to-transparent" />

        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl bg-brand-600/10 border border-brand-600/20 flex items-center justify-center text-brand-400 group-hover:scale-110 group-hover:bg-brand-600/15 transition-all duration-500">
          {icon}
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-3 tracking-tight">{title}</h3>
          <p className="text-dark-300 leading-relaxed text-sm">{description}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs rounded-full bg-white/[0.03] text-dark-200 border border-white/[0.06] font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}