import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { motion } from "motion/react";
import { colorGroups } from "../../data/design-tokens";
import { isLightHex, copyToClipboard } from "../../utils/helpers";
import { SectionLabel, SectionHeading } from "../ui/Section";

export function ColorSection({ forwardRef }: { forwardRef: React.RefObject<HTMLDivElement> }) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = async (hex: string) => {
    try {
      await copyToClipboard(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      ref={forwardRef}
    >
      <SectionLabel index="01" category="Foundation" />
      <SectionHeading 
        title="Color Palette" 
        description="Built on a consistent neutral scale extended with semantic color families. Always reference tokens, never raw hex values, in production code." 
      />
      <div className="space-y-8">
        {colorGroups.map((group, groupIdx) => (
          <motion.div 
            key={group.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 + (groupIdx * 0.05) }}
          >
            <div className="text-[10px] font-semibold tracking-widest uppercase mb-3 text-neutral-500">
              {group.name}
            </div>
            <div className="flex flex-wrap gap-2">
              {group.colors.map((color) => {
                const light = isLightHex(color.hex);
                const isCopied = copiedHex === color.hex;
                return (
                  <motion.button 
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    key={color.hex} 
                    onClick={() => handleCopy(color.hex)} 
                    title={`Copy ${color.hex}`} 
                    className="group flex flex-col overflow-hidden rounded-lg text-left w-[82px] border border-neutral-900 shadow-sm hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-neutral-500/30"
                  >
                    <div className="flex items-center justify-center h-[52px] w-full" style={{ background: color.hex }}>
                      <span 
                        style={{ color: light ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.6)" }} 
                        className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      >
                        {isCopied ? <Check size={13} /> : <Copy size={13} />}
                      </span>
                    </div>
                    <div className="px-2 pt-2 pb-2.5 bg-neutral-950 group-hover:bg-neutral-900 transition-colors duration-200 w-full border-t border-neutral-900">
                      <div className="text-[10px] font-medium leading-tight truncate text-neutral-200">
                        {color.name}
                      </div>
                      <div className={`text-[9px] mt-0.5 uppercase font-mono transition-colors duration-200 ${isCopied ? "text-emerald-500" : "text-neutral-500"}`}>
                        {isCopied ? "Copied!" : color.hex}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
