import { Cat, MapPin } from 'lucide-react';
import instagramIcon from '../../assets/icons/instagram.svg';
import { SHELTER_CONFIG } from '../../data/shelterData';

export default function Footer() {

  return (
    <footer className="bg-albita-navy text-albita-white py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-albita-white font-bold text-lg">
            <Cat className="w-5 h-5 text-albita-sky" />
            {SHELTER_CONFIG.name}
          </div>
          <p className="text-sm text-albita-ice/80 mt-1 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-albita-coral" />
            {SHELTER_CONFIG.city}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={SHELTER_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-albita-white/10 hover:bg-albita-white/20 text-sm font-medium text-albita-white transition-colors"
          >
            <img src={instagramIcon} alt="" className="w-4 h-4" />
            {SHELTER_CONFIG.instagram}
          </a>
          <a
            href={SHELTER_CONFIG.instagramDmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-albita-coral hover:opacity-90 text-sm font-semibold text-albita-white transition-opacity"
          >
            <img src={instagramIcon} alt="" className="w-4 h-4" />
            Falar no Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
