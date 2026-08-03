import React from 'react';
import { METRICS } from '../data/agencyData';

interface AboutSectionProps {
  customImages?: Record<string, string>;
  onOpenBooking: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  customImages = {} as Record<string, string>,
  onOpenBooking,
}) => {
  return (
    <section id="nosotros" className="py-24 bg-black relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT - Founder Photo Frame Container (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative w-full aspect-[4/5] bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl group hover:border-blue-500/50 transition-all duration-500">
              <img
                src={customImages.founderPhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'}
                alt="Fundador y Director Creativo de Rohlfing Concept"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Decorative Corner Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-md p-3 rounded-2xl border border-slate-800 flex items-center justify-between text-left">
                <div>
                  <span className="text-[10px] text-blue-400 font-mono font-bold uppercase block">Fundador & Equipo</span>
                  <span className="text-xs font-extrabold text-white">Rohlfing Concept Studio</span>
                </div>
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            </div>
          </div>

          {/* RIGHT - Text & Metrics (7 cols) */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 tracking-widest uppercase">
                <span className="w-6 h-[2px] bg-blue-500" />
                <span>SOBRE NOSOTROS</span>
              </div>

              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                Detrás de Rohlfing Concept
              </h2>

              <p className="text-lg sm:text-xl text-slate-200 font-medium leading-relaxed">
                Rohlfing Concept nace con el objetivo de ayudar a empresas y emprendedores a construir una presencia visual sólida, moderna y profesional.
              </p>

              <p className="text-sm text-slate-400 leading-relaxed">
                Creemos que el diseño no es solo estética, sino un motor estratégico de crecimiento. Cada proyecto que desarrollamos está diseñado para elevar el valor percibido de las marcas, generar confianza inmediata y escalar ventas de forma consistente.
              </p>
            </div>

            {/* 4 Visual Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-900">
              {METRICS.map((m) => (
                <div
                  key={m.id}
                  className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 hover:border-blue-500/50 transition-colors"
                >
                  <span className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 block">
                    {m.value}
                  </span>
                  <span className="text-xs font-bold text-white block mt-1">
                    {m.label}
                  </span>
                  {m.sublabel && (
                    <span className="text-[10px] text-slate-500 block mt-0.5">
                      {m.sublabel}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div>
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl border border-slate-800 hover:border-blue-500 transition-all cursor-pointer"
              >
                <span>Conoce cómo impulsamos tu marca</span>
                <span className="text-blue-400">→</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
