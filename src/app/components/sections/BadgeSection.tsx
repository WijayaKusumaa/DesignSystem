import React from "react";
import { badgeColors } from "../../data/design-tokens";
import { SectionLabel, SectionHeading } from "../ui/Section";
import { Badge } from "../ui/Badge";
import { motion } from "motion/react";

export function BadgeSection({ forwardRef }: { forwardRef: React.RefObject<HTMLDivElement> }) {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      ref={forwardRef}
    >
      <SectionLabel index="06" category="Components" />
      <SectionHeading 
        title="Badge" 
        description="Compact labels for status, category, and metadata. Two styles (solid, subtle), two sizes (sm, md), and an optional leading dot for live status." 
      />

      {/* Solid */}
      <div className="text-[10px] font-semibold tracking-widest uppercase mb-3 text-neutral-500">Solid</div>
      <div className="flex flex-wrap gap-2 mb-6">
        {badgeColors.map((b) => (
          <Badge key={b.name} bgClass={b.solid}>{b.name}</Badge>
        ))}
      </div>

      {/* Subtle */}
      <div className="text-[10px] font-semibold tracking-widest uppercase mb-3 text-neutral-500">Subtle</div>
      <div className="flex flex-wrap gap-2 mb-6">
        {badgeColors.map((b) => (
          <Badge key={b.name} bgClass={b.subtle}>{b.name}</Badge>
        ))}
      </div>

      {/* With dot */}
      <div className="text-[10px] font-semibold tracking-widest uppercase mb-3 text-neutral-500">With Status Dot</div>
      <div className="flex flex-wrap gap-2 mb-6">
        {badgeColors.map((b) => (
          <Badge key={b.name} bgClass={b.subtle} dot dotClass={b.dotClass}>{b.name}</Badge>
        ))}
      </div>

      {/* Sizes */}
      <div className="text-[10px] font-semibold tracking-widest uppercase mb-3 text-neutral-500">Sizes</div>
      <div className="flex items-center gap-3">
        <Badge bgClass={badgeColors[1].subtle} size="sm">Small</Badge>
        <Badge bgClass={badgeColors[1].subtle} size="md">Medium</Badge>
        <Badge bgClass={badgeColors[1].subtle} dot dotClass={badgeColors[1].dotClass} size="sm">Live · sm</Badge>
        <Badge bgClass={badgeColors[1].subtle} dot dotClass={badgeColors[1].dotClass} size="md">Live · md</Badge>
      </div>
    </motion.section>
  );
}
