import { useState } from "react";
import HistoryModal from "../ui/HistoryModal";

export default function AboutSection() {
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <section id="nossa-historia" className="py-16 bg-albita-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-albita-navy">
            Nossa história
          </h2>
          <p className="text-albita-navy/75 mt-2 leading-relaxed">
            O que começou pequeno se transformou em um projeto muito maior,
            dedicado ao cuidado e ao bem-estar dos gatinhos em sua espera por um
            lar definitivo.
          </p>
          <button
            type="button"
            onClick={() => setHistoryOpen(true)}
            className="mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-xl border border-albita-navy text-albita-navy hover:bg-albita-ice/70 text-sm font-semibold transition-colors"
          >
            Ler a história completa
          </button>
        </div>
      </div>

      {historyOpen && <HistoryModal onClose={() => setHistoryOpen(false)} />}
    </section>
  );
}
