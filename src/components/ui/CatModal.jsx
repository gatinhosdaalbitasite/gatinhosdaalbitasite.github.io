import { useEffect } from 'react';
import { X, CheckCircle2, FileText, AlertCircle } from 'lucide-react';
import CatPhoto from './CatPhoto';
import instagramIcon from '../../assets/icons/instagram.svg';
import { SHELTER_CONFIG } from '../../data/shelterData';

export default function CatModal({ cat, onClose }) {
  useEffect(() => {
    if (!cat) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cat, onClose]);

  if (!cat) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-albita-navy/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-albita-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-albita-ice"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] bg-albita-cream">
          <CatPhoto src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
          {(cat.fiv || cat.felv) && (
            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
              {cat.fiv && (
                <span className="bg-albita-navy text-albita-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-md shadow-sm">
                  FIV+
                </span>
              )}
              {cat.felv && (
                <span className="bg-albita-coral text-albita-white text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-md shadow-sm">
                  FeLV+
                </span>
              )}
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-albita-white/95 hover:bg-albita-white text-albita-navy flex items-center justify-center shadow-md"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-albita-navy">{cat.name}</h3>
              <p className="text-sm text-albita-navy/65">
                {cat.gender} • {cat.age} • {cat.temperament}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-albita-rose/70 text-albita-navy text-xs font-bold">
              {cat.category}
            </span>
          </div>

          <p className="text-sm text-albita-navy/80 leading-relaxed">{cat.description}</p>

          {(cat.fiv || cat.felv) && (
            <div className="flex flex-wrap gap-2">
              {cat.fiv && (
                <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide bg-albita-navy text-albita-white px-3 py-2 rounded-xl shadow-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  FIV+
                </div>
              )}
              {cat.felv && (
                <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide bg-albita-coral text-albita-white px-3 py-2 rounded-xl shadow-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  FeLV+
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-albita-navy bg-albita-ice/60 p-2.5 rounded-xl">
              <CheckCircle2
                className={`w-4 h-4 shrink-0 ${
                  cat.neutered ? 'text-albita-blue' : 'text-albita-navy/25'
                }`}
              />
              {cat.neutered ? 'Castrado(a)' : 'Castração agendada'}
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-albita-navy bg-albita-butter/70 p-2.5 rounded-xl">
              <CheckCircle2
                className={`w-4 h-4 shrink-0 ${
                  cat.vaccinated ? 'text-albita-coral' : 'text-albita-navy/25'
                }`}
              />
              Vacinado(a)
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-albita-navy bg-albita-blush/70 p-2.5 rounded-xl">
              <CheckCircle2
                className={`w-4 h-4 shrink-0 ${
                  cat.dewormed ? 'text-albita-aqua' : 'text-albita-navy/25'
                }`}
              />
              Vermifugado(a)
            </div>
          </div>

          <a
            href={SHELTER_CONFIG.instagramDmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-xl bg-albita-coral hover:opacity-90 text-albita-white font-semibold flex items-center justify-center gap-2 transition-opacity shadow-sm"
          >
            <img src={instagramIcon} alt="" className="w-5 h-5" />
            Quero adotar o(a) {cat.name}
          </a>

          <a
            href={SHELTER_CONFIG.adoptionTermUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 text-sm font-semibold text-albita-navy/70 hover:text-albita-coral transition-colors"
          >
            <FileText className="w-4 h-4" />
            Ler o termo de adoção
          </a>
        </div>
      </div>
    </div>
  );
}
