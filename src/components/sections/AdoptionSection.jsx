import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATS_DATA } from '../../data/shelterData';
import { fetchCatsFromSheet, hasCatsSheet } from '../../utils/catsSheet';
import CatCard from '../ui/CatCard';
import CatModal from '../ui/CatModal';

const FILTERS = ['Todos', 'Filhotes', 'Adultos'];
const PAGE_SIZE = 9;

function pageItems(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);

  const pages = new Set([1, total, current - 1, current, current + 1]);
  if (current <= 3) {
    pages.add(2);
    pages.add(3);
    pages.add(4);
  }
  if (current >= total - 2) {
    pages.add(total - 1);
    pages.add(total - 2);
    pages.add(total - 3);
  }

  const sorted = [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);
  const items = [];
  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) items.push(`gap-${page}`);
    items.push(page);
  });
  return items;
}

function CatCardSkeleton() {
  return (
    <div className="bg-albita-white rounded-2xl border border-albita-ice overflow-hidden shadow-sm" aria-hidden="true">
      <div className="aspect-[4/3] bg-albita-ice animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="h-5 w-1/2 rounded bg-albita-ice animate-pulse" />
        <div className="h-3 w-2/3 rounded bg-albita-ice/80 animate-pulse" />
        <div className="h-3 w-full rounded bg-albita-ice/80 animate-pulse" />
      </div>
    </div>
  );
}

export default function AdoptionSection() {
  const [selectedFilter, setSelectedFilter] = useState('Todos');
  const [page, setPage] = useState(1);
  const [selectedCat, setSelectedCat] = useState(null);
  const [cats, setCats] = useState(() => (hasCatsSheet ? [] : CATS_DATA));
  const [status, setStatus] = useState(() => (hasCatsSheet ? 'loading' : 'ready'));

  useEffect(() => {
    if (!hasCatsSheet) return undefined;

    let cancelled = false;
    fetchCatsFromSheet()
      .then((rows) => {
        if (cancelled) return;
        setCats(rows);
        setStatus('ready');
      })
      .catch((error) => {
        if (cancelled) return;
        console.error(error);
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredCats =
    selectedFilter === 'Todos' ? cats : cats.filter((cat) => cat.category === selectedFilter);
  const pageCount = Math.max(1, Math.ceil(filteredCats.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const visibleCats = filteredCats.slice(pageStart, pageStart + PAGE_SIZE);

  function scrollToCats() {
    document.getElementById('adocao')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function selectFilter(filter) {
    setSelectedFilter(filter);
    setPage(1);
    if (page !== 1) scrollToCats();
  }

  function goToPage(nextPage) {
    const target = Math.min(Math.max(nextPage, 1), pageCount);
    if (target === currentPage) return;
    setPage(target);
    scrollToCats();
  }

  return (
    <section id="adocao" className="py-16 max-w-6xl mx-auto px-4 sm:px-6" aria-busy={status === 'loading'}>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-albita-navy">
            Gatinhos esperando um lar
          </h2>
          <p className="text-albita-navy/70 mt-2">
          São gatinhos de todas as idades, cores e personalidades, e o que têm em comum é o anseio por um lar cheio de amor!
          </p>
        </div>

        <div className="inline-flex bg-albita-ice p-1 rounded-xl self-start">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => selectFilter(filter)}
              className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                selectedFilter === filter
                  ? 'bg-albita-navy text-albita-white shadow-sm'
                  : 'text-albita-navy/75 hover:text-albita-navy'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {status === 'loading' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <CatCardSkeleton />
          <CatCardSkeleton />
          <CatCardSkeleton />
        </div>
      )}

      {status === 'error' && (
        <p className="rounded-2xl border border-albita-ice bg-albita-white px-5 py-8 text-center text-albita-navy/75">
          Não conseguimos carregar a lista de gatinhos agora. Atualize a página em instantes.
        </p>
      )}

      {status === 'ready' && filteredCats.length === 0 && (
        <p className="rounded-2xl border border-albita-ice bg-albita-white px-5 py-8 text-center text-albita-navy/75">
          {cats.length === 0
            ? 'Nenhum gatinho disponível para adoção no momento.'
            : 'Nenhum gatinho nesta categoria agora.'}
        </p>
      )}

      {status === 'ready' && filteredCats.length > 0 && (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCats.map((cat) => (
              <CatCard key={cat.id} cat={cat} onSelect={setSelectedCat} />
            ))}
          </div>

          {pageCount > 1 && (
            <nav aria-label="Páginas dos gatinhos" className="mt-10 flex flex-col items-center gap-4">
              <p className="text-sm text-albita-navy/65">
                {pageStart + 1}–{Math.min(pageStart + PAGE_SIZE, filteredCats.length)} de {filteredCats.length} gatinhos
              </p>
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  aria-label="Página anterior"
                  className="w-9 h-9 rounded-lg border border-albita-ice text-albita-navy flex items-center justify-center hover:bg-albita-ice/60 disabled:opacity-40 disabled:hover:bg-transparent"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {pageItems(currentPage, pageCount).map((item) =>
                  typeof item === 'number' ? (
                    <button
                      key={item}
                      type="button"
                      onClick={() => goToPage(item)}
                      aria-label={`Página ${item}`}
                      aria-current={item === currentPage ? 'page' : undefined}
                      className={`min-w-9 h-9 px-2 rounded-lg text-sm font-semibold transition-colors ${
                        item === currentPage
                          ? 'bg-albita-navy text-albita-white'
                          : 'text-albita-navy hover:bg-albita-ice'
                      }`}
                    >
                      {item}
                    </button>
                  ) : (
                    <span key={item} className="px-1 text-albita-navy/45" aria-hidden="true">
                      …
                    </span>
                  ),
                )}
                <button
                  type="button"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === pageCount}
                  aria-label="Próxima página"
                  className="w-9 h-9 rounded-lg border border-albita-ice text-albita-navy flex items-center justify-center hover:bg-albita-ice/60 disabled:opacity-40 disabled:hover:bg-transparent"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </nav>
          )}
        </>
      )}

      <CatModal cat={selectedCat} onClose={() => setSelectedCat(null)} />
    </section>
  );
}
