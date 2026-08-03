import React from 'react';
import defaultHeroDesktop from '../assets/images/hero_desktop_mockup_1785790978619.jpg';
import defaultHeroMobile from '../assets/images/hero_mobile_mockup_1785790991390.jpg';
import defaultHeroComposition from '../assets/images/hero_3d_composition_1785791089686.jpg';

interface HeroProps {
  onOpenBooking: () => void;
  customImages?: Record<string, string>;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, customImages = {} as Record<string, string> }) => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center bg-[#020617] text-white overflow-hidden select-none">
      {/* Background subtle blue glowing flares (Linear SaaS style, no heavy grid) */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-950/80 to-slate-950 pointer-events-none" />

      {/* Optional custom background image overlay if uploaded */}
      {customImages.heroBg && (
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 pointer-events-none mix-blend-luminosity"
          style={{ backgroundImage: `url(${customImages.heroBg})` }}
        />
      )}

      {/* Subtle light streak ray */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-full lg:w-3/4 h-96 bg-gradient-to-l from-blue-500/10 via-indigo-500/5 to-transparent blur-3xl pointer-events-none transform -rotate-6" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[calc(100vh-10rem)]">
          
          {/* LEFT COLUMN - 45% (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-6 text-left">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-blue-500/30 text-blue-400 text-[11px] font-bold tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              <span>AGENCIA CREATIVA</span>
            </div>

            {/* Main Title - Clean size, exact line breaks */}
            <h1
              className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-black text-white tracking-tight leading-[1.1]"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              Creamos marcas <br />
              <span className="text-slate-100">que </span>
              <span className="text-white">destacan,</span> <br />
              <span className="text-blue-500">venden y crecen.</span>
            </h1>

            {/* Subtitle / Description - Max 5 lines */}
            <p className="text-base sm:text-lg text-slate-300 max-w-lg leading-relaxed font-normal">
              Diseño gráfico, contenido audiovisual, branding y desarrollo web para empresas que quieren verse tan profesionales como son.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
              <a
                href="#proyectos"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              >
                <span>Ver proyectos</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>

              <button
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-bold text-slate-200 bg-slate-900/90 border border-slate-700/80 hover:border-slate-500 hover:bg-slate-800 hover:text-white rounded-xl transition-all duration-300 cursor-pointer"
              >
                <span>Agendar llamada</span>
                <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN - 55% (7 cols on lg) Visual Composition */}
          <div className="lg:col-span-7 relative flex items-center justify-center min-h-[460px] sm:min-h-[520px] lg:min-h-[580px]">
            {/* Background 3D Lighting & Radial Ambient Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/30 via-indigo-600/20 to-amber-500/20 rounded-full blur-3xl transform scale-110 pointer-events-none" />
            
            {/* Ambient Particle Sparks */}
            <div className="absolute top-10 right-16 w-2 h-2 rounded-full bg-blue-400 blur-[1px] animate-pulse" />
            <div className="absolute bottom-16 left-12 w-2.5 h-2.5 rounded-full bg-amber-400/60 blur-[1px] animate-ping" />
            <div className="absolute top-1/2 right-4 w-1.5 h-1.5 rounded-full bg-sky-300 blur-[1px]" />

            {/* MAIN 3D CANVAS STAGE */}
            <div className="relative w-full max-w-2xl mx-auto aspect-[16/11] flex items-center justify-center select-none" style={{ perspective: '1200px' }}>
              
              {/* ======================================================== */}
              {/* 1. CENTER DOMINANT DESKTOP MONITOR (EL TIZÓN DORADO)    */}
              {/* ======================================================== */}
              <div 
                className="absolute top-[2%] left-[10%] sm:left-[12%] w-[78%] sm:w-[75%] aspect-[16/10] bg-slate-950 border border-slate-700/80 rounded-2xl shadow-[0_30px_90px_rgba(0,0,0,0.95)] overflow-hidden z-10 transition-all duration-500 hover:border-blue-500/70 hover:shadow-[0_35px_100px_rgba(37,99,235,0.3)]"
                style={{ transform: 'rotateY(-4deg) rotateX(2deg)' }}
              >
                {/* Browser Glass Top Bar */}
                <div className="h-6 sm:h-7 bg-slate-900 border-b border-slate-800 px-3 flex items-center justify-between z-20 relative">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500/80" />
                    <span className="w-2 h-2 rounded-full bg-yellow-500/80" />
                    <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="px-3 py-0.5 rounded-md bg-slate-950 border border-slate-800 text-[9px] text-slate-300 font-mono flex items-center gap-1">
                    <span className="text-emerald-400">🔒</span>
                    <span>eltizondorado.com</span>
                  </div>
                  <div className="w-4" />
                </div>

                {/* Monitor Screen Frame & Content */}
                <div className="relative w-full h-[calc(100%-1.5rem)] bg-black overflow-hidden group">
                  <img
                    src={customImages.heroMainMockup || defaultHeroDesktop}
                    alt="El Tizón Dorado Website"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle glass reflection sheen */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
                </div>

                {/* Monitor Stand Base */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-28 h-1.5 bg-slate-800 rounded-t-md shadow-md" />
              </div>


              {/* ======================================================== */}
              {/* 2. FOREGROUND LEFT SMARTPHONE (VILLA GRANDE INSTAGRAM)  */}
              {/* ======================================================== */}
              <div 
                className="absolute bottom-[-4%] left-[0%] sm:left-[2%] w-[38%] sm:w-[35%] aspect-[9/18.5] bg-slate-950 border-[3px] border-amber-200/40 rounded-[2.2rem] sm:rounded-[2.6rem] shadow-[0_30px_80px_rgba(0,0,0,0.98)] overflow-hidden z-30 transition-all duration-500 hover:scale-[1.03] hover:border-amber-400/80 hover:shadow-[0_35px_90px_rgba(245,158,11,0.25)]"
                style={{ transform: 'rotateY(6deg) rotateX(-2deg)' }}
              >
                {/* iPhone Dynamic Island / Notch */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-3 bg-black rounded-full z-40 flex items-center justify-end px-2 border border-slate-800/80">
                  <div className="w-2 h-2 rounded-full bg-slate-900 border border-slate-700" />
                </div>

                {/* Phone Screen UI (Instagram Profile) */}
                <div className="w-full h-full bg-black text-white text-[8px] sm:text-[9px] flex flex-col justify-between overflow-hidden">
                  
                  {/* If custom mobile image uploaded, use it, else native Instagram UI DOM */}
                  {customImages.heroMobileMockup ? (
                    <img
                      src={customImages.heroMobileMockup}
                      alt="Instagram Feed Mobile"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-full h-full pt-6 pb-2 px-2.5 flex flex-col justify-between bg-black text-white">
                      
                      {/* Top Bar Stats & Username */}
                      <div className="space-y-1.5 border-b border-slate-900 pb-2">
                        <div className="flex justify-between items-center text-[7px] text-slate-400 px-1">
                          <span className="font-semibold text-white">8:49</span>
                          <span className="tracking-tighter">5G 📶 100%</span>
                        </div>
                        
                        <div className="flex items-center justify-between text-left">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-[10px] text-white tracking-tight">restaurante_villa_grande</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" />
                          </div>
                          <span className="text-slate-400 text-xs">•••</span>
                        </div>

                        {/* Profile Info Row */}
                        <div className="flex items-center gap-2 pt-0.5">
                          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-[1.5px] shrink-0">
                            <div className="w-full h-full rounded-full bg-slate-950 p-0.5 flex items-center justify-center overflow-hidden">
                              <span className="text-[8px] font-black text-amber-400">VG</span>
                            </div>
                          </div>
                          <div className="flex-1 flex justify-around text-center text-[8px]">
                            <div>
                              <p className="font-extrabold text-white">88</p>
                              <p className="text-[7px] text-slate-400">pubs</p>
                            </div>
                            <div>
                              <p className="font-extrabold text-white">1,325</p>
                              <p className="text-[7px] text-slate-400">seguidores</p>
                            </div>
                            <div>
                              <p className="font-extrabold text-white">0</p>
                              <p className="text-[7px] text-slate-400">seguidos</p>
                            </div>
                          </div>
                        </div>

                        {/* Bio & Buttons */}
                        <div className="text-left leading-tight pt-0.5">
                          <p className="font-bold text-white text-[8px]">Restaurante Villa Grande</p>
                          <p className="text-[7px] text-slate-400 line-clamp-1">Gastronomía típica & eventos campestres</p>
                        </div>

                        <div className="flex gap-1.5 pt-1">
                          <button className="flex-1 py-1 bg-blue-600 hover:bg-blue-500 rounded-md font-bold text-[8px] text-white text-center">
                            Seguir
                          </button>
                          <button className="flex-1 py-1 bg-slate-800 hover:bg-slate-700 rounded-md font-semibold text-[8px] text-slate-200 text-center">
                            Mensaje
                          </button>
                        </div>
                      </div>

                      {/* Instagram 3x3 Grid */}
                      <div className="grid grid-cols-3 gap-0.5 my-1 flex-1 overflow-hidden">
                        <div className="bg-gradient-to-br from-amber-950 to-amber-800 rounded-sm flex items-center justify-center p-1">
                          <span className="text-[6px] font-bold text-amber-200 text-center">🍖 Asados</span>
                        </div>
                        <div className="bg-gradient-to-br from-emerald-950 to-teal-900 rounded-sm flex items-center justify-center p-1">
                          <span className="text-[6px] font-bold text-emerald-200 text-center">🌿 Eventos</span>
                        </div>
                        <div className="bg-gradient-to-br from-rose-950 to-pink-900 rounded-sm flex items-center justify-center p-1">
                          <span className="text-[6px] font-bold text-rose-200 text-center">🍷 Carta</span>
                        </div>
                        <div className="bg-slate-900 rounded-sm" />
                        <div className="bg-slate-800 rounded-sm" />
                        <div className="bg-slate-900 rounded-sm" />
                      </div>

                      {/* Phone Bottom Home Indicator */}
                      <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto" />
                    </div>
                  )}
                </div>
              </div>


              {/* ======================================================== */}
              {/* 3. FLOATING 3D BRAND CARDS (RIGHT SIDE DEPTH STACK)     */}
              {/* ======================================================== */}
              <div className="absolute right-[0%] top-[2%] w-[35%] sm:w-[32%] space-y-2 sm:space-y-3 z-25">
                
                {/* CARD 1: Inmobiliaria Luz del Campo (Dark + Gold Logo) */}
                <div 
                  className="bg-slate-900/95 border border-slate-700/80 rounded-xl sm:rounded-2xl p-2.5 sm:p-3 shadow-[0_15px_35px_rgba(0,0,0,0.8)] backdrop-blur-md transition-all duration-500 hover:scale-105 hover:border-amber-500/60 hover:shadow-[0_20px_40px_rgba(245,158,11,0.2)] cursor-pointer group"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  {customImages.heroCard1 ? (
                    <img src={customImages.heroCard1} alt="Luz del Campo" className="w-full h-10 sm:h-12 object-contain" />
                  ) : (
                    <div className="flex items-center gap-2 sm:gap-2.5">
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-amber-500/10 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0 group-hover:bg-amber-500/20 transition-colors">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      <div className="text-left leading-none overflow-hidden">
                        <p className="text-[9px] sm:text-[11px] font-black text-amber-100 tracking-tight truncate">Luz del campo</p>
                        <span className="text-[7px] sm:text-[8px] text-amber-400/80 font-bold tracking-widest block mt-0.5 uppercase">
                          PROYECTO INMOBILIARIO
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* CARD 2: Plomería NORTE (Crisp White + Orange/Blue Pin Logo) */}
                <div 
                  className="bg-white text-slate-900 rounded-xl sm:rounded-2xl p-2.5 sm:p-3 shadow-[0_20px_40px_rgba(0,0,0,0.85)] transition-all duration-500 hover:scale-105 hover:shadow-[0_25px_50px_rgba(255,255,255,0.2)] cursor-pointer group"
                  style={{ transform: 'translateZ(30px)' }}
                >
                  {customImages.heroCard2 ? (
                    <img src={customImages.heroCard2} alt="Plomería Norte" className="w-full h-10 sm:h-12 object-contain" />
                  ) : (
                    <div className="flex items-center gap-2 sm:gap-2.5">
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black text-xs shrink-0 shadow-md">
                        <span className="text-amber-300 font-extrabold text-sm sm:text-base">▲</span>
                      </div>
                      <div className="text-left leading-none">
                        <p className="text-[10px] sm:text-xs font-black text-blue-900 tracking-tight">Plomería</p>
                        <span className="text-[10px] sm:text-xs font-black text-orange-600 uppercase tracking-wider block mt-0.5">
                          NORTE
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* CARD 3: El Jerez del Caballero (Dark + Horseshoe Red Horse Logo) */}
                <div 
                  className="bg-slate-950/95 border border-slate-800 rounded-xl sm:rounded-2xl p-2.5 sm:p-3 shadow-[0_15px_35px_rgba(0,0,0,0.9)] transition-all duration-500 hover:scale-105 hover:border-red-500/60 hover:shadow-[0_20px_40px_rgba(239,68,68,0.2)] cursor-pointer group"
                  style={{ transform: 'translateZ(15px)' }}
                >
                  {customImages.heroCard3 ? (
                    <img src={customImages.heroCard3} alt="El Jerez del Caballero" className="w-full h-10 sm:h-12 object-contain" />
                  ) : (
                    <div className="flex items-center gap-2 sm:gap-2.5">
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-red-950 border border-red-500/60 flex items-center justify-center text-red-400 text-xs sm:text-sm font-black shrink-0">
                        🐴
                      </div>
                      <div className="text-left leading-none overflow-hidden">
                        <p className="text-[9px] sm:text-[10px] font-bold text-slate-200 truncate">El Jerez del Caballero</p>
                        <p className="text-[7px] sm:text-[8px] font-extrabold text-red-400 uppercase mt-0.5 tracking-wider">
                          GASTRONÓMICA & ECUESTRE
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* CARD 4: Villagrande Banquetes (Crisp White + Circular Flower Logo) */}
                <div 
                  className="bg-white text-slate-900 rounded-xl sm:rounded-2xl p-2.5 sm:p-3 shadow-[0_20px_40px_rgba(0,0,0,0.85)] transition-all duration-500 hover:scale-105 cursor-pointer group"
                  style={{ transform: 'translateZ(25px)' }}
                >
                  {customImages.heroCard4 ? (
                    <img src={customImages.heroCard4} alt="Villagrande Banquetes" className="w-full h-10 sm:h-12 object-contain" />
                  ) : (
                    <div className="flex items-center gap-2 sm:gap-2.5">
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full border-2 border-rose-900 bg-rose-50 flex items-center justify-center text-rose-800 text-xs shrink-0 font-black">
                        🌺
                      </div>
                      <div className="text-left leading-none">
                        <p className="text-[9px] sm:text-[10px] font-black text-rose-950 uppercase tracking-tight">VILLAGRANDE</p>
                        <span className="text-[7px] sm:text-[8px] text-rose-700 font-extrabold tracking-widest block mt-0.5">
                          BANQUETES & EVENTOS
                        </span>
                      </div>
                    </div>
                  )}
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
