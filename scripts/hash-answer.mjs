import bcrypt from "bcryptjs";

const answer = process.argv[2];
if (!answer) {
  console.error("Uso: node scripts/hash-answer.mjs \"tu respuesta\"");
  process.exit(1);
}

const hash = await bcrypt.hash(answer.trim().toLowerCase(), 12);
const escaped = hash.replace(/\$/g, "\\$");
console.log("\nCopia esto en .env como SECRET_ANSWER_HASH (escapa $ para Next.js):\n");
console.log(`SECRET_ANSWER_HASH=${escaped}`);
console.log("");
