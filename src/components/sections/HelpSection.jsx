import { useState } from "react";
import {
  Sparkles,
  Check,
  Copy,
  Gift,
  Home,
  ShoppingBag,
  HeartHandshake,
  ClipboardList,
  Heart,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import instagramIcon from "../../assets/icons/instagram.svg";
import { SHELTER_CONFIG } from "../../data/shelterData";
import SponsorshipModal from "../ui/SponsorshipModal";

const APOIA_SE_STEPS = [
  "Você faz o cadastro no site.",
  "Escolhe quanto e como colaborar.",
  "Como recompensa, ajuda os gatinhos a terem uma boa vida.",
];

export default function HelpSection() {
  const [copiedPix, setCopiedPix] = useState(false);
  const [sponsorshipOpen, setSponsorshipOpen] = useState(false);

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(SHELTER_CONFIG.pixKey);
      setCopiedPix(true);
      setTimeout(() => setCopiedPix(false), 3000);
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = SHELTER_CONFIG.pixKey;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopiedPix(true);
      setTimeout(() => setCopiedPix(false), 3000);
    }
  };

  return (
    <section
      id="ajudar"
      className="py-16 bg-albita-ice/45 border-y border-albita-ice"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-albita-navy">
            Como apoiar o {SHELTER_CONFIG.name}
          </h2>
          <p className="text-albita-navy/75 mt-2">
            Somos uma associação sem fins lucrativos e mantemos todos os nossos
            gatinhos com ajuda de doações.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-albita-white rounded-2xl p-6 sm:p-8 border border-albita-pink/60 shadow-sm flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-albita-navy bg-albita-rose/60 px-3 py-1 rounded-full text-xs font-bold mb-4">
                <Sparkles className="w-3.5 h-3.5 text-albita-coral" />
                Contribuição via Pix
              </div>
              <h3 className="text-xl font-bold text-albita-navy">
                Qualquer valor ajuda a encher um potinho
              </h3>
              <p className="text-sm text-albita-navy/70 mt-1">
                Copie a chave Pix abaixo e faça sua transferência pelo
                aplicativo do seu banco.
              </p>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-albita-ice/50 border border-albita-sky/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="text-xs uppercase tracking-wider text-albita-navy/60 font-semibold block">
                  Chave Pix (E-mail) • {SHELTER_CONFIG.pixHolder}
                </span>
                <p className="font-mono text-sm sm:text-base font-bold text-albita-navy truncate mt-0.5">
                  {SHELTER_CONFIG.pixKey}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyPix}
                className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm shrink-0 transition-colors ${
                  copiedPix
                    ? "bg-albita-aqua text-albita-navy"
                    : "bg-albita-coral hover:opacity-90 text-albita-white"
                }`}
              >
                {copiedPix ? (
                  <>
                    <Check className="w-4 h-4" />
                    Chave Copiada!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copiar Chave Pix
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-albita-white rounded-2xl p-6 border border-albita-ice shadow-sm space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-albita-ice text-albita-navy flex items-center justify-center shrink-0 mt-0.5">
                <Gift className="w-5 h-5 text-albita-blue" />
              </div>
              <div>
                <h4 className="font-bold text-albita-navy text-sm">
                  Doação de Suprimentos
                </h4>
                <p className="text-xs text-albita-navy/70 mt-1 leading-relaxed">
                  Aceitamos ração seca ou úmida, areia higiênica, vermífugos e
                  caixas de transporte.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-4 border-t border-albita-ice">
              <div className="w-9 h-9 rounded-xl bg-albita-blush text-albita-coral flex items-center justify-center shrink-0 mt-0.5">
                <Home className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-albita-navy text-sm">
                  Lar Temporário
                </h4>
                <p className="text-xs text-albita-navy/70 mt-1 leading-relaxed">
                  Acolha um gatinho recém-resgatado por algumas semanas até ele
                  ser vacinado e adotado.
                </p>
              </div>
            </div>

            <a
              href={SHELTER_CONFIG.instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 py-2.5 rounded-xl bg-albita-navy hover:bg-albita-navy/90 text-sm font-semibold text-albita-white transition-colors"
            >
              <img src={instagramIcon} alt="" className="w-4 h-4" />
              Combinar entrega no Instagram
            </a>
          </div>
        </div>

        <div className="mt-6 bg-albita-white rounded-2xl p-6 sm:p-8 border border-albita-pink/60 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-albita-blush text-albita-coral flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-albita-navy">Apoia.se</h3>
              <p className="text-albita-navy mt-2 font-semibold">
                Um pouquinho seu, muito para eles
              </p>
              <p className="text-sm text-albita-navy/70 mt-2 leading-relaxed">
                Contribua mensalmente e ajude a transformar pequenas vidas.
              </p>
            </div>
          </div>

          <ol className="mt-6 flex flex-col md:flex-row md:items-stretch gap-3">
            {APOIA_SE_STEPS.map((step, index) => (
              <li key={step} className="flex flex-col md:flex-row md:items-center gap-3 md:flex-1">
                <div className="flex-1 h-full rounded-xl bg-albita-ice/50 border border-albita-ice p-4">
                  <span className="w-7 h-7 rounded-full bg-albita-coral text-albita-white text-sm font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <p className="mt-2 text-sm font-semibold text-albita-navy leading-relaxed">
                    {step}
                  </p>
                </div>
                {index < APOIA_SE_STEPS.length - 1 && (
                  <span className="flex items-center justify-center text-albita-coral shrink-0" aria-hidden="true">
                    <ChevronDown className="w-5 h-5 md:hidden" />
                    <ChevronRight className="w-5 h-5 hidden md:block" />
                  </span>
                )}
              </li>
            ))}
          </ol>

          <p className="mt-4 text-sm text-albita-navy/65">
            Pode ser cancelado a qualquer momento
          </p>
        </div>

        <div className="mt-6 bg-albita-white rounded-2xl p-6 sm:p-8 border border-albita-pink/60 shadow-sm flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-albita-blush text-albita-coral flex items-center justify-center shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-albita-navy">
                Apadrinhamento
              </h3>
              <p className="text-sm text-albita-navy/70 mt-1 leading-relaxed">
                Cuide de um gatinho sem levá-lo para casa. A partir de R$ 20 por
                mês, você ajuda na alimentação, nos remédios e no atendimento
                veterinário.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <button
              type="button"
              onClick={() => setSponsorshipOpen(true)}
              className="inline-flex flex-1 items-center justify-center px-5 py-2.5 rounded-xl border border-albita-coral text-albita-coral hover:bg-albita-blush/60 text-sm font-semibold transition-colors"
            >
              O que é apadrinhamento?
            </button>
            <a
              href={SHELTER_CONFIG.sponsorshipFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-albita-coral hover:opacity-90 text-sm font-semibold text-albita-white transition-opacity"
            >
              <ClipboardList className="w-4 h-4" />
              Quero apadrinhar
            </a>
          </div>
        </div>

        <div className="mt-6 bg-albita-white rounded-2xl p-6 sm:p-8 border border-albita-ice shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-albita-blush text-albita-coral flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-albita-navy">Lojinha</h3>
              <p className="text-sm text-albita-navy/70 mt-1 leading-relaxed max-w-xl">
                Para quem quiser apoiar de outro jeito, temos uma lojinha.
                Confira os produtos no Instagram e ajude os gatinhos comprando.
              </p>
            </div>
          </div>

          <a
            href={SHELTER_CONFIG.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-albita-navy hover:bg-albita-navy/90 text-sm font-semibold text-albita-white transition-colors shrink-0"
          >
            <img src={instagramIcon} alt="" className="w-4 h-4" />
            Ver a loja no Instagram
          </a>
        </div>
      </div>

      {sponsorshipOpen && (
        <SponsorshipModal onClose={() => setSponsorshipOpen(false)} />
      )}
    </section>
  );
}
