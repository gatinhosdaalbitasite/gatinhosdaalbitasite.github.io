import CatPhoto from './CatPhoto';
import instagramIcon from '../../assets/icons/instagram.svg';
import { SHELTER_CONFIG } from '../../data/shelterData';

export default function CatCard({ cat, onSelect }) {

  return (
    <article className="bg-albita-white rounded-2xl border border-albita-ice overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-albita-cream">
        <CatPhoto
          src={cat.image}
          alt={cat.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 left-3 bg-albita-white/95 backdrop-blur-sm text-albita-navy text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
          {cat.gender} • {cat.age}
        </span>
        {(cat.fiv || cat.felv) && (
          <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5">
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
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="text-xl font-bold text-albita-navy">{cat.name}</h3>
          <span className="text-xs font-semibold text-albita-navy bg-albita-rose/70 px-2.5 py-0.5 rounded-full">
            {cat.category}
          </span>
        </div>

        <p className="text-xs font-medium text-albita-navy/60 mb-3">{cat.temperament}</p>
        <p className="text-sm text-albita-navy/75 line-clamp-2 mb-4 flex-1">{cat.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {cat.fiv && (
            <span className="text-[11px] font-bold tracking-wide bg-albita-navy text-albita-white px-2.5 py-0.5 rounded-md">
              FIV+
            </span>
          )}
          {cat.felv && (
            <span className="text-[11px] font-bold tracking-wide bg-albita-coral text-albita-white px-2.5 py-0.5 rounded-md">
              FeLV+
            </span>
          )}
          {cat.neutered && (
            <span className="text-[11px] font-semibold bg-albita-ice text-albita-navy px-2.5 py-0.5 rounded-md">
              Castrado(a)
            </span>
          )}
          {cat.vaccinated && (
            <span className="text-[11px] font-semibold bg-albita-butter text-albita-navy px-2.5 py-0.5 rounded-md">
              Vacinado(a)
            </span>
          )}
          {cat.dewormed && (
            <span className="text-[11px] font-semibold bg-albita-blush text-albita-navy px-2.5 py-0.5 rounded-md">
              Vermifugado(a)
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-albita-ice">
          <button
            type="button"
            onClick={() => onSelect(cat)}
            className="py-2 px-3 rounded-xl border border-albita-sky hover:bg-albita-ice/50 text-sm font-semibold text-albita-navy transition-colors"
          >
            Ver detalhes
          </button>
          <a
            href={SHELTER_CONFIG.instagramDmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 px-3 rounded-xl bg-albita-coral hover:opacity-90 text-albita-white text-sm font-semibold flex items-center justify-center gap-1.5 transition-opacity"
          >
            <img src={instagramIcon} alt="" className="w-4 h-4" />
            Adotar
          </a>
        </div>
      </div>
    </article>
  );
}
