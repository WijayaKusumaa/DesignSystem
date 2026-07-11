import React from "react";
import { motion } from "motion/react";
import { buttonVariants } from "../../data/design-tokens";
import { SectionLabel, SectionHeading } from "../ui/Section";
import { Button } from "../ui/Button";
import { cn } from "../ui/Button";

export function ButtonSection({ forwardRef }: { forwardRef: React.RefObject<HTMLDivElement> }) {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      ref={forwardRef}
    >
      <SectionLabel index="03" category="Components" />
      <SectionHeading 
        title="Button" 
        description="Six variants spanning the full emphasis spectrum. Hover states use consistent brightening or dimming based on the button's ground color." 
      />
      <div className="overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        <div className="min-w-[600px]">
          <div className="grid grid-cols-[180px_1fr_1fr_1fr] mb-1 text-[10px] font-semibold tracking-widest uppercase px-5 text-neutral-600">
            <div>Variant</div>
            <div>Default</div>
            <div>Hover</div>
            <div>Disabled</div>
          </div>
          <div className="rounded-lg overflow-hidden border border-neutral-900">
            {buttonVariants.map((v, i) => (
              <div 
                key={v.name} 
                className={cn(
                  "grid grid-cols-[180px_1fr_1fr_1fr] items-center px-5 py-4",
                  i % 2 === 0 ? "bg-neutral-950" : "bg-neutral-900/40",
                  i < buttonVariants.length - 1 && "border-b border-neutral-900"
                )}
              >
                <div>
                  <div className="text-sm font-medium text-neutral-200">{v.name}</div>
                  <div className="text-[11px] leading-snug mt-0.5 text-neutral-500 max-w-[155px]">
                    {v.description}
                  </div>
                </div>
                <div className="flex items-center">
                  <Button variantClassName={v.className} disabled={v.isDisabled}>{v.label}</Button>
                </div>
                <div className="flex items-center group">
                  {v.isDisabled ? (
                    <span className="text-neutral-800">—</span>
                  ) : (
                    // We simulate hover state here for the docs by forcing the hover classes on a div.
                    <div className={cn("inline-flex items-center justify-center px-3.5 py-1.5 rounded-md text-sm font-medium border", v.className.replace(/hover:/g, ""))}>
                      {v.label}
                    </div>
                  )}
                </div>
                <div className="flex items-center">
                  <Button disabled>{v.label}</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
