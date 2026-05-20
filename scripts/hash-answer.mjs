import bcrypt from "bcryptjs";

const answer = process.argv[2];
if (!answer) {
  console.error("Uso: node scripts/hash-answer.mjs \"tu respuesta\"");
  process.exit(1);
}

const hash = await bcrypt.hash(answer.trim().toLowerCase(), 12);
console.log(`SECRET_ANSWER_HASH=${hash}`);
