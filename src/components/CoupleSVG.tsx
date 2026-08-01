export default function CoupleSVG({ className = "" }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 400 400" 
      className={className}
      fill="none"
    >
      {/* Background glow & sparkles */}
      <circle cx="200" cy="200" r="150" fill="url(#pinkGlow)" opacity="0.3" />
      <path d="M70,120 L80,130 L70,140 L60,130 Z" fill="#ec4899" opacity="0.5" className="animate-pulse"/>
      <path d="M320,100 L325,110 L320,120 L315,110 Z" fill="#ec4899" opacity="0.4" className="animate-pulse delay-150"/>
      <path d="M80,280 L85,285 L80,290 L75,285 Z" fill="#ec4899" opacity="0.6" className="animate-pulse delay-300"/>
      
      {/* Red thread of fate (Hilo rojo) */}
      <path 
        d="M130,220 C 150,260 250,180 270,220" 
        stroke="#ef4444" 
        strokeWidth="3" 
        strokeLinecap="round" 
        strokeDasharray="4 4"
        className="animate-[dash_20s_linear_infinite]"
      />

      {/* Left Figure (Boy) */}
      <g transform="translate(110, 150)">
        {/* Head */}
        <circle cx="20" cy="20" r="18" fill="#cbd5e1" />
        <path d="M5,15 Q20,-5 35,15 Q30,5 20,5 Q10,5 5,15" fill="#475569" /> {/* Hair/Beanie */}
        {/* Body/Hoodie */}
        <path d="M5,40 C -5,70 -10,120 -10,120 L50,120 C 50,120 45,70 35,40 C 35,30 5,30 5,40 Z" fill="#ec4899" />
        <path d="M5,40 C -5,70 0,90 0,90 L40,90 C 40,90 45,70 35,40" fill="#db2777" opacity="0.3"/>
        {/* Arm & Hand holding thread */}
        <path d="M20,50 L25,80 L40,75" stroke="#ec4899" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="40" cy="75" r="5" fill="#fbcfe8" />
      </g>

      {/* Right Figure (Girl) */}
      <g transform="translate(250, 150)">
        {/* Head */}
        <circle cx="20" cy="20" r="16" fill="#cbd5e1" />
        <path d="M5,20 Q20,-5 35,20 C 38,40 38,60 30,70 C 25,60 25,40 35,20" fill="#334155" /> {/* Hair */}
        {/* Body/Hoodie */}
        <path d="M5,40 C -5,70 -10,120 -10,120 L50,120 C 50,120 45,70 35,40 C 35,30 5,30 5,40 Z" fill="#f43f5e" />
        <path d="M5,40 C -5,70 0,90 0,90 L40,90 C 40,90 45,70 35,40" fill="#e11d48" opacity="0.3"/>
        {/* Arm & Hand holding thread */}
        <path d="M20,50 L15,80 L0,75" stroke="#f43f5e" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="0" cy="75" r="4" fill="#fbcfe8" />
      </g>

      {/* Floating Heart */}
      <path 
        d="M190,130 C 190,125 195,120 200,125 C 205,120 210,125 210,130 C 210,140 200,145 200,150 C 200,145 190,140 190,130 Z" 
        fill="#f43f5e"
        className="animate-bounce"
        style={{ transformOrigin: 'center', animationDuration: '3s' }}
      />

      <defs>
        <radialGradient id="pinkGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ec4899" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
        </radialGradient>
        <style>
          {`
            @keyframes dash {
              to {
                stroke-dashoffset: -100;
              }
            }
          `}
        </style>
      </defs>
    </svg>
  );
}
