// Sleek brand logo for AI FAST LAB Ltda.

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", iconOnly = false, size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: {
      svg: "w-6 h-6",
      text: "text-sm",
      sub: "text-[7px]",
      gap: "gap-2",
    },
    md: {
      svg: "w-9 h-9",
      text: "text-xl",
      sub: "text-[9px]",
      gap: "gap-3",
    },
    lg: {
      svg: "w-14 h-14",
      text: "text-2xl sm:text-3xl",
      sub: "text-[11px]",
      gap: "gap-4",
    },
  }[size];

  return (
    <div className={`flex items-center ${sizeClasses.gap} ${className}`}>
      {/* Sleek Futuristic Hexagonal Lightning Logo */}
      <div className={`relative ${sizeClasses.svg} flex items-center justify-center shrink-0`}>
        {/* Outer glowing hexagon border */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full text-brand-cyan/20 animate-pulse"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        >
          <polygon points="50,3 93,25 93,75 50,97 7,75 7,25" />
        </svg>

        {/* Medium hexagon accent with electric blue glow */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full text-brand-electric"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ filter: "drop-shadow(0 0 4px rgba(59, 130, 246, 0.6))" }}
        >
          <polygon points="50,6 90,27 90,73 50,94 10,73 10,27" />
        </svg>

        {/* Core Electric Flash Icon */}
        <div className="relative z-10 text-brand-cyan glow-text font-bold">
          <svg
            viewBox="0 0 24 24"
            className="w-1/2 h-1/2 mx-auto fill-current text-white"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              filter: "drop-shadow(0 0 6px rgba(0, 210, 255, 0.8))",
            }}
          >
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        </div>
      </div>

      {/* Brand Typographic signature strictly matching Slide 1 */}
      {!iconOnly && (
        <div className="flex flex-col select-none">
          <div className="font-display font-bold leading-none tracking-wide flex items-center gap-1.5">
            <span className="text-brand-cyan font-medium">AI</span>
            <span className="text-white">FAST</span>
            <span className="text-brand-electric border-b-2 border-brand-cyan pb-0.5">LAB</span>
          </div>
          <span className={`text-gray-400 font-mono tracking-[0.25em] ${sizeClasses.sub} mt-1 uppercase`}>
            Execution Engine
          </span>
        </div>
      )}
    </div>
  );
}
