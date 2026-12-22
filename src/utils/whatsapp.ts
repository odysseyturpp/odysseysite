export function normalizeWhatsappNumber(raw?: string): string {
  if (!raw) return '';
  return raw.replace(/\D/g, '');
}

export function buildWhatsappUrl(
  rawNumber: string | undefined,
  contextMessage: string,
): string | null {
  const digits = normalizeWhatsappNumber(rawNumber);
  if (digits.length < 10) return null;
  const normalized = digits.startsWith('55') || digits.length >= 12 ? digits : `55${digits}`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(contextMessage)}`;
}

export function isValidHttpUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
}
