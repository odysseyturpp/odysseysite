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
