import { useEffect } from 'react';
import { X, ClipboardList } from 'lucide-react';
import { SHELTER_CONFIG } from '../../data/shelterData';

const PARAGRAPHS = [
  'Apadrinhar é uma forma de mudar a vida de um gatinho sem precisar levá-lo para casa. Com uma contribuição a partir de R$20 por mês, você ajuda nos cuidados diários do seu afilhado, garantindo alimentação, remédios, atendimento veterinário e muito amor. Como madrinha ou padrinho, você poderá visitar o gatinho no abrigo, mediante agendamento, além de receber fotos e notícias mensais sobre ele e ficar por dentro de tudo o que acontece no Gatinhos da Albita.',
  'A maioria dos gatinhos disponíveis para apadrinhamento são considerados especiais: idosos, deficientes, gatinhos FeLV+ ou mais tímidos e ariscos, que dificilmente são escolhidos em processos de adoção e acabam sendo deixados de lado. Ao se tornar padrinho ou madrinha, você oferece a esses gatinhos uma nova chance de viver com dignidade, mesmo que eles ainda não encontrem um lar definitivo.',
  'Todo o valor arrecadado com o apadrinhamento é destinado exclusivamente ao cuidado com os gatinhos, cobrindo vacinas, medicamentos, castrações, consultas veterinárias, ração, areia e tudo o que eles precisam para viverem com conforto e segurança dentro do abrigo. E, se por acaso o seu afilhado for adotado (o que, apesar de difícil, pode acontecer), você será avisado e poderá escolher outro gatinho para continuar ajudando.',
  'Quer conhecer nossos gatinhos?',
  'É importante lembrar que um mesmo gatinho pode ter mais de um padrinho ou madrinha, e que a escolha do afilhado é simbólica: todos os gatos são beneficiados pelo valor arrecadado, garantindo que nenhum deles fique sem os cuidados necessários.',
  'Com o seu apoio, podemos transformar a realidade desses gatinhos que dependem de nós para viver. Que tal fazer parte dessa história de amor e esperança? Seja um padrinho ou madrinha e ajude a mudar vidas!',
];

export default function SponsorshipModal({ onClose }) {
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
        aria-labelledby="sponsorship-title"
        className="bg-albita-white rounded-3xl max-w-xl w-full max-h-[min(90vh,760px)] overflow-y-auto shadow-2xl border border-albita-ice"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-albita-white/95 backdrop-blur-sm px-6 pt-6 pb-3 border-b border-albita-ice">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-albita-coral">
              A partir de R$ 20 por mês
            </p>
            <h3 id="sponsorship-title" className="text-xl font-bold text-albita-navy mt-1">
              O que é apadrinhamento?
            </h3>
          </div>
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

        <div className="sticky bottom-0 bg-albita-white/95 backdrop-blur-sm px-6 pb-6 pt-3 border-t border-albita-ice">
          <a
            href={SHELTER_CONFIG.sponsorshipFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 rounded-xl bg-albita-coral hover:opacity-90 text-albita-white font-semibold flex items-center justify-center gap-2 transition-opacity"
          >
            <ClipboardList className="w-5 h-5" />
            Quero me candidatar
          </a>
        </div>
      </div>
    </div>
  );
}
