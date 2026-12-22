import test from 'node:test';
import assert from 'node:assert/strict';
import { buildMonthGrid, formatDateBR, formatMonthTitle, shiftMonth } from './calendar';
import { buildWhatsappUrl, isValidHttpUrl, slugify } from './whatsapp';
import { validateContact, validateTripPlan } from './validation';

test('buildMonthGrid returns full weeks containing all days of month', () => {
  const grid = buildMonthGrid(2026, 11); // December 2026
  assert.equal(grid.length % 7, 0);
  const inMonth = grid.filter((d) => d.inCurrentMonth);
  assert.equal(inMonth.length, 31);
  assert.equal(inMonth[0].dateStr, '2026-12-01');
  assert.equal(inMonth[30].dateStr, '2026-12-31');
});

test('shiftMonth rolls across year boundaries cleanly', () => {
  assert.deepEqual(shiftMonth(2026, 11, 1), { year: 2027, monthIndex: 0 });
  assert.deepEqual(shiftMonth(2026, 0, -1), { year: 2025, monthIndex: 11 });
  assert.equal(formatMonthTitle(2027, 0), 'Janeiro 2027');
  assert.equal(formatDateBR('2026-12-25'), '25/12/2026');
});

test('buildWhatsappUrl sanitizes numbers and encodes contextual message', () => {
  assert.equal(buildWhatsappUrl('', 'Olá'), null);
  assert.equal(buildWhatsappUrl('123', 'Olá'), null);
  const url = buildWhatsappUrl('(11) 99999-8888', 'Quero planejar viagem');
  assert.ok(url?.startsWith('https://wa.me/5511999998888?text='));
  assert.ok(url?.includes('Quero%20planejar%20viagem'));
});

test('isValidHttpUrl accepts only http/https', () => {
  assert.equal(isValidHttpUrl('https://odysseytur.com.br'), true);
  assert.equal(isValidHttpUrl('javascript:alert(1)'), false);
  assert.equal(isValidHttpUrl(''), false);
});

test('slugify strips diacritics and normalizes spacing', () => {
  assert.equal(slugify('Fernando de Noronha — Brasil!'), 'fernando-de-noronha-brasil');
  assert.equal(slugify('São Miguel dos Milagres'), 'sao-miguel-dos-milagres');
});

test('validateTripPlan enforces required fields and numeric boundaries', () => {
  const emptyErrors = validateTripPlan({
    name: '',
    whatsapp: '',
    email: 'invalid',
    destination: '',
    origin: '',
    travelPeriod: '',
    adults: 0,
    children: -1,
    experienceType: '',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.whatsapp);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.destination);
  assert.ok(emptyErrors.adults);
  assert.ok(emptyErrors.children);

  const validErrors = validateTripPlan({
    name: 'Mariana Souza',
    whatsapp: '11988887777',
    email: 'mariana@exemplo.com.br',
    destination: 'Lisboa',
    origin: 'São Paulo',
    travelPeriod: 'Outubro 2027',
    adults: 2,
    children: 0,
    experienceType: 'Cultura e gastronomia',
    message: 'Preferência por hotel bem localizado.',
  });
  assert.equal(Object.keys(validErrors).length, 0);
});

test('validateContact requires valid email and meaningful message', () => {
  const errors = validateContact({
    name: 'Jo',
    email: 'bad',
    whatsapp: '',
    message: 'oi',
  });
  assert.ok(errors.email);
  assert.ok(errors.message);
});
