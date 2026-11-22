import { FileText } from 'lucide-react';
import { ADOPTION_STEPS, SHELTER_CONFIG } from '../../data/shelterData';

export default function ProcessSection() {
  return (
    <section id="processo" className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-albita-navy">
          Como funciona a adoção responsável
        </h2>
        <p className="text-albita-navy/70 mt-2">
          Nosso objetivo é garantir que cada gatinho nunca mais passe por abandono ou riscos.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ADOPTION_STEPS.map((item, index) => (
          <div
            key={item.step}
            className={`p-6 rounded-2xl border border-albita-butter ${
              index % 2 === 1 ? 'bg-albita-butter/80' : 'bg-albita-cream'
            }`}
          >
            <span className="w-8 h-8 rounded-full bg-albita-coral text-albita-white font-bold text-sm flex items-center justify-center mb-4">
              {item.step}
            </span>
            <h3 className="font-bold text-lg text-albita-navy mb-2">{item.title}</h3>
            <p className="text-sm text-albita-navy/75 leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <a
          href={SHELTER_CONFIG.adoptionTermUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-albita-navy text-albita-navy hover:bg-albita-ice/70 text-sm font-semibold transition-colors"
        >
          <FileText className="w-4 h-4" />
          Ler o termo de adoção
        </a>
      </div>
    </section>
  );
}
