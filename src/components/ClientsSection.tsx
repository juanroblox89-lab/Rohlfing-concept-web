import React from 'react';
import { Logo } from './Logo';

interface ClientsSectionProps {
  customImages?: Record<string, string>;
}

export const ClientsSection: React.FC<ClientsSectionProps> = ({ customImages = {} as Record<string, string> }) => {
  return (
    <section className="py-10 md:py-14 bg-black border-y border-slate-900/80 relative overflow-hidden select-none">
      {/* Background ambient lighting glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/20 via-transparent to-blue-950/20 opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {customImages.clientsBanner ? (
          <div className="w-full flex justify-center items-center">
            <img
              src={customImages.clientsBanner}
              alt="Logos de Clientes Rohlfing Concept"
              className="w-full h-auto max-h-36 object-contain rounded-xl shadow-2xl transition-all duration-300 hover:scale-[1.01]"
            />
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            {/* Section Header Label - Desktop & Mobile */}
            <div className="lg:w-1/4 flex items-center justify-center lg:justify-start gap-4 border-b lg:border-b-0 lg:border-r border-slate-800/80 pb-4 lg:pb-0 lg:pr-8 w-full shrink-0">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shrink-0" />
              <div className="text-left leading-tight">
                <span className="text-[11px] font-bold tracking-widest text-slate-400 uppercase block">
                  HAN CONFIADO
                </span>
                <span className="text-[11px] font-bold tracking-widest text-slate-400 uppercase block">
                  EN NOSOTROS
                </span>
              </div>
            </div>

            {/* Desktop View: Clean horizontal logo strip matching the screenshot */}
            <div className="hidden lg:flex flex-1 items-center justify-between gap-8 px-4 overflow-x-auto no-scrollbar">
              
              {/* Logo 1: Villa Grande */}
              <div className="flex flex-col items-center justify-center text-slate-300 hover:text-white transition-all duration-300 opacity-80 hover:opacity-100 cursor-pointer group">
                <div className="flex flex-col items-center">
                  <span className="text-amber-400 text-sm mb-0.5">🍃</span>
                  <span className="text-sm font-extrabold tracking-widest leading-none font-serif text-slate-100 group-hover:text-amber-300">
                    VILLA
                  </span>
                  <span className="text-xs font-bold tracking-widest leading-none font-serif text-slate-200 group-hover:text-amber-300 mt-0.5">
                    GRANDE
                  </span>
                  <span className="text-[7px] text-slate-500 tracking-wider uppercase mt-1">HOTEL CAMPESTRE</span>
                </div>
              </div>

              {/* Logo 2: El Tizón Dorado */}
              <div className="flex flex-col items-center justify-center text-slate-300 hover:text-white transition-all duration-300 opacity-80 hover:opacity-100 cursor-pointer group">
                <div className="flex flex-col items-center">
                  <span className="text-base font-black tracking-wider text-amber-100 group-hover:text-amber-400 leading-none">
                    EL TIZÓN
                  </span>
                  <span className="text-xs font-black tracking-widest text-amber-500 leading-none mt-0.5">
                    DORADO
                  </span>
                  <span className="text-[7px] text-slate-500 tracking-widest uppercase mt-1 font-semibold">
                    ASADOS & PARRILLA
                  </span>
                </div>
              </div>

              {/* Logo 3: Ricos Pandeyucas */}
              <div className="flex flex-col items-center justify-center text-slate-300 hover:text-white transition-all duration-300 opacity-80 hover:opacity-100 cursor-pointer group">
                <div className="flex flex-col items-center">
                  <span className="text-[8px] italic text-amber-400 font-serif">Ricos</span>
                  <span className="text-sm font-black tracking-tight text-white group-hover:text-blue-400 leading-none uppercase">
                    PÁNDEYUCAS
                  </span>
                </div>
              </div>

              {/* Logo 4: La Antioqueñita */}
              <div className="flex flex-col items-center justify-center text-slate-300 hover:text-white transition-all duration-300 opacity-80 hover:opacity-100 cursor-pointer group">
                <div className="flex flex-col items-center">
                  <span className="text-xs text-blue-400 mb-0.5">🏔️</span>
                  <span className="text-xs font-extrabold tracking-wider text-slate-200 group-hover:text-white uppercase leading-none">
                    LA ANTIOQUEÑITA
                  </span>
                  <span className="text-[7px] text-slate-500 tracking-wider uppercase mt-1">Café & Restaurante</span>
                </div>
              </div>

              {/* Logo 5: Celebraciones del Norte */}
              <div className="flex flex-col items-center justify-center text-slate-300 hover:text-white transition-all duration-300 opacity-80 hover:opacity-100 cursor-pointer group">
                <div className="flex flex-col items-center">
                  <span className="text-sm font-serif font-black text-slate-200 group-hover:text-blue-400 leading-none">GN</span>
                  <span className="text-[9px] font-bold tracking-widest text-slate-400 uppercase mt-0.5">
                    CELEBRACIONES
                  </span>
                  <span className="text-[7px] text-slate-500 tracking-widest uppercase">DEL NORTE</span>
                </div>
              </div>

              {/* Logo 6: Doña Rosa */}
              <div className="flex flex-col items-center justify-center text-slate-300 hover:text-white transition-all duration-300 opacity-80 hover:opacity-100 cursor-pointer group">
                <div className="flex flex-col items-center">
                  <span className="text-xs text-rose-400 mb-0.5">☸️</span>
                  <span className="text-xs font-extrabold tracking-wider text-slate-200 group-hover:text-rose-300 uppercase leading-none">
                    DOÑA ROSA
                  </span>
                  <span className="text-[7px] text-slate-500 tracking-wider uppercase mt-0.5">RESTAURANTE</span>
                </div>
              </div>

            </div>

            {/* Mobile View: Circular Emblem Badges as seen in the phone photo */}
            <div className="lg:hidden w-full grid grid-cols-2 sm:grid-cols-3 gap-4 justify-items-center pt-2">
              
              {/* Badge 1: Villa Grande */}
              <div className="w-20 h-20 rounded-full bg-slate-950 border-2 border-amber-500/60 p-1 flex items-center justify-center shadow-lg">
                <div className="w-full h-full rounded-full bg-slate-900 flex flex-col items-center justify-center text-amber-400 text-center p-1">
                  <span className="text-xs">🍃</span>
                  <span className="text-[7px] font-black uppercase text-amber-200 leading-tight">VILLA GRANDE</span>
                </div>
              </div>

              {/* Badge 2: El Tizón Dorado */}
              <div className="w-20 h-20 rounded-full bg-slate-950 border-2 border-amber-600/60 p-1 flex items-center justify-center shadow-lg">
                <div className="w-full h-full rounded-full bg-amber-950/60 flex flex-col items-center justify-center text-amber-400 text-center p-1">
                  <span className="text-xs">🔥</span>
                  <span className="text-[7px] font-black uppercase text-amber-200 leading-tight">TIZÓN DORADO</span>
                </div>
              </div>

              {/* Badge 3: Luz del Campo */}
              <div className="w-20 h-20 rounded-full bg-slate-950 border-2 border-yellow-500/60 p-1 flex items-center justify-center shadow-lg">
                <div className="w-full h-full rounded-full bg-slate-900 flex flex-col items-center justify-center text-yellow-400 text-center p-1">
                  <span className="text-xs">🏢</span>
                  <span className="text-[7px] font-black uppercase text-yellow-200 leading-tight">LUZ DEL CAMPO</span>
                </div>
              </div>

              {/* Badge 4: Plomería Norte */}
              <div className="w-20 h-20 rounded-full bg-slate-950 border-2 border-blue-500/60 p-1 flex items-center justify-center shadow-lg">
                <div className="w-full h-full rounded-full bg-white flex flex-col items-center justify-center text-blue-900 text-center p-1">
                  <span className="text-xs">🔷</span>
                  <span className="text-[7px] font-black uppercase text-orange-600 leading-tight">PLOMERÍA NORTE</span>
                </div>
              </div>

              {/* Badge 5: Doña Rosa */}
              <div className="w-20 h-20 rounded-full bg-slate-950 border-2 border-rose-500/60 p-1 flex items-center justify-center shadow-lg">
                <div className="w-full h-full rounded-full bg-rose-950/40 flex flex-col items-center justify-center text-rose-300 text-center p-1">
                  <span className="text-xs">☸️</span>
                  <span className="text-[7px] font-black uppercase text-rose-200 leading-tight">DOÑA ROSA</span>
                </div>
              </div>

              {/* Badge 6: Ricos Pandeyucas */}
              <div className="w-20 h-20 rounded-full bg-slate-950 border-2 border-cyan-500/60 p-1 flex items-center justify-center shadow-lg">
                <div className="w-full h-full rounded-full bg-cyan-950/40 flex flex-col items-center justify-center text-cyan-300 text-center p-1">
                  <span className="text-xs">🥐</span>
                  <span className="text-[7px] font-black uppercase text-cyan-200 leading-tight">PANDEYUCAS</span>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};
