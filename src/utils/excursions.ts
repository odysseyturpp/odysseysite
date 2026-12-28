import { ExcursionAvailability, ExcursionItem } from '../types/odyssey';

export type ExcursionFilter = 'all' | ExcursionAvailability;

export interface ExcursionStats {
  total: number;
  availableCount: number;
  lastSeatsCount: number;
  destinationCount: number;
  nextDepartureDate: string | null;
}

export function filterExcursions(
  excursions: ExcursionItem[],
  availabilityFilter: ExcursionFilter,
): ExcursionItem[] {
  const sorted = [...excursions].sort((a, b) => a.date.localeCompare(b.date));
  if (availabilityFilter === 'all') return sorted;
  return sorted.filter((item) => item.availability === availabilityFilter);
}

export function computeExcursionStats(
  excursions: ExcursionItem[],
  todayIso: string,
): ExcursionStats {
  const destinations = new Set<string>();
  let availableCount = 0;
  let lastSeatsCount = 0;
  let nextDepartureDate: string | null = null;

  const sorted = [...excursions].sort((a, b) => a.date.localeCompare(b.date));

  for (const exc of sorted) {
    const dest = exc.destination.trim().toLowerCase();
    if (dest) destinations.add(dest);

    if (exc.availability === 'Disponível') availableCount += 1;
    if (exc.availability === 'Últimas vagas') lastSeatsCount += 1;

    if (!nextDepartureDate && exc.date >= todayIso && exc.availability !== 'Esgotado') {
      nextDepartureDate = exc.date;
    }
  }

  return {
    total: sorted.length,
    availableCount,
    lastSeatsCount,
    destinationCount: destinations.size,
    nextDepartureDate,
  };
}

export function getAvailabilityToneClass(
  availability: ExcursionAvailability,
  isDark: boolean,
): string {
  switch (availability) {
    case 'Disponível':
      return isDark ? 'text-[#8EE0B0]' : 'text-[#186A45]';
    case 'Últimas vagas':
      return isDark ? 'text-[#E6C98F]' : 'text-[#9A5A12]';
    case 'Lista de espera':
      return isDark ? 'text-[#B8D4E3]' : 'text-[#124B68]';
    case 'Esgotado':
      return isDark ? 'text-[#DCE8ED]/55' : 'text-[#788993]';
  }
}

export function formatDepartureCountLabel(count: number): string {
  if (count === 0) return 'Nenhuma saída cadastrada para este período';
  return count === 1 ? '1 saída programada' : `${count} saídas programadas`;
}

export interface FormattedExcursionPrice {
  amount: string;
  unitLabel: string;
}

function formatBrlNumber(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).replace(/\u00A0/g, ' ');
}

function parseLooseBrlAmount(rawNumber: string): number | null {
  const cleaned = rawNumber.trim().replace(/\s+/g, '');
  if (!cleaned) return null;
  if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(cleaned)) {
    return Number(cleaned.replace(/\./g, '').replace(',', '.'));
  }
  if (/^\d+(,\d{1,2})?$/.test(cleaned)) {
    return Number(cleaned.replace(',', '.'));
  }
  if (/^\d+(\.\d{1,2})?$/.test(cleaned)) {
    return Number(cleaned);
  }
  return null;
}

export function formatExcursionPrice(raw?: string): FormattedExcursionPrice | null {
  const text = (raw || '').trim().replace(/\s+/g, ' ');
  if (!text) return null;

  const perUnitMatch = text.match(/^(.*?)\s*(?:\/|\bpor\b|\bp\/)\s*(pessoa|adulto|passageiro|assento|vaga)\b.*$/i);
  const hasPerUnit = Boolean(perUnitMatch);
  const unitWord = perUnitMatch ? perUnitMatch[2].toLowerCase() : 'pessoa';
  const mainPart = (perUnitMatch ? perUnitMatch[1] : text).trim();

  const currencyStrip = mainPart.replace(/^R\$\s*/i, '').trim();
  const parsed = parseLooseBrlAmount(currencyStrip);

  if (parsed !== null && Number.isFinite(parsed) && parsed >= 0) {
    return {
      amount: formatBrlNumber(parsed),
      unitLabel: `por ${unitWord}`,
    };
  }

  return {
    amount: mainPart,
    unitLabel: hasPerUnit ? `por ${unitWord}` : '',
  };
}

export function formatExcursionTime(raw?: string): string {
  const text = (raw || '').trim().replace(/\s+/g, ' ');
  if (!text) return '';
  const match = /^(\d{1,2}):(\d{2})$/.exec(text);
  if (match) {
    return `${match[1].padStart(2, '0')}:${match[2]}`;
  }
  return text;
}

export function formatBoardingLocation(raw?: string): string {
  const text = (raw || '').trim().replace(/\s+/g, ' ');
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

