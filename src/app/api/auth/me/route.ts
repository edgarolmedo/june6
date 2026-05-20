import { NextResponse } from "next/server";
import { getAuthors, getSession } from "@/lib/auth";

export async function GET() {
  const session = await getSession();
  const [author1, author2] = getAuthors();
  const question =
    process.env.NEXT_PUBLIC_SECRET_QUESTION ??
    process.env.SECRET_QUESTION ??
    "¿Cuál es la respuesta secreta?";

  return NextResponse.json({
    authenticated: !!session,
    author: session?.author ?? null,
    authors: [author1, author2],
    question,
  });
}
