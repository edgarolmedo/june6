import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { uploadMedia } from "@/lib/cloudinary";
import { prisma } from "@/lib/db";

export async function GET(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const c = new URL(req.url).searchParams.get("cursor");
  const posts = await prisma.post.findMany({ take: 21, ...(c && { cursor: { id: c }, skip: 1 }), orderBy: { createdAt: "desc" } });
  const hasMore = posts.length > 20;
  const items = hasMore ? posts.slice(0, 20) : posts;
  return NextResponse.json({ posts: items, nextCursor: hasMore ? items.at(-1)?.id : null });
}

export async function POST(req: Request) {
  const s = await getSession();
  if (!s) return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  const f = await req.formData();
  const content = String(f.get("content") ?? "").trim();
  const file = f.get("media");
  if (!content && !(file instanceof File)) return NextResponse.json({ error: "Vacio" }, { status: 400 });
  let mediaUrl = null, publicId = null, mediaType = null;
  if (file instanceof File && file.size) {
    const u = await uploadMedia(Buffer.from(await file.arrayBuffer()), file.type);
    mediaUrl = u.url; publicId = u.publicId; mediaType = u.mediaType;
  }
  const post = await prisma.post.create({ data: { content: content || " ", author: s.author, mediaUrl, publicId, mediaType } });
  return NextResponse.json({ post }, { status: 201 });
}
