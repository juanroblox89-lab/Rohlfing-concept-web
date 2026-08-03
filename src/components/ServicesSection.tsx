import React, { useState } from 'react';
import { SERVICES } from '../data/agencyData';
import { ServiceCard } from '../types';
import { Video, Compass, Code, Megaphone, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface ServicesSectionProps {
  onOpenBooking: (serviceTitle?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenBooking }) => {
  const [selectedService, setSelectedService] = useState<ServiceCard | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Video':
        return <Video className="w-6 h-6 text-blue-500" />;
      case 'Compass':
        return <Compass className="w-6 h-6 text-blue-500" />;
      case 'Code':
        return <Code className="w-6 h-6 text-blue-500" />;
      case 'Megaphone':
        return <Megaphone className="w-6 h-6 text-blue-500" />;
      default:
        return <Code className="w-6 h-6 text-blue-500" />;
    }
  };

  return (
    <section id="servicios" className="py-20 md:py-28 bg-white text-slate-900 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left space-y-3 max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 tracking-widest uppercase">
            <span className="w-6 h-[2px] bg-blue-600" />
            <span>NUESTROS SERVICIOS</span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
          >
            Soluciones creativas <br />
            <span className="text-slate-800">para cada necesidad</span>
          </h2>

          <p className="text-base text-slate-600 font-normal max-w-2xl">
            Servicios integrales para destacar tu marca, potenciar tus ventas y escalar tu negocio.
          </p>
        </div>

        {/* 4 Dark Service Cards Grid on Light Canvas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group relative bg-[#070B19] border border-slate-800 rounded-2xl p-7 flex flex-col justify-between hover:border-blue-500/70 hover:scale-[1.02] transition-all duration-300 shadow-2xl cursor-pointer overflow-hidden min-h-[280px]"
            >
              {/* Top Icon */}
              <div className="mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-950/60 border border-blue-800/40 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-400 transition-all duration-300">
                  <div className="group-hover:text-white transition-colors">
                    {getIcon(service.iconName)}
                  </div>
                </div>
              </div>

              {/* Title & Short Description */}
              <div className="space-y-3 text-left">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors leading-snug">
                  {service.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 font-normal">
                  {service.description}
                </p>
              </div>

              {/* Card Footer Link */}
              <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-300 group-hover:text-white">
                <span>Ver servicio</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>

              {/* Subtle blue accent flare inside dark card */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-blue-600/10 rounded-full blur-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl">
            
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center text-sm"
            >
              ✕
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center">
                {getIcon(selectedService.iconName)}
              </div>
              <div className="text-left">
                <span className="text-xs text-blue-400 font-semibold tracking-wider uppercase">SERVICIO PROFESIONAL</span>
                <h3 className="text-xl font-bold text-white">{selectedService.title}</h3>
              </div>
            </div>

            <p className="text-sm text-slate-300 text-left leading-relaxed">
              {selectedService.description}
            </p>

            {/* Scope / Features */}
            <div className="space-y-3 text-left">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Incluye:</h4>
              <ul className="space-y-2">
                {selectedService.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables */}
            <div className="space-y-2 text-left bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80">
              <h4 className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">Entregables Clave:</h4>
              <div className="flex flex-wrap gap-2">
                {selectedService.deliverables.map((del, i) => (
                  <span key={i} className="px-2.5 py-1 bg-slate-950 border border-slate-800 text-[11px] text-slate-300 rounded-md">
                    {del}
                  </span>
                ))}
              </div>
            </div>

            {/* Action */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onOpenBooking(title);
                }}
                className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Cotizar este servicio</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
