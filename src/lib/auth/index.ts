// Authentication helpers (server only). Not connected yet.
// Suggested: Auth.js (NextAuth) or Clerk. The portal and admin are protected in src/middleware.ts.
import 'server-only';

export const SESSION_COOKIE = 'dn-session';
export type Role = 'client' | 'admin';
