import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Trash2, Plus, X, Globe, GitBranch } from "lucide-react";
import { SectionLabel, SectionHeading } from "../ui/Section";
import { InputField, InputLabel } from "../ui/Input";
import { Button } from "../ui/Button";
import { motion } from "motion/react";

export function ModalSection({ forwardRef }: { forwardRef: React.RefObject<HTMLDivElement> }) {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      ref={forwardRef}
    >
      <SectionLabel index="07" category="Components" />
      <SectionHeading 
        title="Modal / Dialog" 
        description="Built on Radix UI Dialog. Focus is trapped inside while open. Escape key and outside-click dismiss by default. Two structural patterns below." 
      />

      {/* Live demos */}
      <div className="text-[10px] font-semibold tracking-widest uppercase mb-3 text-neutral-500">Live Demo</div>
      <div className="flex items-center gap-3 mb-10">
        
        {/* Confirmation dialog */}
        <Dialog.Root>
          <Dialog.Trigger asChild>
            <Button variantClassName="bg-neutral-900 text-neutral-200 border-neutral-800 hover:bg-neutral-800 hover:border-neutral-700">
              <Trash2 size={13} className="mr-2" /> Confirmation Dialog
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 transition-opacity" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[400px] bg-neutral-950 border border-neutral-900 rounded-xl z-51 shadow-2xl p-6 outline-none">
              <Dialog.Title className="text-base font-semibold text-neutral-200">Delete Project?</Dialog.Title>
              <Dialog.Description className="text-sm mt-2 text-neutral-400 leading-relaxed">
                The project <strong className="text-neutral-200 font-medium">acme-dashboard</strong> and all of its deployments will be permanently deleted. This action cannot be undone.
              </Dialog.Description>
              <div className="mt-6 flex justify-end gap-2">
                <Dialog.Close asChild>
                  <Button variantClassName="bg-transparent text-neutral-400 border-neutral-800 hover:bg-neutral-900 hover:text-neutral-200">Cancel</Button>
                </Dialog.Close>
                <Dialog.Close asChild>
                  <Button variantClassName="bg-red-600 text-white border-transparent hover:bg-red-700">Delete Project</Button>
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        {/* Form dialog */}
        <Dialog.Root>
          <Dialog.Trigger asChild>
            <Button variantClassName="bg-white text-black hover:bg-neutral-200 border-transparent">
              <Plus size={13} className="mr-2" /> Create Project
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 transition-opacity" />
            <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] bg-neutral-950 border border-neutral-900 rounded-xl z-51 shadow-2xl overflow-hidden outline-none">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-900 bg-neutral-950">
                <Dialog.Title className="text-base font-semibold text-neutral-200">New Project</Dialog.Title>
                <Dialog.Close asChild>
                  <button className="rounded-md p-1 text-neutral-500 hover:bg-neutral-900 hover:text-neutral-200 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-500/50">
                    <X size={16} />
                  </button>
                </Dialog.Close>
              </div>
              {/* Body */}
              <div className="px-6 py-5 space-y-4 bg-neutral-950">
                <Dialog.Description className="sr-only">Create a new project</Dialog.Description>
                <InputField 
                  label="Project Name" 
                  placeholder="my-new-project" 
                  helperText="Must be unique across your account." 
                />
                <div>
                  <InputLabel>Framework</InputLabel>
                  <div className="grid grid-cols-3 gap-2">
                    {["Next.js", "Remix", "SvelteKit"].map((fw, i) => (
                      <button 
                        key={fw} 
                        className={`flex items-center justify-center gap-1.5 py-2 rounded-md text-[13px] font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500/30 ${
                          i === 0 
                            ? "bg-neutral-900 text-neutral-200 border-neutral-600" 
                            : "bg-transparent text-neutral-500 border-neutral-900 hover:bg-neutral-900 hover:text-neutral-300"
                        }`}
                      >
                        <Globe size={12} />{fw}
                      </button>
                    ))}
                  </div>
                </div>
                <InputField 
                  label="Git Repository" 
                  placeholder="github.com/acme/dashboard" 
                  icon={<GitBranch size={14} />} 
                />
              </div>
              {/* Footer */}
              <div className="flex justify-between items-center px-6 py-4 border-t border-neutral-900 bg-neutral-950">
                <button className="text-[13px] text-neutral-500 hover:text-neutral-300 transition-colors focus:outline-none">
                  Import from template
                </button>
                <div className="flex gap-2">
                  <Dialog.Close asChild>
                    <Button variantClassName="bg-transparent text-neutral-400 border-neutral-800 hover:bg-neutral-900 hover:text-neutral-200">Cancel</Button>
                  </Dialog.Close>
                  <Dialog.Close asChild>
                    <Button variantClassName="bg-white text-black hover:bg-neutral-200 border-transparent">Create Project</Button>
                  </Dialog.Close>
                </div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

      </div>

      {/* Anatomy */}
      <div className="text-[10px] font-semibold tracking-widest uppercase mb-3 text-neutral-500">Anatomy</div>
      <div className="rounded-xl overflow-hidden border border-neutral-900">
        {/* Mock modal anatomy */}
        <div className="p-6 bg-neutral-900/40">
          <div className="rounded-xl overflow-hidden mx-auto max-w-[400px] border border-neutral-800 bg-neutral-950 shadow-2xl shadow-black/50">
            {[
              { zone: "Header", desc: "Title + optional icon + close button", bg: "bg-neutral-900/50", border: true },
              { zone: "Body", desc: "Description, form fields, or rich content. Min height 80px. Max height 60vh with internal scroll.", bg: "bg-neutral-950", border: true },
              { zone: "Footer", desc: "Action buttons. Primary on right, destructive left-aligned, cancel before primary.", bg: "bg-neutral-900/50", border: false },
            ].map((row) => (
              <div key={row.zone} className={`px-5 py-4 ${row.bg} ${row.border ? "border-b border-neutral-900" : ""}`}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-neutral-900 text-neutral-400 border border-neutral-800">
                    {row.zone}
                  </span>
                </div>
                <p className="text-[11px] mt-2 text-neutral-500">{row.desc}</p>
              </div>
            ))}
          </div>
        </div>
        {/* Props table */}
        <div className="overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          <div className="min-w-[600px] border-t border-neutral-900">
            {[
              { prop: "defaultOpen", type: "boolean", default: "false", desc: "Uncontrolled initial open state." },
              { prop: "open", type: "boolean", default: "—", desc: "Controlled open state." },
              { prop: "onOpenChange", type: "(open: boolean) => void", default: "—", desc: "Called when open state changes." },
              { prop: "modal", type: "boolean", default: "true", desc: "Locks scroll and traps focus when true." },
            ].map((row, i, arr) => (
              <div 
                key={row.prop} 
                className={`grid grid-cols-[140px_180px_80px_1fr] items-center px-5 py-3 ${
                  i % 2 === 0 ? "bg-neutral-950" : "bg-neutral-900/40"
                } ${i < arr.length - 1 ? "border-b border-neutral-900" : ""}`}
              >
                <span className="font-mono text-[12px] text-neutral-200">{row.prop}</span>
                <span className="font-mono text-[11px] text-emerald-500">{row.type}</span>
                <span className="font-mono text-[11px] text-neutral-500">{row.default}</span>
                <span className="text-[12px] text-neutral-400">{row.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
