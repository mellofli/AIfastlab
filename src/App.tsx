/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Logo from "./components/Logo";
import PrivacyPolicyModal from "./components/PrivacyPolicyModal";

export default function App() {
  const [activeSection, setActiveSection] = useState("inicio");
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  // Smooth scroll handler
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = document.getElementById("main-navbar")?.offsetHeight || 70;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarHeight - 10;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(sectionId);
    }
  };

  // Basic scroll observer to set active link
  useEffect(() => {
    const sections = ["inicio", "ponto-partida", "diferenciais"];
    
    const handleScrollObserve = () => {
      const scrollPosition = window.scrollY + 180;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollObserve);
    return () => window.removeEventListener("scroll", handleScrollObserve);
  }, []);

  return (
    <div id="app-root-container" className="bg-brand-dark min-h-screen text-gray-100 selection:bg-brand-cyan selection:text-brand-dark overflow-x-hidden">
      {/* 1. Header Navigation */}
      <Navbar onScrollToSection={handleScrollToSection} activeSection={activeSection} />

      {/* 2. Hero and Thesis Section (Slide 1 & Slide 19) */}
      <Hero
        onExploreMethodology={() => handleScrollToSection("ponto-partida")}
      />

      {/* Main Content Sections Wrapper */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-32" id="main-content-layout">
        
        {/* 3. Operational Grid Challenges & Pillars (Slide 2, 4, 5, 17, 18) */}
        <Features />

      </main>

      {/* 6. IMMERSIVE BRANDING FOOTER (Slide 32 "Vamos fazer a transformação acontecer") */}
      <footer className="bg-brand-deep/80 border-t border-brand-card/90 mt-24 py-16 relative overflow-hidden" id="page-footer">
        {/* Visual lighting bolt circle aura */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-cyan/5 rounded-full filter blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
          
          {/* Final Callout Banner */}
          <div className="text-center max-w-3xl mx-auto space-y-6 pb-8 border-b border-brand-card/60">
            <Logo size="lg" className="justify-center" />
            
            <div className="space-y-3">
              <h3 className="font-display font-black text-white text-2xl sm:text-4xl leading-tight tracking-tight">
                Vamos fazer a transformação <span className="text-brand-cyan">acontecer.</span>
              </h3>
              <p className="text-sm sm:text-base text-gray-400 max-w-md mx-auto italic font-light leading-relaxed">
                “Da curiosidade para a clareza. Da clareza para a ação. Da ação para resultados mensuráveis.”
              </p>
            </div>
          </div>

          {/* Footer multi-column with coordinates */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start text-xs font-mono text-gray-500" id="footer-details-grid">
            
            {/* Prestador de Serviço information matching Slide 26 strictly */}
            <div className="md:col-span-5 space-y-3 bg-brand-card/25 p-5 rounded-2xl border border-brand-card/40">
              <span className="text-[10px] text-brand-cyan font-bold uppercase tracking-wider block">PRESTADOR DE SERVIÇO</span>
              <p className="text-sm font-bold text-white uppercase tracking-wide">AI FAST LAB Ltda.</p>
              
              <div className="space-y-1.5 text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">CNPJ:</span>
                  <span>07.824.912/0001-89</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">WhatsApp:</span>
                  <a href="https://wa.me/5511976039703" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">+55 (11) 97603-9703</a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600">E-mail:</span>
                  <a href="mailto:info@aifastlab.site" className="hover:text-white transition">info@aifastlab.site</a>
                </div>
              </div>
            </div>

            {/* Middle coordinates */}
            <div className="md:col-span-4 space-y-3 text-gray-400">
              <span className="text-[10px] text-brand-cyan font-bold uppercase tracking-wider block">Founder</span>
              <p className="text-sm font-medium text-white">Felipe Mello</p>
              <p className="text-xs leading-relaxed max-w-xs text-gray-500">
                Consultoria e alocação dedicada de agentes experientes em frameworks ágeis e tecnologias autônomas de IA Generativa.
              </p>
            </div>

            {/* Quick links & Copyright */}
            <div className="md:col-span-3 space-y-4">
              <span className="text-[10px] text-brand-cyan font-bold uppercase tracking-wider block">Navegação Rápida</span>
              <div className="flex flex-col gap-2">
                <button onClick={() => handleScrollToSection("inicio")} className="text-left text-gray-400 hover:text-white text-xs transition cursor-pointer">↑ Voltar ao Topo</button>
                <button onClick={() => handleScrollToSection("ponto-partida")} className="text-left text-gray-400 hover:text-white text-xs transition cursor-pointer">Desafios</button>
                <button onClick={() => handleScrollToSection("diferenciais")} className="text-left text-gray-400 hover:text-white text-xs transition cursor-pointer">Diferenciais</button>
              </div>
            </div>
          </div>

          {/* Copyright line */}
          <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-600 font-mono pt-4 border-t border-brand-card/40 gap-4">
            <p>© 2026 AI FAST LAB Ltda. Todos os direitos reservados.</p>
            <div className="flex items-center gap-4">
              <button onClick={() => setIsPrivacyOpen(true)} className="hover:text-gray-400 transition cursor-pointer">Política de Privacidade</button>
              <span>•</span>
              <button 
                onClick={() => setIsPrivacyOpen(true)} 
                className="hover:text-brand-cyan hover:bg-brand-cyan/10 transition cursor-pointer font-bold text-brand-cyan bg-brand-cyan/5 px-2 py-0.5 rounded border border-brand-cyan/20"
              >
                Tratamento de dados orientado pela LGPD
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* Privacy Policy Modal overlay */}
      <PrivacyPolicyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
    </div>
  );
}

