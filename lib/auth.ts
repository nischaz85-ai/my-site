/**
 * Shared-login gate. There are no user accounts: everyone signs in with the
 * same username and password.
 *
 * The password is never stored. Signing in derives a token from the submitted
 * credentials (PBKDF2); the token is valid if its SHA-256 hash equals the
 * verifier below. The token itself becomes the session cookie, so the proxy
 * can check a request with one cheap hash and nothing in this repository is
 * enough to forge a session.
 *
 * To change the login, set SITE_USERNAME and SITE_PASSWORD in the
 * environment (for example in the Vercel project settings). To change the
 * built-in default instead, run `node scripts/make-verifier.mjs <user> <pass>`
 * and paste the result into DEFAULT_VERIFIER.
 *
 * Uses Web Crypto only, so it runs in both the Node and Edge runtimes.
 */

export const SESSION_COOKIE = "asvab_session";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const SALT = "asvab-prep:v1";
const ITERATIONS = 150_000;

/** SHA-256 of the token for the default shared login. */
const DEFAULT_VERIFIER =
  "dc25db4c753e1707e481d45923e5f47c0d9eab44dde16730a09dc95c64f1c992";

const encoder = new TextEncoder();

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, "0")).join("");
}

async function sha256Hex(value: string): Promise<string> {
  return toHex(await crypto.subtle.digest("SHA-256", encoder.encode(value)));
}

async function deriveToken(username: string, password: string): Promise<string> {
  const material = `${username.trim().toLowerCase()}\n${password}`;
  const key = await crypto.subtle.importKey("raw", encoder.encode(material), "PBKDF2", false, [
    "deriveBits",
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(SALT), iterations: ITERATIONS },
    key,
    256,
  );
  return toHex(bits);
}

let envVerifier: { source: string; value: Promise<string> } | null = null;

function getVerifier(): Promise<string> {
  const username = process.env.SITE_USERNAME;
  const password = process.env.SITE_PASSWORD;
  if (username && password) {
    const source = `${username}\n${password}`;
    if (envVerifier?.source !== source) {
      envVerifier = { source, value: deriveToken(username, password).then(sha256Hex) };
    }
    return envVerifier.value;
  }
  return Promise.resolve(DEFAULT_VERIFIER);
}

function constantTimeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** True if the cookie value is a token for the current shared login. */
export async function isValidSession(token: string | undefined): Promise<boolean> {
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return false;
  const [hash, verifier] = await Promise.all([sha256Hex(token), getVerifier()]);
  return constantTimeEqual(hash, verifier);
}

/** Returns a session token if the credentials are right, otherwise null. */
export async function signIn(username: string, password: string): Promise<string | null> {
  const token = await deriveToken(username, password);
  return (await isValidSession(token)) ? token : null;
}

/** Only allow redirects back into this site. */
export function safeNextPath(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return "/";
  return next;
}
