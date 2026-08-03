import React from 'react';

interface CtaSectionProps {
  onOpenBooking: () => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Near full screen width container in blue background */}
        <div className="relative rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 p-8 sm:p-16 lg:p-20 overflow-hidden text-center shadow-[0_0_80px_rgba(37,99,235,0.35)] border border-blue-500/40">
          
          {/* Subtle background tech grid pattern */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
              backgroundSize: '40px 40px',
            }}
          />

          {/* Glowing lighting spots */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto space-y-8">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/20 backdrop-blur-md border border-white/20 text-white text-xs font-bold tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>ROHLFING CONCEPT</span>
            </div>

            {/* Giant Title */}
            <h2
              className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08]"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              ¿Listo para transformar <br className="hidden sm:inline" />
              tu marca?
            </h2>

            {/* Subtext */}
            <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto font-medium leading-relaxed">
              Trabajemos juntos para construir una presencia digital que destaque.
            </p>

            {/* Button */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-10 py-5 bg-white text-blue-900 font-extrabold text-sm sm:text-base rounded-2xl shadow-2xl hover:bg-slate-100 hover:scale-[1.03] transition-all duration-300 cursor-pointer flex items-center justify-center gap-3 group"
              >
                <span>Empezar proyecto</span>
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>

              <a
                href="https://wa.me/573242123300?text=Hola%20Rohlfing%20Concept,%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-5 bg-blue-900/40 hover:bg-blue-900/60 text-white font-bold text-sm sm:text-base rounded-2xl border border-white/20 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>Hablar por WhatsApp</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
