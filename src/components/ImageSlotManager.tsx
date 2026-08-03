import React, { useState } from 'react';

interface ImageSlotManagerProps {
  customImages: Record<string, string>;
  onUpdateImage: (key: string, value: string) => void;
  onResetAll: () => void;
}

export const ImageSlotManager: React.FC<ImageSlotManagerProps> = ({
  customImages,
  onUpdateImage,
  onResetAll,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'logo' | 'hero' | 'clients' | 'portfolio' | 'founder'>('hero');

  const handleFileUpload = (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onUpdateImage(key, event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-slate-900/90 hover:bg-slate-900 text-white text-xs font-semibold rounded-full border border-blue-500/30 backdrop-blur-md shadow-2xl hover:border-blue-500/60 transition-all cursor-pointer group"
        >
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-slate-200 group-hover:text-white">Insertar tus imágenes</span>
        </button>
      ) : (
        <div className="w-96 max-w-[90vw] bg-slate-950/95 border border-slate-800 rounded-2xl shadow-2xl backdrop-blur-xl p-5 text-slate-200 text-xs flex flex-col max-h-[80vh] overflow-hidden">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div>
              <h3 className="font-bold text-white text-sm">Gestor de Imágenes</h3>
              <p className="text-[11px] text-slate-400">Inserta los mockups y fotos oficiales</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 hover:text-white"
            >
              ✕
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-1 py-3 overflow-x-auto no-scrollbar border-b border-slate-800">
            {[
              { id: 'hero', label: 'Hero' },
              { id: 'logo', label: 'Logo' },
              { id: 'clients', label: 'Clientes' },
              { id: 'portfolio', label: 'Portafolio' },
              { id: 'founder', label: 'Nosotros' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white font-semibold'
                    : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto py-3 space-y-4 pr-1">
            {activeTab === 'hero' && (
              <div className="space-y-3">
                <p className="text-[11px] text-slate-400">
                  Inserta o remplaza las imágenes del Hero:
                </p>
                <SlotInput
                  label="Composición Visual Completa Hero (Mockup Reference)"
                  slotKey="heroVisualMockup"
                  currentValue={customImages.heroVisualMockup}
                  onUrlChange={(val) => onUpdateImage('heroVisualMockup', val)}
                  onFileSelect={(e) => handleFileUpload('heroVisualMockup', e)}
                />
                <SlotInput
                  label="Fondo del Hero (Imagen de Fondo)"
                  slotKey="heroBg"
                  currentValue={customImages.heroBg}
                  onUrlChange={(val) => onUpdateImage('heroBg', val)}
                  onFileSelect={(e) => handleFileUpload('heroBg', e)}
                />
                <SlotInput
                  label="Mockup Principal (Monitor Desktop)"
                  slotKey="heroMainMockup"
                  currentValue={customImages.heroMainMockup}
                  onUrlChange={(val) => onUpdateImage('heroMainMockup', val)}
                  onFileSelect={(e) => handleFileUpload('heroMainMockup', e)}
                />
                <SlotInput
                  label="Mockup Móvil (Instagram / Feed)"
                  slotKey="heroMobileMockup"
                  currentValue={customImages.heroMobileMockup}
                  onUrlChange={(val) => onUpdateImage('heroMobileMockup', val)}
                  onFileSelect={(e) => handleFileUpload('heroMobileMockup', e)}
                />
              </div>
            )}

            {activeTab === 'logo' && (
              <div className="space-y-3">
                <p className="text-[11px] text-slate-400">
                  Inserta el archivo de logo oficial si deseas sobreescribir el vector predeterminado:
                </p>
                <SlotInput
                  label="Logo Oficial (PNG / SVG)"
                  slotKey="officialLogo"
                  currentValue={customImages.officialLogo}
                  onUrlChange={(val) => onUpdateImage('officialLogo', val)}
                  onFileSelect={(e) => handleFileUpload('officialLogo', e)}
                />
              </div>
            )}

            {activeTab === 'clients' && (
              <div className="space-y-3">
                <p className="text-[11px] text-slate-400">Imagen o logos para la sección de clientes:</p>
                <SlotInput
                  label="Imagen Horizontal Completa de Clientes (input_file_2.png)"
                  slotKey="clientsBanner"
                  currentValue={customImages.clientsBanner}
                  onUrlChange={(val) => onUpdateImage('clientsBanner', val)}
                  onFileSelect={(e) => handleFileUpload('clientsBanner', e)}
                />
              </div>
            )}

            {activeTab === 'portfolio' && (
              <div className="space-y-3">
                <p className="text-[11px] text-slate-400">Proyectos del portafolio (12 espacios):</p>
                {Array.from({ length: 12 }, (_, i) => `p${i + 1}`).map((id) => (
                  <SlotInput
                    key={id}
                    label={`Proyecto ${id.toUpperCase()}`}
                    slotKey={`portfolio_${id}`}
                    currentValue={customImages[`portfolio_${id}`]}
                    onUrlChange={(val) => onUpdateImage(`portfolio_${id}`, val)}
                    onFileSelect={(e) => handleFileUpload(`portfolio_${id}`, e)}
                  />
                ))}
              </div>
            )}

            {activeTab === 'founder' && (
              <div className="space-y-3">
                <p className="text-[11px] text-slate-400">
                  Fotografía del Fundador / Equipo en la sección Sobre Nosotros:
                </p>
                <SlotInput
                  label="Foto del Fundador"
                  slotKey="founderPhoto"
                  currentValue={customImages.founderPhoto}
                  onUrlChange={(val) => onUpdateImage('founderPhoto', val)}
                  onFileSelect={(e) => handleFileUpload('founderPhoto', e)}
                />
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={onResetAll}
              className="text-[11px] text-slate-500 hover:text-red-400 transition-colors"
            >
              Restablecer vacíos
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-xs font-medium"
            >
              Aplicar cambios
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

interface SlotInputProps {
  label: string;
  slotKey: string;
  currentValue?: string;
  onUrlChange: (val: string) => void;
  onFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SlotInput: React.FC<SlotInputProps> = ({
  label,
  slotKey,
  currentValue,
  onUrlChange,
  onFileSelect,
}) => {
  return (
    <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800/80 space-y-1.5">
      <div className="flex justify-between items-center text-[11px]">
        <span className="font-medium text-slate-300">{label}</span>
        {currentValue && (
          <span className="text-[10px] text-emerald-400 font-mono">✓ Imagen cargada</span>
        )}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="URL de imagen..."
          value={currentValue || ''}
          onChange={(e) => onUrlChange(e.target.value)}
          className="flex-1 bg-slate-950 border border-slate-800 rounded px-2 py-1 text-[11px] text-slate-200 focus:outline-none focus:border-blue-500"
        />
        <label className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] rounded cursor-pointer whitespace-nowrap">
          Subir
          <input
            type="file"
            accept="image/*"
            onChange={onFileSelect}
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
};
