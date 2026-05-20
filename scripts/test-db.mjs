import { config } from "dotenv";
config({ path: ".env", override: true });
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
try {
  await prisma.$queryRaw`SELECT 1 AS ok`;
  console.log("Conexión OK");
  const count = await prisma.post.count();
  console.log("Posts en BD:", count);
} catch (e) {
  console.error("Conexión FALLÓ:", e.message);
  process.exit(1);
} finally {
  await prisma.$disconnect();
}
