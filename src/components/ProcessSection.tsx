import React from 'react';
import { PROCESS_STEPS } from '../data/agencyData';

export const ProcessSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      {/* Background glowing line */}
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-600/30 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-left space-y-3 max-w-xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span>METODOLOGÍA</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
          >
            Cómo trabajamos
          </h2>
        </div>

        {/* 4 Connected Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Desktop Connecting Bar behind steps */}
          <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-blue-600/20 via-blue-500/80 to-blue-600/20 z-0 pointer-events-none" />

          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="group relative bg-black/80 border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-500/60 hover:bg-slate-900/90 transition-all duration-300 shadow-xl z-10 text-left"
            >
              <div>
                {/* Step Number Circle */}
                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-500 font-extrabold text-base flex items-center justify-center mb-6 transition-all duration-300 shadow-lg">
                  {step.number}
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  {step.title}
                </h3>

                <p className="text-sm font-semibold text-slate-300 mb-3">
                  {step.description}
                </p>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {step.details}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-900/80 flex items-center justify-between text-[11px] text-slate-500 group-hover:text-blue-400">
                <span>Fase {step.number}</span>
                <span className="font-mono">Rohlfing Standard</span>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
