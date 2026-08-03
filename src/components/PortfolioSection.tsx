import React, { useState } from 'react';
import { PORTFOLIO_ITEMS } from '../data/agencyData';
import { PortfolioItem, ServiceCategory } from '../types';

interface PortfolioSectionProps {
  customImages?: Record<string, string>;
  onOpenBooking: (clientName?: string) => void;
}

const PORTFOLIO_DEFAULT_IMAGES: Record<string, string> = {
  p1: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
  p2: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
  p3: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
  p4: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
  p5: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
  p6: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
  p7: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  p8: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
  p9: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
  p10: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80',
  p11: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
  p12: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  customImages = {} as Record<string, string>,
  onOpenBooking,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const categories: { id: ServiceCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'Todos' },
    { id: 'audiovisual', label: 'Audiovisual' },
    { id: 'branding', label: 'Branding' },
    { id: 'web', label: 'Desarrollo Web' },
    { id: 'social', label: 'Redes Sociales' },
  ];

  const filteredProjects =
    activeCategory === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="proyectos" className="py-24 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="text-left space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-400 tracking-widest uppercase">
              <span className="w-6 h-[2px] bg-blue-500" />
              <span>PORTAFOLIO</span>
            </div>

            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              Proyectos destacados
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 12 Projects Grid (Minimalist: Image + Cliente + Categoría) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((item) => {
            const customImg = customImages[`portfolio_${item.id}`];
            const imgSrc = customImg || PORTFOLIO_DEFAULT_IMAGES[item.id];

            return (
              <div
                key={item.id}
                onClick={() => setSelectedProject(item)}
                className="group relative bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 shadow-xl cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative w-full aspect-[4/3] bg-slate-900 overflow-hidden">
                  <img
                    src={imgSrc}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Top Category Badge Overlay */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md text-white text-[10px] font-semibold border border-slate-800">
                      {item.categoryLabel}
                    </span>
                  </div>
                </div>

                {/* Card Footer: Cliente + Categoría */}
                <div className="p-4 bg-slate-950 flex items-center justify-between text-left">
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                      {item.client}
                    </h4>
                    <p className="text-xs text-slate-400 font-medium">{item.title}</p>
                  </div>

                  <div className="w-7 h-7 rounded-full bg-slate-900 group-hover:bg-blue-600 text-slate-400 group-hover:text-white flex items-center justify-center transition-all">
                    ↗
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Project Lightbox / Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl">
            
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center text-sm"
            >
              ✕
            </button>

            <div className="text-left space-y-1">
              <span className="text-xs text-blue-400 font-bold uppercase tracking-wider">
                {selectedProject.categoryLabel}
              </span>
              <h3 className="text-2xl font-black text-white">{selectedProject.client}</h3>
              <p className="text-sm text-slate-400">{selectedProject.title}</p>
            </div>

            {/* High Res Preview Container */}
            <div className="w-full aspect-[16/10] bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 flex items-center justify-center">
              <img
                src={customImages[`portfolio_${selectedProject.id}`] || PORTFOLIO_DEFAULT_IMAGES[selectedProject.id]}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex gap-4 pt-2">
              <button
                onClick={() => {
                  const client = selectedProject.client;
                  setSelectedProject(null);
                  onOpenBooking(`Cotizar proyecto como ${client}`);
                }}
                className="flex-1 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Cotizar un proyecto similar</span>
                <span>↗</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
