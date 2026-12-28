import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeExcursionStats,
  filterExcursions,
  formatBoardingLocation,
  formatDepartureCountLabel,
  formatExcursionPrice,
  formatExcursionTime,
  getAvailabilityToneClass,
} from './excursions';
import { ExcursionItem } from '../types/odyssey';

const SAMPLE: ExcursionItem[] = [
  {
    id: '2',
    title: 'Serra Gaúcha',
    destination: 'Bento Gonçalves',
    date: '2026-12-30',
    availability: 'Últimas vagas',
    published: true,
  },
  {
    id: '1',
    title: 'Passeio Náutico',
    destination: 'Bombinhas',
    date: '2026-12-20',
    availability: 'Esgotado',
    published: true,
  },
  {
    id: '3',
    title: 'Bate-volta Colonial',
    destination: 'Paraty',
    date: '2027-01-10',
    availability: 'Disponível',
    published: true,
  },
];

test('filterExcursions sorts chronologically and filters by availability', () => {
  const all = filterExcursions(SAMPLE, 'all');
  assert.deepEqual(
    all.map((e) => e.id),
    ['1', '2', '3'],
  );

  const open = filterExcursions(SAMPLE, 'Disponível');
  assert.deepEqual(
    open.map((e) => e.id),
    ['3'],
  );
});

test('computeExcursionStats skips past and sold-out dates when finding next departure', () => {
  const stats = computeExcursionStats(SAMPLE, '2026-12-26');
  assert.equal(stats.total, 3);
  assert.equal(stats.availableCount, 1);
  assert.equal(stats.lastSeatsCount, 1);
  assert.equal(stats.destinationCount, 3);
  assert.equal(stats.nextDepartureDate, '2026-12-30');
});

test('formatDepartureCountLabel uses clean Portuguese pluralization', () => {
  assert.equal(formatDepartureCountLabel(0), 'Nenhuma saída cadastrada para este período');
  assert.equal(formatDepartureCountLabel(1), '1 saída programada');
  assert.equal(formatDepartureCountLabel(4), '4 saídas programadas');
});

test('getAvailabilityToneClass returns readable theme-aware classes', () => {
  assert.match(getAvailabilityToneClass('Disponível', false), /text-\[#186A45\]/);
  assert.match(getAvailabilityToneClass('Últimas vagas', true), /text-\[#E6C98F\]/);
});

test('formatExcursionPrice formats bare numbers, BRL strings, and custom phrases clearly', () => {
  assert.deepEqual(formatExcursionPrice('210'), {
    amount: 'R$ 210,00',
    unitLabel: 'por pessoa',
  });
  assert.deepEqual(formatExcursionPrice('210,50'), {
    amount: 'R$ 210,50',
    unitLabel: 'por pessoa',
  });
  assert.deepEqual(formatExcursionPrice('R$ 280 / pessoa'), {
    amount: 'R$ 280,00',
    unitLabel: 'por pessoa',
  });
  assert.deepEqual(formatExcursionPrice('1.250'), {
    amount: 'R$ 1.250,00',
    unitLabel: 'por pessoa',
  });
  assert.deepEqual(formatExcursionPrice('R$ 190 por adulto'), {
    amount: 'R$ 190,00',
    unitLabel: 'por adulto',
  });
  assert.deepEqual(formatExcursionPrice('Sob consulta'), {
    amount: 'Sob consulta',
    unitLabel: '',
  });
  assert.equal(formatExcursionPrice('   '), null);
});

test('formatExcursionTime and formatBoardingLocation normalize display text', () => {
  assert.equal(formatExcursionTime('7:30'), '07:30');
  assert.equal(formatExcursionTime('06:45'), '06:45');
  assert.equal(
    formatBoardingLocation('feirão de carros - Parque do povo'),
    'Feirão de carros - Parque do povo',
  );
});
