import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADMIN_BOOTSTRAP_EMAILS,
  formatFirebaseAuthError,
  isBootstrapAdminEmail,
  normalizeEmail,
  validateAdminMemberInput,
} from './adminAuth';

test('normalizeEmail trims and lowercases input safely', () => {
  assert.equal(normalizeEmail('  VinyAlonso3@Gmail.COM '), 'vinyalonso3@gmail.com');
  assert.equal(normalizeEmail(null), '');
  assert.equal(normalizeEmail(undefined), '');
});

test('isBootstrapAdminEmail allows verified bootstrap accounts case-insensitively', () => {
  for (const email of ADMIN_BOOTSTRAP_EMAILS) {
    assert.equal(isBootstrapAdminEmail(email, true), true);
    assert.equal(isBootstrapAdminEmail(email.toUpperCase(), true), true);
  }
});

test('isBootstrapAdminEmail rejects unverified or non-admin accounts', () => {
  assert.equal(isBootstrapAdminEmail('vinyalonso3@gmail.com', false), false);
  assert.equal(isBootstrapAdminEmail('odysseyturpp@gmail.com', false), false);
  assert.equal(isBootstrapAdminEmail('vinyalonso3@gmail.com', null), false);
  assert.equal(isBootstrapAdminEmail('other@example.com', true), false);
  assert.equal(isBootstrapAdminEmail('', true), false);
});

test('formatFirebaseAuthError maps common Firebase Auth error codes to Portuguese', () => {
  assert.match(formatFirebaseAuthError({ code: 'auth/popup-blocked' }), /bloqueou/);
  assert.match(formatFirebaseAuthError({ code: 'auth/popup-closed-by-user' }), /fechada/);
  assert.match(formatFirebaseAuthError({ code: 'auth/unauthorized-domain' }), /domínio/i);
  assert.match(formatFirebaseAuthError({ code: 'auth/operation-not-allowed' }), /Google/);
  assert.match(formatFirebaseAuthError(new Error('already-exists')), /já está cadastrado/);
});

test('validateAdminMemberInput accepts valid Firebase UID and email', () => {
  const result = validateAdminMemberInput({
    uid: '  AbC_123-xyz  ',
    email: '  Equipe@OdysseyTur.com.br ',
    displayName: '  Equipe Odyssey  ',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.normalized, {
    uid: 'AbC_123-xyz',
    email: 'equipe@odysseytur.com.br',
    displayName: 'Equipe Odyssey',
  });
});

test('validateAdminMemberInput rejects malformed UIDs, emails, and oversized names', () => {
  assert.equal(
    validateAdminMemberInput({ uid: 'bad/uid/../1', email: 'a@b.co' }).valid,
    false,
  );
  assert.equal(
    validateAdminMemberInput({ uid: 'validUid1', email: 'invalid-email' }).valid,
    false,
  );
  assert.equal(
    validateAdminMemberInput({
      uid: 'validUid1',
      email: 'a@b.co',
      displayName: 'x'.repeat(121),
    }).valid,
    false,
  );
});
