import { NextResponse } from "next/server";
import { createSession, isValidAuthor, verifySecretAnswer } from "@/lib/auth";

export async function POST(request: Request) {
  const { answer, author } = await request.json();
  if (!answer) return NextResponse.json({ error: "Respuesta requerida" }, { status: 400 });
  if (!author || !isValidAuthor(author)) return NextResponse.json({ error: "Autor inválido" }, { status: 400 });
  if (!(await verifySecretAnswer(answer))) return NextResponse.json({ error: "Respuesta incorrecta" }, { status: 401 });
  await createSession(author);
  return NextResponse.json({ ok: true, author });
}
