import { useState, useRef } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { Header } from "./components/layout/Header";
import { ColorSection } from "./components/sections/ColorSection";
import { TypographySection } from "./components/sections/TypographySection";
import { ButtonSection } from "./components/sections/ButtonSection";
import { InputSection } from "./components/sections/InputSection";
import { CardSection } from "./components/sections/CardSection";
import { BadgeSection } from "./components/sections/BadgeSection";
import { ModalSection } from "./components/sections/ModalSection";
import { Divider } from "./components/ui/Section";

export default function App() {
  const [activeNav, setActiveNav] = useState<string>("colors");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const colorsRef = useRef<HTMLDivElement>(null);
  const typographyRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const inputsRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const modalsRef = useRef<HTMLDivElement>(null);

  const sectionRefs: Record<string, React.RefObject<HTMLDivElement>> = {
    colors: colorsRef,
    typography: typographyRef,
    buttons: buttonsRef,
    inputs: inputsRef,
    cards: cardsRef,
    badges: badgesRef,
    modals: modalsRef,
  };

  const handleNavigate = (id: string) => {
    if (sectionRefs[id]?.current) {
      setActiveNav(id);
      sectionRefs[id].current!.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="dark flex overflow-hidden antialiased bg-neutral-950 text-neutral-200 h-screen font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        activeNav={activeNav} 
        onNavigate={handleNavigate} 
      />

      <main className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        <Header 
          onOpenSidebar={() => setIsSidebarOpen(true)} 
          activeNav={activeNav} 
        />

        <div className="px-4 sm:px-6 md:px-10 py-6 md:py-10 mx-auto max-w-5xl">
          <ColorSection forwardRef={colorsRef} />
          <Divider />
          <TypographySection forwardRef={typographyRef} />
          <Divider />
          <ButtonSection forwardRef={buttonsRef} />
          <Divider />
          <InputSection forwardRef={inputsRef} />
          <Divider />
          <CardSection forwardRef={cardsRef} />
          <Divider />
          <BadgeSection forwardRef={badgesRef} />
          <Divider />
          <ModalSection forwardRef={modalsRef} />
          
          <div className="h-20" />
        </div>
      </main>
    </div>
  );
}
