import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { deleteMedia } from "@/lib/cloudinary";
import { prisma } from "@/lib/db";

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const { id } = await params;
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) return NextResponse.json({ error: "No encontrado" }, { status: 404 });
  if (post.author !== s.author) return NextResponse.json({ error: "Sin permiso" }, { status: 403 });
  if (post.publicId && post.mediaType) try { await deleteMedia(post.publicId, post.mediaType); } catch {}
  await prisma.post.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
