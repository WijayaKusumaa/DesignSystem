import React, { useState } from "react";
import { TrendingUp, TrendingDown, GitBranch, Clock, CheckCircle, XCircle, ExternalLink, Plus } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "./Button";

export function MetricCard({ label, value, delta, positive }: { label: string; value: string; delta: string; positive: boolean }) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="rounded-xl p-5 flex flex-col gap-4 bg-neutral-950 border border-neutral-900 hover:border-neutral-800 hover:shadow-xl hover:shadow-black/50 cursor-default"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-neutral-500">{label}</span>
        <span className={cn(
          "text-[10px] px-2 py-0.5 rounded-full font-medium border",
          positive ? "bg-emerald-950/30 text-emerald-500 border-emerald-900/50" : "bg-red-950/30 text-red-500 border-red-900/50"
        )}>
          {delta}
        </span>
      </div>
      <div>
        <div className="text-3xl font-bold tracking-tight text-neutral-200">{value}</div>
        <div className="text-[11px] mt-1 flex items-center gap-1 text-neutral-500">
          {positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          vs last 7 days
        </div>
      </div>
    </motion.div>
  );
}

export function DeploymentCard() {
  const deployments = [
    { env: "Production", branch: "main", status: "ready", time: "3m ago", url: "wijayakusuma.com" },
    { env: "Preview", branch: "feat/auth", status: "building", time: "just now", url: "—" },
    { env: "Staging", branch: "staging", status: "error", time: "42m ago", url: "stg.wijayakusuma.com" },
  ];
  const statusConfig: Record<string, { icon: React.ReactNode; colorClass: string }> = {
    ready: { icon: <CheckCircle size={12} />, colorClass: "text-emerald-500" },
    building: { icon: <Clock size={12} />, colorClass: "text-amber-500" },
    error: { icon: <XCircle size={12} />, colorClass: "text-red-500" },
  };

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="rounded-xl overflow-hidden bg-neutral-950 border border-neutral-900 hover:border-neutral-800 hover:shadow-xl hover:shadow-black/50"
    >
      <div className="px-5 py-4 flex items-center justify-between border-b border-neutral-900 bg-neutral-900/20">
        <span className="text-sm font-medium text-neutral-200">Deployments</span>
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <ExternalLink size={13} className="text-neutral-500 hover:text-neutral-300 transition-colors cursor-pointer" />
        </motion.div>
      </div>
      {deployments.map((d, i) => {
        const s = statusConfig[d.status];
        return (
          <div key={d.env} className={cn("px-5 py-3 flex items-center gap-3 hover:bg-neutral-900/50 transition-colors", i < deployments.length - 1 && "border-b border-neutral-900")}>
            <span className={s.colorClass}>{s.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium truncate text-neutral-200">{d.env}</div>
              <div className="text-[11px] flex items-center gap-1 mt-0.5 text-neutral-500">
                <GitBranch size={10} />{d.branch}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[11px] text-neutral-500">{d.time}</div>
              {d.url !== "—" && <div className="text-[10px] mt-0.5 text-neutral-500 font-mono">{d.url}</div>}
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}

export function TeamCard() {
  const members = [
    { name: "Wijaya Kusuma", role: "Owner", initials: "WK", color: "#0070f3" },
    { name: "Farida Rachmawati", role: "Developer", initials: "FR", color: "#7c3aed" },
    { name: "Tsaniatuz Rizky", role: "Viewer", initials: "TR", color: "#0dbb7e" },
  ];
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="rounded-xl overflow-hidden bg-neutral-950 border border-neutral-900 hover:border-neutral-800 hover:shadow-xl hover:shadow-black/50"
    >
      <div className="px-5 py-4 flex items-center justify-between border-b border-neutral-900 bg-neutral-900/20">
        <span className="text-sm font-medium text-neutral-200">Team</span>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1 text-[11px] px-2 py-1 rounded-md bg-neutral-900 text-neutral-400 border border-neutral-800 hover:bg-neutral-800 hover:text-neutral-200 transition-colors"
        >
          <Plus size={10} /> Invite
        </motion.button>
      </div>
      {members.map((m, i) => (
        <div key={m.name} className={cn("px-5 py-3 flex items-center gap-3 hover:bg-neutral-900/50 transition-colors", i < members.length - 1 && "border-b border-neutral-900")}>
          <div className="rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0" style={{ width: "28px", height: "28px", background: m.color + "22", color: m.color, border: `1px solid ${m.color}44` }}>
            {m.initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-medium truncate text-neutral-200">{m.name}</div>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-neutral-900 text-neutral-400 border border-neutral-800">{m.role}</span>
        </div>
      ))}
    </motion.div>
  );
}

export function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="group rounded-xl p-5 bg-neutral-950 border border-neutral-900 hover:bg-neutral-900/60 hover:border-neutral-800 hover:shadow-2xl hover:shadow-black/50 cursor-default"
    >
      <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-4 bg-neutral-900 border border-neutral-800 text-neutral-500 group-hover:text-neutral-300 group-hover:border-neutral-700 transition-colors">
        {icon}
      </div>
      <div className="text-sm font-semibold mb-1 text-neutral-200 group-hover:text-white transition-colors">{title}</div>
      <div className="text-[13px] leading-relaxed text-neutral-500">{description}</div>
    </motion.div>
  );
}
