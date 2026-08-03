import React, { useState, useEffect } from 'react';
import { AGENCY_CONTACT } from '../data/agencyData';
import { SERVICES } from '../data/agencyData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preselectedService,
}) => {
  const [service, setService] = useState(preselectedService || SERVICES[0].title);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Build formatted WhatsApp message
    const message = `*NUEVA SOLICITUD - ROHLFING CONCEPT*%0A%0A*Cliente:* ${name}%0A*Teléfono:* ${phone}%0A*Correo:* ${email}%0A*Servicio de Interés:* ${service}%0A*Detalles del Proyecto:* ${details}`;
    
    // Redirect after short delay
    setTimeout(() => {
      window.open(`https://wa.me/${AGENCY_CONTACT.whatsappRaw}?text=${message}`, '_blank');
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="bg-slate-950 border border-slate-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl text-left">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center text-sm"
        >
          ✕
        </button>

        {!submitted ? (
          <>
            <div>
              <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">
                ROHLFING CONCEPT
              </span>
              <h3 className="text-2xl font-black text-white mt-1">Agendar Llamada de Descubrimiento</h3>
              <p className="text-xs text-slate-400 mt-1">
                Cuéntanos sobre tu marca o proyecto. Nos pondremos en contacto en menos de 24 horas.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Service Selection */}
              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">
                  Servicio de Interés
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-3 text-white focus:outline-none focus:border-blue-500"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Proyecto Integral / Asesoría Completa">Proyecto Integral / Asesoría Completa</option>
                </select>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1.5">Nombre Completo *</label>
                  <input
                    type="text"
                    required
                    placeholder="Tu nombre o empresa"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1.5">Teléfono / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+57 300 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">Correo Electrónico</label>
                <input
                  type="email"
                  placeholder="ejemplo@empresa.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-3 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Project Details */}
              <div>
                <label className="block text-slate-300 font-semibold mb-1.5">
                  Detalles del Proyecto u Objetivos
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe brevemente tus requerimientos, plazos o expectativas..."
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-3 text-white focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-600/30 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Confirmar y Enviar por WhatsApp</span>
                  <span>→</span>
                </button>
              </div>

            </form>
          </>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center text-2xl font-bold">
              ✓
            </div>
            <h3 className="text-2xl font-black text-white">¡Solicitud Enviada!</h3>
            <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
              Te hemos redirigido a nuestro chat de WhatsApp directo con un asesor. Te atenderemos de inmediato.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl border border-slate-800"
            >
              Cerrar
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
