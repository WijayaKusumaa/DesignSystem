import React from "react";
import { Menu, ChevronRight } from "lucide-react";

interface HeaderProps {
  onOpenSidebar: () => void;
  activeNav: string;
}

export function Header({ onOpenSidebar, activeNav }: HeaderProps) {
  return (
    <div className="px-4 sm:px-6 md:px-10 py-6 sm:py-8 sticky top-0 z-10 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-900">
      <div className="flex items-center gap-2 mb-1">
        <button
          onClick={onOpenSidebar}
          className="md:hidden p-1 -ml-1 text-neutral-500 hover:text-white transition-colors cursor-pointer"
          aria-label="Open Sidebar"
        >
          <Menu size={16} />
        </button>
        <div className="flex items-center gap-1.5 text-[11px] text-neutral-500">
          <span>Docs</span>
          <ChevronRight size={10} />
          <span className="text-neutral-400 capitalize">{activeNav}</span>
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-200">Design Tokens</h1>
          <p className="text-sm mt-1 text-neutral-500 max-w-md">
            The single source of truth for colors, typography, and component primitives.
          </p>
        </div>
        <a 
          href="https://github.com/WijayaKusumaa" 
          target="_blank" 
          rel="noreferrer"
          className="hidden md:flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-neutral-900 text-neutral-400 border border-neutral-800 hover:bg-neutral-800 hover:text-neutral-200 transition-colors"
        >
          View on GitHub<ChevronRight size={10} />
        </a>
      </div>
    </div>
  );
}
