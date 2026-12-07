// Verifies the published PDF is byte-identical to the original.
// Usage: npm run verify:pdf -- "<path to original PDF>"
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const published = "public/documents/rock-gold-trading-company-profile.pdf";
const EXPECTED_SHA256 = "c7fb2ae3d4bd1cd2578d21286e8a3c86453df3183a9c0c97d6e2029958411089";
const sha = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");

const actual = sha(published);
const original = process.argv[2] ? sha(process.argv[2]) : EXPECTED_SHA256;
console.log(`published: ${actual}\noriginal:  ${original}`);
if (actual !== original) {
  console.error("✗ The published PDF differs from the original.");
  process.exit(1);
}
console.log("✓ Published PDF is identical to the original.");
