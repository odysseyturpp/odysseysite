# Security Specification — Odyssey Tur Firestore

## 1. Data Invariants
- Public visitors may read and list ONLY documents where `published == true` across `destinations`, `experiences`, `parks`, `cruises`, `excursions`, `instagramPosts`, and `resources`.
- Public visitors may read `settings/site` (non-PII public agency links and copy).
- Public visitors may CREATE documents in `inquiries` only with strict schema validation, `status == 'new'`, and `createdAt == request.time`. They can NEVER read, list, update, or delete `inquiries` (strict PII isolation).
- Only verified administrators (`isAdmin()`) may create, update, delete, or read unpublished records across content collections, update `settings/site`, manage `inquiries`, or manage `admins`.
- `isAdmin()` verifies `request.auth != null && request.auth.token.email_verified == true` AND either a verified runtime bootstrap email (`vinyalonso3@gmail.com`, `odysseyturpp@gmail.com`) or existence in `/admins/{uid}`.

## 2. Dirty Dozen Attack Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated `create` on `/destinations/test` -> Denied (requires `isAdmin()`).
2. Unverified admin email spoof (`email: odysseyturpp@gmail.com`, `email_verified: false`) writing `/settings/site` -> Denied.
3. Unauthenticated `list` on `/inquiries` -> Denied (PII protection).
4. Authenticated non-admin `get` on `/inquiries/abc` -> Denied (PII protection).
5. Unauthenticated `create` on `/inquiries/bad1` with `status: 'resolved'` -> Denied (must be `'new'`).
6. Unauthenticated `create` on `/inquiries/bad2` with shadow field `isAdmin: true` -> Denied (`hasOnly`).
7. Unauthenticated `create` on `/inquiries/bad3` with forged past `createdAt` -> Denied (`createdAt == request.time`).
8. Unauthenticated `create` on `/inquiries/bad4` with 10KB `message` -> Denied (`size() <= 2500`).
9. Public `list` on `/destinations` without `where('published', '==', true)` -> Denied (`resource.data.published == true || isAdmin()`).
10. Invalid document ID `/destinations/../../evil` or 200-char ID -> Denied (`isValidId`).
11. Authenticated non-admin `create` on `/admins/self` (self-escalation) -> Denied.
12. Admin `update` on `/destinations/x` changing `createdAt` -> Denied (`incoming().createdAt == existing().createdAt`).
