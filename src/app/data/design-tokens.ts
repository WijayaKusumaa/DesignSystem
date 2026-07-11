export const navGroups = [
  {
    title: "Foundation",
    items: [
      { id: "colors", label: "Colors", disabled: false },
      { id: "typography", label: "Typography", disabled: false },
    ],
  },
  {
    title: "Components",
    items: [
      { id: "buttons", label: "Buttons", disabled: false },
      { id: "inputs", label: "Inputs", disabled: false },
      { id: "cards", label: "Cards", disabled: false },
      { id: "badges", label: "Badges", disabled: false },
      { id: "modals", label: "Modals", disabled: false },
    ],
  },
];

export const colorGroups = [
  {
    name: "Neutral",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Gray 950", hex: "#0a0a0a" },
      { name: "Gray 900", hex: "#111111" },
      { name: "Gray 800", hex: "#1c1c1c" },
      { name: "Gray 700", hex: "#2e2e2e" },
      { name: "Gray 600", hex: "#454545" },
      { name: "Gray 500", hex: "#878787" },
      { name: "Gray 400", hex: "#ababab" },
      { name: "Gray 300", hex: "#c7c7c7" },
      { name: "Gray 200", hex: "#e0e0e0" },
      { name: "Gray 100", hex: "#f0f0f0" },
      { name: "White", hex: "#ffffff" },
    ],
  },
  {
    name: "Blue",
    colors: [
      { name: "Blue 700", hex: "#0761d1" },
      { name: "Blue 600", hex: "#0070f3" },
      { name: "Blue 500", hex: "#0080ff" },
      { name: "Blue 400", hex: "#3291ff" },
      { name: "Blue 300", hex: "#79b8f3" },
      { name: "Blue 200", hex: "#b3d4f5" },
      { name: "Blue 100", hex: "#d9ecff" },
    ],
  },
  {
    name: "Green",
    colors: [
      { name: "Green 700", hex: "#007a3d" },
      { name: "Green 600", hex: "#0dbb7e" },
      { name: "Green 500", hex: "#50e3c2" },
      { name: "Green 100", hex: "#b3f5e0" },
    ],
  },
  {
    name: "Red",
    colors: [
      { name: "Red 700", hex: "#c50000" },
      { name: "Red 600", hex: "#e00000" },
      { name: "Red 500", hex: "#ff4444" },
      { name: "Red 100", hex: "#ffcccc" },
    ],
  },
  {
    name: "Amber",
    colors: [
      { name: "Amber 700", hex: "#b45309" },
      { name: "Amber 600", hex: "#d97706" },
      { name: "Amber 500", hex: "#f59e0b" },
      { name: "Amber 100", hex: "#fef3c7" },
    ],
  },
];

export const typographyScale = [
  { label: "Display", className: "text-5xl font-bold tracking-tight leading-none", sample: "Ship faster.", meta: { size: "48px", weight: "700", leading: "1.0", tracking: "-0.03em" } },
  { label: "Heading 1", className: "text-4xl font-semibold tracking-tight", sample: "Get started in minutes", meta: { size: "36px", weight: "600", leading: "1.2", tracking: "-0.02em" } },
  { label: "Heading 2", className: "text-3xl font-semibold", sample: "Deploy your application", meta: { size: "30px", weight: "600", leading: "1.3", tracking: "-0.01em" } },
  { label: "Heading 3", className: "text-2xl font-medium", sample: "Framework Configuration", meta: { size: "24px", weight: "500", leading: "1.4", tracking: "0" } },
  { label: "Heading 4", className: "text-xl font-medium", sample: "Environment Variables", meta: { size: "20px", weight: "500", leading: "1.5", tracking: "0" } },
  { label: "Body", className: "text-base font-normal leading-relaxed", sample: "Vercel provides the tools, workflows, and infrastructure you need to build and deploy your web apps faster, without configuration.", meta: { size: "16px", weight: "400", leading: "1.6", tracking: "0" } },
  { label: "Small", className: "text-sm font-normal leading-normal", sample: "Last deployed 3 minutes ago from the main branch via GitHub Actions.", meta: { size: "14px", weight: "400", leading: "1.5", tracking: "0" } },
  { label: "Caption", className: "text-xs font-medium tracking-widest uppercase", sample: "Production · 2 Regions · 99.97% Uptime", meta: { size: "12px", weight: "500", leading: "1.4", tracking: "0.10em" } },
];

export const buttonVariants = [
  { 
    name: "Primary", 
    description: "High-emphasis actions. Use sparingly—one per view.", 
    className: "bg-white text-black hover:bg-neutral-200 border-transparent", 
    label: "Deploy" 
  },
  { 
    name: "Secondary", 
    description: "Medium-emphasis. Pairs alongside a primary action.", 
    className: "bg-neutral-900 text-neutral-200 border-neutral-800 hover:bg-neutral-800 hover:border-neutral-700", 
    label: "Configure" 
  },
  { 
    name: "Outline", 
    description: "Low-emphasis. Navigation and tertiary CTAs.", 
    className: "bg-transparent text-neutral-200 border-neutral-800 hover:bg-neutral-900 hover:border-neutral-700", 
    label: "View Logs" 
  },
  { 
    name: "Ghost", 
    description: "Minimal presence. Toolbars and inline actions.", 
    className: "bg-transparent text-neutral-400 border-transparent hover:bg-neutral-900 hover:text-neutral-200", 
    label: "Cancel" 
  },
  { 
    name: "Destructive", 
    description: "Irreversible or high-risk operations only.", 
    className: "bg-red-600 text-white border-transparent hover:bg-red-700", 
    label: "Delete Project" 
  },
  { 
    name: "Disabled", 
    description: "Unavailable state. Applied to any variant.", 
    className: "bg-neutral-900 text-neutral-700 border-neutral-900 cursor-not-allowed", 
    label: "Submit", 
    isDisabled: true 
  },
];

export const badgeColors = [
  { 
    name: "Default", 
    solid: "bg-neutral-200 text-neutral-900 border-neutral-200", 
    subtle: "bg-neutral-900 text-neutral-400 border-neutral-800", 
    dotClass: "bg-neutral-500" 
  },
  { 
    name: "Blue", 
    solid: "bg-blue-600 text-white border-blue-600", 
    subtle: "bg-blue-950/50 text-blue-400 border-blue-900", 
    dotClass: "bg-blue-400" 
  },
  { 
    name: "Green", 
    solid: "bg-emerald-500 text-white border-emerald-500", 
    subtle: "bg-emerald-950/40 text-emerald-500 border-emerald-900", 
    dotClass: "bg-emerald-500" 
  },
  { 
    name: "Red", 
    solid: "bg-red-600 text-white border-red-600", 
    subtle: "bg-red-950/40 text-red-500 border-red-900", 
    dotClass: "bg-red-500" 
  },
  { 
    name: "Amber", 
    solid: "bg-amber-600 text-white border-amber-600", 
    subtle: "bg-amber-950/40 text-amber-500 border-amber-900", 
    dotClass: "bg-amber-500" 
  },
  { 
    name: "Purple", 
    solid: "bg-purple-600 text-white border-purple-600", 
    subtle: "bg-purple-950/40 text-purple-400 border-purple-900", 
    dotClass: "bg-purple-400" 
  },
];
