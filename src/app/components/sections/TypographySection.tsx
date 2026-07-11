import React from "react";
import { typographyScale } from "../../data/design-tokens";
import { SectionLabel, SectionHeading } from "../ui/Section";
import { cn } from "../ui/Button";
import { motion } from "motion/react";

export function TypographySection({ forwardRef }: { forwardRef: React.RefObject<HTMLDivElement> }) {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      ref={forwardRef}
    >
      <SectionLabel index="02" category="Foundation" />
      <SectionHeading 
        title="Typography Scale" 
        description="Inter at eight defined steps. Tracking and weight are intentionally tuned per level—avoid overriding them individually." 
      />
      <div className="overflow-hidden rounded-lg border border-neutral-900">
        {typographyScale.map((item, i) => (
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            key={item.label} 
            className={cn(
              "flex flex-col sm:flex-row items-start gap-4 sm:gap-6 px-6 py-5 hover:bg-neutral-900/60 transition-colors",
              i % 2 === 0 ? "bg-neutral-950" : "bg-neutral-900/40",
              i < typographyScale.length - 1 && "border-b border-neutral-900"
            )}
          >
            <div className="shrink-0 pt-0.5 space-y-1 w-[110px]">
              <div className="text-[11px] font-semibold text-neutral-400">{item.label}</div>
              <div className="font-mono">
                <div className="text-[10px] text-neutral-500">{item.meta.size} / w{item.meta.weight}</div>
                <div className="text-[10px] text-neutral-600">
                  lh {item.meta.leading}
                  {item.meta.tracking !== "0" && ` · ls ${item.meta.tracking}`}
                </div>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <span className={cn(item.className, "text-neutral-200 block")}>
                {item.sample}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
