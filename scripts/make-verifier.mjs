// Prints the DEFAULT_VERIFIER value for lib/auth.ts.
// Usage: node scripts/make-verifier.mjs <username> <password>
// Keep SALT and ITERATIONS in step with lib/auth.ts.
import { webcrypto as crypto } from "node:crypto";

const SALT = "asvab-prep:v1";
const ITERATIONS = 150_000;

const [username, password] = process.argv.slice(2);
if (!username || !password) {
  console.error("Usage: node scripts/make-verifier.mjs <username> <password>");
  process.exit(1);
}

const encoder = new TextEncoder();
const toHex = (buffer) =>
  Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, "0")).join("");

const key = await crypto.subtle.importKey(
  "raw",
  encoder.encode(`${username.trim().toLowerCase()}\n${password}`),
  "PBKDF2",
  false,
  ["deriveBits"],
);
const bits = await crypto.subtle.deriveBits(
  { name: "PBKDF2", hash: "SHA-256", salt: encoder.encode(SALT), iterations: ITERATIONS },
  key,
  256,
);
const token = toHex(bits);
console.log(toHex(await crypto.subtle.digest("SHA-256", encoder.encode(token))));
