export interface TripPlanInput {
  name: string;
  whatsapp: string;
  email: string;
  destination: string;
  origin: string;
  travelPeriod: string;
  adults: number;
  children: number;
  experienceType: string;
  message: string;
}

export interface ContactInput {
  name: string;
  email: string;
  whatsapp: string;
  message: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateTripPlan(input: TripPlanInput): ValidationErrors<TripPlanInput> {
  const errors: ValidationErrors<TripPlanInput> = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo.';
  }
  const phoneDigits = input.whatsapp.replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    errors.whatsapp = 'Informe um WhatsApp válido com DDD.';
  }
  if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Informe um e-mail válido.';
  }
  if (input.destination.trim().length < 2) {
    errors.destination = 'Informe o destino ou região desejada.';
  }
  if (!Number.isFinite(input.adults) || input.adults < 1 || input.adults > 50) {
    errors.adults = 'Informe ao menos 1 adulto.';
  }
  if (!Number.isFinite(input.children) || input.children < 0 || input.children > 50) {
    errors.children = 'Quantidade de crianças inválida.';
  }
  if (input.message.length > 2500) {
    errors.message = 'Mensagem deve ter no máximo 2500 caracteres.';
  }
  return errors;
}

export function validateContact(input: ContactInput): ValidationErrors<ContactInput> {
  const errors: ValidationErrors<ContactInput> = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Informe seu nome.';
  }
  if (!EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Informe um e-mail válido.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Escreva sua mensagem com pelo menos 10 caracteres.';
  } else if (input.message.length > 2500) {
    errors.message = 'Mensagem deve ter no máximo 2500 caracteres.';
  }
  return errors;
}
