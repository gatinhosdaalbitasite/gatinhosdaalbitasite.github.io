import { CATS_SHEET_ID } from '../data/shelterData';

const HEADER_MAP = {
  nome: 'name',
  idade: 'ageText',
  anos: 'years',
  ano: 'years',
  meses: 'months',
  mes: 'months',
  categoria: 'category',
  sexo: 'gender',
  genero: 'gender',
  temperamento: 'temperament',
  descricao: 'description',
  vacinado: 'vaccinated',
  castrado: 'neutered',
  vermifugado: 'dewormed',
  fiv: 'fiv',
  'fiv+': 'fiv',
  'fiv +': 'fiv',
  felv: 'felv',
  'felv+': 'felv',
  'felv +': 'felv',
  leucemia: 'felv',
  foto: 'image',
  imagem: 'image',
  'no site': 'visible',
  nosite: 'visible',
  visivel: 'visible',
  publicado: 'visible',
};

const YES = new Set(['sim', 's', 'yes', 'true', '1', 'x', 'verdadeiro']);
const HIDDEN = new Set(['nao', 'n', 'false', '0', 'oculto', 'adotado', 'esconder']);

export function extractSheetId(value) {
  const input = String(value ?? '').trim();
  const match = input.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return match?.[1] || input;
}

export function fold(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
}

export function driveImageUrl(url) {
  const value = String(url ?? '').trim();
  if (!value || !/drive\.google\.com|docs\.google\.com\/file/.test(value)) return value;

  const idMatch = value.match(/\/d\/([a-zA-Z0-9_-]+)/) || value.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (!idMatch) return value;

  return `https://drive.google.com/thumbnail?id=${idMatch[1]}&sz=w1200`;
}

function parseYes(value) {
  if (value === true) return true;
  return YES.has(fold(value));
}

function parsePositive(value) {
  if (parseYes(value)) return true;
  const folded = fold(value).replace(/\s+/g, '');
  if (!folded) return false;
  if (folded.includes('negativ') || folded.endsWith('-')) return false;
  return (
    folded === '+' ||
    folded === 'positivo' ||
    folded === 'pos' ||
    folded === 'reagente' ||
    folded.endsWith('+') ||
    folded.includes('positivo')
  );
}

function detectVirus(text) {
  const folded = fold(text);
  if (!folded || folded.includes('negativ')) return { fiv: false, felv: false };
  const compact = folded.replace(/\s+/g, '');
  return {
    fiv: compact.includes('fiv+') || (compact.includes('fiv') && compact.includes('positiv')),
    felv:
      compact.includes('felv+') ||
      (compact.includes('felv') && compact.includes('positiv')),
  };
}

function isVirusOnlyDescription(text) {
  const compact = fold(text).replace(/\s+/g, '');
  return /^(fiv|felv|fiv\/felv|felv\/fiv)\+$/.test(compact);
}

function hasValue(value) {
  return String(value ?? '').trim() !== '';
}

function isListed(value) {
  if (String(value ?? '').trim() === '') return true;
  return !HIDDEN.has(fold(value));
}

function parseCount(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  const text = String(value ?? '').trim().replace(/\s/g, '').replace(',', '.');
  if (!text) return null;
  const parsed = Number(text);
  return Number.isFinite(parsed) ? parsed : null;
}

export function formatAge(yearsValue, monthsValue) {
  const yearsPart = parseCount(yearsValue);
  const monthsPart = parseCount(monthsValue);
  if (yearsPart == null && monthsPart == null) return '';

  const totalMonths = Math.max(0, Math.round((yearsPart ?? 0) * 12 + (monthsPart ?? 0)));
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts = [];

  if (years === 1) parts.push('1 ano');
  else if (years > 1) parts.push(`${years} anos`);

  if (months === 1) parts.push('1 mês');
  else if (months > 1) parts.push(`${months} meses`);

  return parts.join(' e ') || '0 meses';
}

export function formatGender(value) {
  const folded = fold(value);
  if (folded === 'm' || folded.startsWith('macho')) return 'Macho';
  if (folded === 'f' || folded.startsWith('femea')) return 'Fêmea';
  return String(value ?? '').trim();
}

function normalizeCategory(value) {
  const folded = fold(value);
  if (folded.startsWith('filh')) return 'Filhotes';
  if (folded.startsWith('adult')) return 'Adultos';
  return String(value ?? '').trim();
}

function cellValue(cell) {
  if (!cell) return '';
  if (cell.f != null && cell.f !== '') return cell.f;
  if (cell.v == null) return '';
  return cell.v;
}

function rowToCat(headers, row, index) {
  const fields = {};
  headers.forEach((header, column) => {
    const key = HEADER_MAP[header];
    if (!key) return;
    fields[key] = cellValue(row.c?.[column]);
  });

  const name = String(fields.name ?? '').trim();
  if (!name || !isListed(fields.visible)) return null;

  const slug = fold(name).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const description = String(fields.description ?? '').trim();
  const inferred = detectVirus(description);

  return {
    id: `${slug || 'gato'}-${index + 2}`,
    name,
    age: formatAge(fields.years, fields.months) || String(fields.ageText ?? '').trim(),
    category: normalizeCategory(fields.category),
    gender: formatGender(fields.gender),
    temperament: String(fields.temperament ?? '').trim(),
    description: isVirusOnlyDescription(description) ? '' : description,
    image: driveImageUrl(fields.image),
    vaccinated: parseYes(fields.vaccinated),
    neutered: parseYes(fields.neutered),
    dewormed: parseYes(fields.dewormed),
    fiv: hasValue(fields.fiv) ? parsePositive(fields.fiv) : inferred.fiv,
    felv: hasValue(fields.felv) ? parsePositive(fields.felv) : inferred.felv,
  };
}

export function parseGviz(payload) {
  if (typeof payload === 'string') {
    const start = payload.indexOf('{');
    const end = payload.lastIndexOf('}');
    if (start === -1 || end < start) {
      throw new Error('Resposta da planilha em formato inesperado.');
    }
    payload = JSON.parse(payload.slice(start, end + 1));
  }

  if (payload.status && payload.status !== 'ok') {
    const message = payload.errors?.map((error) => error.detailed_message || error.message).filter(Boolean).join(' ');
    throw new Error(message || 'Planilha indisponível.');
  }

  const headers = (payload.table?.cols || []).map((col) => fold(col.label || ''));
  return (payload.table?.rows || [])
    .map((row, index) => rowToCat(headers, row, index))
    .filter(Boolean);
}

const SHEET_ID = extractSheetId(import.meta.env?.VITE_CATS_SHEET_ID || CATS_SHEET_ID);

export const hasCatsSheet = SHEET_ID.length > 0;

export function fetchCatsFromSheet() {
  const callbackName = `catsSheetCb_${Date.now()}`;
  const params = new URLSearchParams({
    tqx: `out:json;responseHandler:${callbackName}`,
    headers: '1',
    _: String(Date.now()),
  });
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?${params}`;

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    let settled = false;

    const finish = (settle) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      delete window[callbackName];
      script.remove();
      settle();
    };

    const timeout = window.setTimeout(() => {
      finish(() => reject(new Error('Tempo esgotado ao ler a planilha.')));
    }, 12000);

    window[callbackName] = (payload) => {
      finish(() => {
        try {
          resolve(parseGviz(payload));
        } catch (error) {
          reject(error);
        }
      });
    };

    script.src = url;
    script.async = true;
    script.onerror = () => {
      finish(() => reject(new Error('Não foi possível ler a planilha.')));
    };
    document.head.appendChild(script);
  });
}
