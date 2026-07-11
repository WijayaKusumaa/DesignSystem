import React from "react";
import { Globe, GitBranch, Layers } from "lucide-react";
import { SectionLabel, SectionHeading } from "../ui/Section";
import { MetricCard, DeploymentCard, TeamCard, FeatureCard } from "../ui/Card";
import { motion } from "motion/react";

export function CardSection({ forwardRef }: { forwardRef: React.RefObject<HTMLDivElement> }) {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      ref={forwardRef}
    >
      <SectionLabel index="05" category="Components" />
      <SectionHeading 
        title="Card" 
        description="Containers for related content. Cards use a subtle dark surface, a hairline border, and consistent 20px internal padding. Four structural variants below." 
      />

      {/* Metric cards row */}
      <div className="text-[10px] font-semibold tracking-widest uppercase mb-3 text-neutral-500">Metric</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-8">
        <MetricCard label="Total Builds" value="1,284" delta="+12.3%" positive={true} />
        <MetricCard label="Avg. Build Time" value="43s" delta="-8.1%" positive={true} />
        <MetricCard label="Error Rate" value="0.4%" delta="+0.2%" positive={false} />
      </div>

      {/* Data + team cards row */}
      <div className="text-[10px] font-semibold tracking-widest uppercase mb-3 text-neutral-500">List</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
        <DeploymentCard />
        <TeamCard />
      </div>

      {/* Feature cards row */}
      <div className="text-[10px] font-semibold tracking-widest uppercase mb-3 text-neutral-500">Feature</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        <FeatureCard 
          icon={<Globe size={15} />} 
          title="Edge Network" 
          description="Deploy to 40+ regions worldwide. Requests served from the nearest edge node." 
        />
        <FeatureCard 
          icon={<GitBranch size={15} />} 
          title="Preview Deployments" 
          description="Every pull request gets a unique URL for isolated review and testing." 
        />
        <FeatureCard 
          icon={<Layers size={15} />} 
          title="Monorepo Support" 
          description="Turborepo and Nx detected automatically. Build only what changed." 
        />
      </div>
    </motion.section>
  );
}
