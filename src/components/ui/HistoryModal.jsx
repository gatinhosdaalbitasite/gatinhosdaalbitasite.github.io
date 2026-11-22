import { useEffect } from 'react';
import { X } from 'lucide-react';

const PARAGRAPHS = [
  'Nossa história começou com um grupo de voluntárias que se reuniu para cuidar de uma colônia de gatos na Rua Albita, na Região Centro-Sul de Belo Horizonte. A ideia inicial era simples: acolher os gatos, castrá-los e encontrar lares responsáveis.',
  'Ao passar do tempo, a quantidade de gatinhos abandonados precisando de ajuda aumentou, e as voluntárias perceberam que os acolhimentos não iriam chegar ao fim. Foi quando elas viram a necessidade de criar um espaço seguro para acomodá-los até encontrarem um lar seguro que os recebessem com muito amor.',
  'Atualmente abrigamos mais de 180 moradores felinos e já ajudamos a tirar mais de 1000 gatinhos das ruas desde o começo do projeto, resultado de um trabalho feito por muitas mãos e com muito carinho. Contamos com a ajuda de vários voluntários para proporcionar todos os cuidados necessários, da castração e alimentação aos tratamentos veterinários mais complexos, garantindo uma vida digna aos animais acolhidos.',
  'O que começou pequeno se transformou em um projeto muito maior, dedicado ao cuidado e ao bem-estar dos gatinhos em sua espera por um lar definitivo. Cada vida salva é uma missão cumprida com amor e dedicação!',
];

export default function HistoryModal({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-albita-navy/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="history-title"
        className="bg-albita-white rounded-3xl max-w-xl w-full max-h-[min(90vh,760px)] overflow-y-auto shadow-2xl border border-albita-ice"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-albita-white/95 backdrop-blur-sm px-6 pt-6 pb-3 border-b border-albita-ice">
          <h3 id="history-title" className="text-xl font-bold text-albita-navy">
            Nossa história
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-albita-ice/70 hover:bg-albita-ice text-albita-navy flex items-center justify-center shrink-0"
            aria-label="Fechar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4 text-sm text-albita-navy/80 leading-relaxed">
          {PARAGRAPHS.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
