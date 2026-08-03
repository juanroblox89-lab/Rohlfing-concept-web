import React from 'react';
import { Logo } from './Logo';
import { AGENCY_CONTACT } from '../data/agencyData';
import { MessageCircle, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  customLogoUrl?: string;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ customLogoUrl, onOpenBooking }) => {
  return (
    <footer id="contacto" className="bg-black border-t border-slate-900 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <a href="#" className="inline-block">
              <Logo customLogoUrl={customLogoUrl} size="md" />
            </a>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Agencia creativa especializada en producción audiovisual, diseño gráfico, branding, desarrollo web y gestión de redes sociales para marcas de alto impacto.
            </p>

            {/* Direct Contact Pills */}
            <div className="space-y-2 pt-2">
              <a
                href={`https://wa.me/${AGENCY_CONTACT.whatsappRaw}?text=Hola%20Rohlfing%20Concept,%20deseo%20m%C3%A1s%20informaci%C3%B3n`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400">
                  <MessageCircle className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono text-xs">{AGENCY_CONTACT.whatsapp}</span>
              </a>

              <a
                href={`mailto:${AGENCY_CONTACT.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span className="font-mono text-xs">{AGENCY_CONTACT.email}</span>
              </a>

              <div className="flex items-center gap-2.5 text-slate-400">
                <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs">{AGENCY_CONTACT.location}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Navegación</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#servicios" className="hover:text-blue-400 transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#proyectos" className="hover:text-blue-400 transition-colors">
                  Proyectos
                </a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-blue-400 transition-colors">
                  Nosotros
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenBooking}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-left"
                >
                  Contacto / Agendar llamada
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services Quick List (3 cols) */}
          <div className="lg:col-span-3 space-y-3 text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Servicios</h4>
            <ul className="space-y-2.5 text-slate-400">
              <li>Producción Audiovisual</li>
              <li>Diseño e Identidad Visual</li>
              <li>Desarrollo Web & Experiencias</li>
              <li>Gestión de Redes & Estrategia Digital</li>
            </ul>
          </div>

          {/* Col 4: Redes Sociales (2 cols) */}
          <div className="lg:col-span-2 space-y-3 text-left">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Síguenos</h4>
            <div className="flex flex-col space-y-2.5">
              <a
                href={AGENCY_CONTACT.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-pink-500" />
                <span>Instagram</span>
              </a>

              <a
                href={AGENCY_CONTACT.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Facebook className="w-4 h-4 text-blue-500" />
                <span>Facebook</span>
              </a>

              <a
                href={AGENCY_CONTACT.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <span className="w-4 h-4 text-center font-bold text-white text-[10px] leading-4 bg-slate-800 rounded">
                  TT
                </span>
                <span>TikTok</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© {new Date().getFullYear()} Rohlfing Concept. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <span>Privacidad</span>
            <span>Términos</span>
            <span className="text-blue-500 font-medium">Design & Code Studio</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
