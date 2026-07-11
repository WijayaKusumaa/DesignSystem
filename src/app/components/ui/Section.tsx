import React from "react";
import { cn } from "./Button";

export function SectionLabel({ index, category }: { index: string; category: string }) {
  return (
    <div className="flex items-center gap-2 mb-6">
      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-neutral-900 text-neutral-500 border border-neutral-800">
        {index}
      </span>
      <span className="text-[11px] font-semibold tracking-widest uppercase text-neutral-500">
        {category}
      </span>
    </div>
  );
}

export function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <>
      <h2 className="text-2xl font-semibold tracking-tight mb-2 text-neutral-200">{title}</h2>
      <p className="text-sm mb-8 leading-relaxed text-neutral-500 max-w-[520px]">{description}</p>
    </>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div className={cn("my-14 border-t border-neutral-900", className)} />;
}
