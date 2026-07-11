import React from "react";
import { Search } from "lucide-react";
import { motion } from "motion/react";
import { SectionLabel, SectionHeading } from "../ui/Section";
import { InputField, InputLabel } from "../ui/Input";

export function InputSection({ forwardRef }: { forwardRef: React.RefObject<HTMLDivElement> }) {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      ref={forwardRef}
    >
      <SectionLabel index="02" category="Components" />
      <SectionHeading 
        title="Input" 
        description="Text fields in all interaction states. Validation and icon slots are available on every variant. Minimum touch target height is 40px." 
      />

      {/* Row 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
        <InputField 
          label="Default" 
          placeholder="e.g. acme-dashboard" 
          helperText="Use lowercase letters, numbers, and hyphens." 
        />
        <InputField 
          label="Filled" 
          defaultValue="my-next-project" 
          placeholder="" 
        />
        <InputField 
          label="Focused" 
          placeholder="project-name" 
          state="focused" 
        />
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
        <InputField 
          label="Error" 
          defaultValue="inv@lid project!" 
          state="error" 
          errorText="Name contains invalid characters." 
        />
        <InputField 
          label="Disabled" 
          defaultValue="archived-2023" 
          state="disabled" 
        />
        <InputField 
          label="Password" 
          type="password" 
          defaultValue="supersecret99" 
        />
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-4">
        <InputField 
          label="With Leading Icon" 
          placeholder="Search deployments…" 
          icon={<Search size={14} />} 
        />
        <InputField 
          label="With Prefix" 
          placeholder="project-name" 
          prefixStr="https://" 
        />
        <InputField 
          label="With Suffix" 
          placeholder="project-name" 
          suffixStr=".vercel.app" 
        />
      </div>

      {/* Textarea */}
      <div>
        <InputLabel>Textarea</InputLabel>
        <textarea
          rows={3}
          placeholder="Describe your project…"
          className="w-full rounded-md text-sm px-3 py-2 outline-none resize-none bg-neutral-950 border border-neutral-800 text-neutral-200 caret-blue-500 transition-all duration-150 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
        <p className="text-[11px] mt-1.5 text-neutral-500">Max 280 characters. Shown on your project landing page.</p>
      </div>
    </motion.section>
  );
}
