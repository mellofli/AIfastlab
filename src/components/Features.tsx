import { START_POINT, QUOTES_SECTION, OUR_ROLE, WHY_US, PHILOSOPHY } from "../data/institutional";
import { Compass, Sparkles, MessageSquare, ArrowRight, XCircle, CheckCircle2 } from "lucide-react";

export default function Features() {
  return (
    <div className="space-y-24" id="features-wrapper">
      
      {/* 1. SECTION: O Ponto de Partida (Slide 2) */}
      <section id="ponto-partida" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <span className="text-xs font-mono text-brand-cyan uppercase tracking-widest font-semibold flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              {START_POINT.category}
            </span>
            <h2 className="font-display font-bold text-white text-3xl sm:text-4xl leading-tight tracking-tight">
              A Inteligência Artificial deixou de ser uma promessa — <span className="text-brand-cyan">o desafio agora é executar.</span>
            </h2>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              {START_POINT.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" id="ponto-partida-cards-grid">
            {START_POINT.cards.map((card, idx) => (
              <div
                key={card.title}
                id={`start-card-${idx}`}
                className="bg-brand-card/50 rounded-2xl p-6 border border-brand-card/90 hover:border-brand-cyan/40 hover:bg-brand-card/70 hover:scale-[1.02] transition-all duration-300 space-y-4 shadow-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                  <XCircle className="w-5 h-5 text-brand-cyan" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-brand-cyan bg-brand-cyan/5 px-2 py-0.5 rounded">
                    {card.badge}
                  </span>
                  <h3 className="font-display font-bold text-white text-lg mt-2">{card.title}</h3>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SECTION: O Que Ouvimos / Quotes bubbles (Slide 4) */}
      <section id="o-que-ouvimos" className="scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-mono text-brand-cyan uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5">
            <MessageSquare className="w-4 h-4" />
            {QUOTES_SECTION.category}
          </span>
          <h2 className="font-display font-bold text-white text-3xl sm:text-4xl tracking-tight">
            {QUOTES_SECTION.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 max-w-md mx-auto">
            A dor corporativa é padrão nas empresas inovadoras. Navegamos por esses dilemas diariamente.
          </p>
        </div>

        {/* Corporate quotes speech bubble grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8" id="quotes-bubble-grid">
          {QUOTES_SECTION.quotes.map((quote) => (
            <div
              key={quote.id}
              id={`quote-bubble-${quote.id}`}
              className="bg-brand-deep/60 rounded-2xl p-5 border border-brand-card/40 flex flex-col justify-between hover:border-brand-cyan/20 transition-all duration-300 relative shadow-md"
            >
              <p className="text-xs sm:text-sm leading-relaxed text-gray-300 italic font-light">
                “{quote.text}”
              </p>
            </div>
          ))}

          {/* Golden Final CTA card containing the mission statement */}
          <div className="bg-gradient-to-br from-brand-blue to-brand-card rounded-2xl p-6 border border-brand-cyan/40 hover:border-brand-cyan transition-all duration-300 flex flex-col justify-between shadow-2xl relative overflow-hidden group col-span-1 md:col-span-2 lg:col-span-1">
            <div className="absolute inset-x-0 bottom-0 h-10 bg-brand-cyan/15 filter blur-xl group-hover:blur-2xl pointer-events-none" />
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="space-y-2 mt-4 relative z-10">
              <span className="text-[10px] uppercase tracking-widest text-brand-cyan font-mono font-bold">A Solução</span>
              <p className="font-display font-bold text-white text-base sm:text-lg leading-snug">
                {QUOTES_SECTION.solution}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION: Nosso Papel / Transitions (Slide 5) */}
      <section id="nosso-papel" className="scroll-mt-24">
        <div className="bg-brand-dark/40 border border-brand-card p-8 rounded-2xl space-y-10 shadow-2xl relative overflow-hidden">
          <div className="absolute -left-12 -top-12 w-48 h-48 bg-brand-cyan/5 rounded-full filter blur-xl" />
          
          <div className="text-center max-w-xl mx-auto space-y-3 relative z-10">
            <span className="text-xs font-mono text-brand-cyan uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5">
              {OUR_ROLE.category}
            </span>
            <h3 className="font-display font-bold text-white text-2xl sm:text-3xl tracking-tight">
              {OUR_ROLE.title}
            </h3>
          </div>

          {/* Three interactive dynamic transit rows */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10" id="role-transitions-list">
            {OUR_ROLE.transitions.map((trans, idx) => (
              <div
                key={idx}
                id={`transition-card-${idx}`}
                className="bg-brand-card/40 rounded-xl p-5 border border-brand-card/60 flex flex-col justify-between space-y-4 hover:border-brand-electric/50 hover:bg-brand-card/60 transition-all duration-300 text-center relative"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">{trans.fromLabel}</span>
                  <span className="text-sm font-bold text-gray-300 font-display block h-8 items-center justify-center flex">
                    {trans.fromValue}
                  </span>
                </div>

                <div className="w-8 h-8 rounded-full bg-brand-cyan/10 text-brand-cyan flex items-center justify-center mx-auto shadow-md">
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1" />
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest block">{trans.toLabel}</span>
                  <span className="text-sm uppercase font-bold text-brand-cyan font-display tracking-wide block h-8 items-center justify-center flex">
                    {trans.toValue}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center text-xs sm:text-sm text-gray-400 max-w-2xl mx-auto border-t border-brand-card/45 pt-6 flex items-center justify-center gap-2 relative z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan shrink-0 animate-ping" />
            <p className="leading-relaxed">{OUR_ROLE.footerText}</p>
          </div>
        </div>
      </section>

      {/* 4. SECTION: Filosofia Pillars (Slide 18) */}
      <section id="filosofia" className="scroll-mt-24">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-mono text-brand-cyan uppercase tracking-widest font-semibold flex items-center justify-center gap-1.5">
            {PHILOSOPHY.category}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6 text-white font-display font-semibold text-lg sm:text-2xl tracking-wide max-w-4xl mx-auto">
            {PHILOSOPHY.pillars.map((pill, idx) => (
              <div key={idx} className="flex items-center gap-2 bg-brand-card/30 px-4 py-2 border border-brand-card/85 rounded-xl">
                <span className="text-brand-cyan">✓</span>
                <span>{pill.text}</span>
                <span className="text-xs font-mono text-gray-400 block font-normal ml-1">({pill.sub})</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SECTION: Diferenciais (Slide 17) */}
      <section id="diferenciais" className="scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Negatives (Red Crosses) */}
          <div className="space-y-5">
            <span className="text-xs font-mono text-brand-cyan uppercase tracking-widest font-semibold flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              {WHY_US.category}
            </span>
            <h3 className="font-display font-bold text-white text-2xl sm:text-3xl leading-tight tracking-tight">
              Mapeamento de desalinhamento do mercado tradicional
            </h3>
            <p className="text-sm text-gray-400">
              Empresas costumam falhar ao contratar fornecedores em caixas isoladas. Dividimos os gargalos comuns que combatemos:
            </p>

            <div className="space-y-3 pt-2" id="why-us-negatives-list">
              {WHY_US.negatives.map((neg, idx) => (
                <div
                  key={idx}
                  id={`negative-bullet-${idx}`}
                  className="flex items-start gap-3 p-3.5 rounded-xl border border-rose-500/10 bg-rose-500/5 hover:bg-rose-500/10 transition-colors"
                >
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                    {neg}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Positives (Somos a Ponte) */}
          <div className="bg-gradient-to-b from-brand-card to-brand-deep rounded-3xl border border-brand-card p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-2xl glowing-border" id="why-us-somos-card">
            <div className="absolute -right-24 -bottom-24 w-60 h-60 bg-brand-cyan/5 rounded-full filter blur-2xl" />
            
            <div className="space-y-2 relative z-10">
              <span className="text-xs font-mono tracking-widest text-brand-cyan font-bold block">{WHY_US.positiveMain}</span>
              <h4 className="font-display font-bold text-white text-xl sm:text-2xl leading-snug">
                {WHY_US.positiveTitle}
              </h4>
            </div>

            <div className="space-y-3 relative z-10" id="why-us-positives-bullets">
              {WHY_US.bullets.map((bullet, idx) => (
                <div
                  key={idx}
                  id={`positive-bullet-${idx}`}
                  className="flex items-start gap-3 p-3 rounded-lg bg-brand-dark/40 border border-brand-card/50 hover:border-brand-cyan/20 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-gray-200 font-medium leading-relaxed">
                    {bullet}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
