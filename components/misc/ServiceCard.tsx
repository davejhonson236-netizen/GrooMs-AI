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
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div
        className={cn(
          "glass glass-hover rounded-2xl p-8 h-full",
          "flex flex-col gap-6"
        )}
      >
        {/* Icon */}
        <div className="w-14 h-14 rounded-xl bg-brand-600/10 flex items-center justify-center text-brand-400 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>

        {/* Content */}
        <div>
          <h3 className="text-xl font-semibold mb-3">{title}</h3>
          <p className="text-dark-100 leading-relaxed">{description}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 text-xs rounded-full bg-brand-600/10 text-brand-300 border border-brand-600/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}