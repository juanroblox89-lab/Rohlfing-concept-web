import React from 'react';
import { CASE_STUDIES } from '../data/agencyData';
import { TrendingUp, ArrowUpRight } from 'lucide-react';

interface CaseStudiesSectionProps {
  customImages?: Record<string, string>;
  onOpenBooking: (clientName?: string) => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  customImages = {} as Record<string, string>,
  onOpenBooking,
}) => {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden border-y border-slate-900">
      {/* Background glowing mesh */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left space-y-3 max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span>CASOS DE ÉXITO</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
          >
            Resultados reales
          </h2>

          <p className="text-base text-slate-400 font-normal">
            No solo diseñamos. Creamos impacto.
          </p>
        </div>

        {/* 3 Cases Grid */}
        <div className="space-y-12">
          {CASE_STUDIES.map((cs, idx) => {
            const customImg = customImages[`case_${cs.id}`];

            return (
              <div
                key={cs.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-black/60 border border-slate-800/80 rounded-3xl p-6 sm:p-10 hover:border-blue-500/40 transition-all duration-300 shadow-2xl ${
                  idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image / Mockup Slot - 6 cols */}
                <div
                  className={`lg:col-span-6 w-full aspect-[16/10] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden relative group ${
                    idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {customImg ? (
                    <img
                      src={customImg}
                      alt={cs.client}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    /* Tech Frame Mockup Representation */
                    <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-slate-900 via-slate-950 to-black relative">
                      <div className="flex justify-between items-start z-10">
                        <span className="px-3 py-1 rounded-full bg-blue-600/20 text-blue-400 text-xs font-semibold border border-blue-500/30">
                          {cs.category}
                        </span>
                        <span className="text-xs font-mono text-slate-500">CASO 0{idx + 1}</span>
                      </div>

                      <div className="my-auto text-left space-y-2 z-10">
                        <h4 className="text-xl sm:text-2xl font-black text-white">{cs.client}</h4>
                        <p className="text-xs text-slate-400 max-w-md line-clamp-2">{cs.title}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-800/80 flex justify-between items-center text-[11px] text-slate-500 z-10">
                        <span>[ Muestrario de Proyecto ]</span>
                        <span className="text-blue-400 font-medium">Ver completo →</span>
                      </div>
                      
                      {/* Decorative gradient radial */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-transparent pointer-events-none" />
                    </div>
                  )}
                </div>

                {/* Case Info - 6 cols */}
                <div
                  className={`lg:col-span-6 space-y-6 text-left ${
                    idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <span className="text-xs font-bold text-blue-400 tracking-wider uppercase">
                      {cs.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                      {cs.client}
                    </h3>
                    <h4 className="text-base text-slate-300 font-medium mt-1">
                      {cs.title}
                    </h4>
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed font-normal">
                    {cs.description}
                  </p>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-900">
                    {cs.metrics.map((metric, i) => (
                      <div key={i} className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80">
                        <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold">
                          <TrendingUp className="w-3.5 h-3.5" />
                          <span>{metric.value}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-medium mt-1 leading-tight">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <button
                      onClick={() => onOpenBooking(`Proyecto similar a ${cs.client}`)}
                      className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <span>Obtener un resultado similar para tu marca</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
