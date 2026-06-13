import { HERO_CONTENT, THESIS } from "../data/institutional";
import { ChevronDown, Sparkles } from "lucide-react";

interface HeroProps {
  onExploreMethodology: () => void;
}

export default function Hero({ onExploreMethodology }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-brand-dark"
    >
      {/* 1. Futuristic Tech Background - Grids & Glowing Nodes */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      
      {/* Ambient Radial glowing spots */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-brand-blue/10 filter blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-cyan/5 filter blur-3xl animate-pulse pointer-events-none" />

      {/* Slide 1 background circle element (the big stylized deep blue sphere in the bottom right corner of slide 1) */}
      <div className="absolute -right-24 top-20 w-80 h-96 sm:w-1/3 sm:h-2/3 rounded-full bg-slate-900/40 border border-brand-blue/20 filter pointer-events-none select-none blur-sm" />

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-10" id="hero-interactive-content">
        
        {/* Floating Capsule Badge */}
        <div id="hero-floating-badge" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-cyan/30 bg-brand-cyan/5 text-xs sm:text-sm text-brand-cyan font-mono tracking-wider mx-auto animate-bounce uppercase">
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
          <span>{HERO_CONTENT.banner}</span>
        </div>

        {/* Hero Headlines */}
        <div className="space-y-4 max-w-4xl mx-auto">
          <h1 className="font-display font-extrabold text-white text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none">
            Da intenção à <span className="text-brand-cyan bg-clip-text">execução</span> inteligente<span className="text-brand-electric">.</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {HERO_CONTENT.subtitle}
          </p>
          <p className="text-xs sm:text-sm text-brand-cyan max-w-3xl mx-auto leading-relaxed font-mono px-4 border-l-2 border-brand-cyan/40 italic">
            “Revisamos e desdobramos grandes ideias em entregas rápidas, diretas e mensuráveis, acelerando resultados sem perder governança.”
          </p>
        </div>

        {/* Call to Actions (Secure direct mailto contact) */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center pt-2" id="hero-action-buttons">
          <a
            id="hero-contact-email-btn"
            href="mailto:info@aifastlab.site?subject=Contato%20-%20AI%20Fast%20Lab"
            className="glow-on-hover px-8 py-4 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-brand-blue to-brand-cyan text-brand-dark flex items-center gap-2 transform active:scale-[0.98] duration-150 cursor-pointer shadow-lg shadow-brand-cyan/20"
          >
            Falar com a AI Fast Lab
          </a>
          <button
            onClick={onExploreMethodology}
            className="px-8 py-4 rounded-xl text-xs sm:text-sm font-bold border border-brand-card bg-brand-card/30 text-white hover:bg-brand-card/75 transition flex items-center gap-2 cursor-pointer active:scale-[0.98] duration-150"
          >
            <span>Explorar Desafios & Diferenciais</span>
            <ChevronDown className="w-4 h-4 text-brand-cyan" />
          </button>
        </div>

        {/* Tese da AI Fast Lab (Slide 19) structured as a manifest/thesis section inside Hero to hook users */}
        <div className="mt-16 max-w-4xl mx-auto p-6 sm:p-8 rounded-2xl bg-brand-card/30 border border-brand-card/80 text-left space-y-6 shadow-2xl relative" id="hero-thesis-manifesto">
          <div className="absolute top-0 right-10 transform -translate-y-1/2 bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan font-mono text-[9px] uppercase tracking-widest py-1 px-3 rounded-full">
            TESE DA AI FAST LAB
          </div>
          
          <h3 className="font-display font-bold text-white text-lg sm:text-xl leading-snug">
            “A próxima vantagem competitiva não será ter acesso à IA — será transformá-la em <span className="text-brand-cyan">execução disciplinada</span> e valor contínuo.”
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm text-gray-400 leading-relaxed font-light">
            <p>{THESIS.bodyLeft}</p>
            <p>{THESIS.bodyRight}</p>
          </div>
        </div>

      </div>
    </section>
  );
}
