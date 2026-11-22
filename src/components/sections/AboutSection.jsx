import { MapPin } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="quem-somos" className="py-16 bg-albita-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-albita-navy">
            Quem somos
          </h2>
          <div className="mt-2 space-y-4 text-albita-navy/75 leading-relaxed">
            <p>
              Resgatamos e cuidamos de gatinhos em situação de vulnerabilidade
              para promover a adoção segura e responsável. Conheça nossos
              moradores disponíveis ou apoie nosso trabalho.
            </p>
            <div className="flex gap-2">
              <MapPin /> Belo Horizonte - MG
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
