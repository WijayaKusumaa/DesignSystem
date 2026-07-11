import React from "react";
import { X } from "lucide-react";
import { navGroups } from "../../data/design-tokens";
import { cn } from "../ui/Button";
import { motion } from "motion/react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeNav: string;
  onNavigate: (id: string) => void;
}

export function Sidebar({ isOpen, onClose, activeNav, onNavigate }: SidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-xs z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Sidebar Content */}
      <aside 
        className={cn(
          "fixed md:static inset-y-0 left-0 flex flex-col shrink-0 overflow-y-auto z-50 bg-neutral-950 transition-transform duration-300 md:flex border-r border-neutral-900 w-56",
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
        style={{ scrollbarWidth: "none" }}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-5 shrink-0 h-14 border-b border-neutral-900">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center rounded-md w-5 h-5 bg-white">
              <div className="rounded-sm w-2 h-2 bg-black" />
            </div>
            <span className="text-sm font-semibold text-neutral-200">Design System</span>
          </div>
          <button 
            className="md:hidden text-neutral-500 hover:text-white transition-colors cursor-pointer"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        {/* Version */}
        <div className="px-4 pt-4 pb-0">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-1 rounded bg-neutral-900 text-neutral-400 border border-neutral-800">
            <span className="inline-block rounded-full w-1 h-1 bg-emerald-500" />
            v2.4.0 — stable
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-6">
          {navGroups.map((group) => (
            <div key={group.title}>
              <div className="px-2 mb-1 text-[10px] font-semibold tracking-widest uppercase text-neutral-600">
                {group.title}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = activeNav === item.id;
                  return (
                    <motion.button
                      whileHover={item.disabled ? {} : { scale: 1.02, x: 2 }}
                      whileTap={item.disabled ? {} : { scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      key={item.id}
                      onClick={() => {
                        if (!item.disabled) {
                          onNavigate(item.id);
                          onClose();
                        }
                      }}
                      disabled={item.disabled}
                      className={cn(
                        "group w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-left text-[13px] transition-colors duration-150 focus:outline-none focus:ring-1 focus:ring-neutral-500",
                        item.disabled 
                          ? "text-neutral-700 cursor-not-allowed" 
                          : isActive 
                            ? "bg-neutral-900 text-neutral-200" 
                            : "text-neutral-500 hover:bg-neutral-900/50 hover:text-neutral-300"
                      )}
                    >
                      <span className={cn(
                        "shrink-0 rounded-full w-[3px] h-4 transition-colors",
                        isActive ? "bg-white" : "bg-transparent group-hover:bg-neutral-700"
                      )} />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.disabled && (
                        <span className="text-[9px] px-1 rounded bg-neutral-900 text-neutral-700">soon</span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 flex items-center gap-2 border-t border-neutral-900">
          <div className="rounded-full flex-1 h-[1px] bg-gradient-to-r from-neutral-800 to-transparent" />
          <span className="text-[10px] text-neutral-600">© 2026 Wijaya Kusuma.</span>
        </div>
      </aside>
    </>
  );
}
