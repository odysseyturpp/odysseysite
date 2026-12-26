export const ADMIN_BOOTSTRAP_EMAILS = [
  'vinyalonso3@gmail.com',
  'odysseyturpp@gmail.com',
] as const;

export function normalizeEmail(email: string | null | undefined): string {
  return (email ?? '').trim().toLowerCase();
}

export function isBootstrapAdminEmail(
  email: string | null | undefined,
  emailVerified: boolean | null | undefined,
): boolean {
  if (!emailVerified) return false;
  const normalized = normalizeEmail(email);
  if (!normalized) return false;
  return (ADMIN_BOOTSTRAP_EMAILS as readonly string[]).includes(normalized);
}

export function formatFirebaseAuthError(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code ?? '')
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return 'A janela de login do Google foi fechada antes de concluir o acesso.';
    case 'auth/cancelled-popup-request':
      return 'Solicitação de login substituída por outra tentativa. Tente novamente.';
    case 'auth/popup-blocked':
      return 'O navegador bloqueou a janela do Google. Permita pop-ups para este site e tente novamente.';
    case 'auth/unauthorized-domain':
      return 'Este domínio ainda não está autorizado no Firebase Authentication. Adicione-o em Domínios autorizados no console do Firebase.';
    case 'auth/operation-not-allowed':
      return 'O login com Google não está ativado no Firebase Authentication. Ative o provedor Google no console do Firebase.';
    case 'auth/network-request-failed':
      return 'Falha de conexão com o Firebase. Verifique sua internet e tente novamente.';
    case 'auth/user-disabled':
      return 'Esta conta está desativada no Firebase Authentication.';
    default:
      if (error instanceof Error && error.message.includes('already-exists')) {
        return 'Este UID já está cadastrado como administrador.';
      }
      return 'Não foi possível concluir o login com o Firebase. Tente novamente.';
  }
}

export interface AdminMemberInput {
  uid: string;
  email: string;
  displayName?: string;
}

export interface AdminMemberValidationResult {
  valid: boolean;
  error?: string;
  normalized?: {
    uid: string;
    email: string;
    displayName?: string;
  };
}

const VALID_ID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
const SIMPLE_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateAdminMemberInput(
  input: AdminMemberInput,
): AdminMemberValidationResult {
  const uid = input.uid.trim();
  const email = normalizeEmail(input.email);
  const displayName = (input.displayName ?? '').trim();

  if (!VALID_ID_REGEX.test(uid)) {
    return {
      valid: false,
      error:
        'UID inválido. Use o identificador exato do Firebase Authentication (1 a 128 letras, números, "_" ou "-").',
    };
  }

  if (email.length < 5 || email.length > 160 || !SIMPLE_EMAIL_REGEX.test(email)) {
    return {
      valid: false,
      error: 'Informe um e-mail válido (entre 5 e 160 caracteres).',
    };
  }

  if (displayName.length > 120) {
    return {
      valid: false,
      error: 'O nome deve ter no máximo 120 caracteres.',
    };
  }

  return {
    valid: true,
    normalized: {
      uid,
      email,
      ...(displayName ? { displayName } : {}),
    },
  };
}
