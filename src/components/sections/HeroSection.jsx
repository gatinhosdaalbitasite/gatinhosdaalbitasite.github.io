import { Heart, Cat, ShieldCheck } from "lucide-react";
import { SHELTER_CONFIG } from "../../data/shelterData";
import CatPhoto from "../ui/CatPhoto";

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="py-14 sm:py-20 bg-gradient-to-b from-albita-ice via-albita-white to-albita-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-albita-blush text-albita-navy text-xs font-semibold">
            <Heart className="w-3.5 h-3.5 fill-albita-coral text-albita-coral" />
            Abrigo independente • {SHELTER_CONFIG.city}
          </div>

          <div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-albita-navy tracking-tight leading-tight">
              Um novo começo cheio de ronrons no{" "}
              <span className="text-albita-coral">{SHELTER_CONFIG.name}</span>
            </h1>

            <p className="mt-2 text-base sm:text-lg text-albita-navy/75 leading-relaxed">
              Resgatamos e cuidamos de gatinhos em situação de vulnerabilidade
              para promover a adoção segura e responsável. Conheça nossos
              moradores disponíveis ou apoie nosso trabalho.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="#adocao"
              className="inline-flex items-center gap-2 bg-albita-coral hover:opacity-90 text-albita-white px-6 py-3 rounded-xl font-semibold shadow-sm transition-opacity"
            >
              <Cat className="w-5 h-5" />
              Conhecer os gatinhos
            </a>
            <a
              href="#ajudar"
              className="inline-flex items-center gap-2 bg-albita-white hover:bg-albita-ice/50 text-albita-navy border border-albita-sky px-6 py-3 rounded-xl font-semibold transition-colors"
            >
              <Heart className="w-5 h-5 text-albita-coral" />
              Apoiar com Pix
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-lg border-4 border-albita-white aspect-[4/3] bg-albita-butter">
            <CatPhoto
              src={SHELTER_CONFIG.heroImage}
              alt="Gatinho acolhido no abrigo"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 bg-albita-white rounded-2xl p-4 shadow-md border border-albita-ice flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-albita-ice text-albita-navy flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-albita-blue" />
            </div>
            <div>
              <p className="text-sm font-bold text-albita-navy">
                100% Adoção Responsável
              </p>
              <p className="text-xs text-albita-navy/65">
                Apenas para lares seguros e telados
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
