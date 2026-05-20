import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";

const COOKIE = "june6_session";
const MAX_AGE = 60 * 60 * 24 * 30;

export type SessionPayload = { author: string };

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET must be 32+ chars");
  return new TextEncoder().encode(s);
}

export async function createSession(author: string) {
  const token = await new SignJWT({ author })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: MAX_AGE,
    path: "/",
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function getSession(): Promise<SessionPayload | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    if (typeof payload.author !== "string" || !payload.author) return null;
    return { author: payload.author };
  } catch {
    return null;
  }
}

export async function verifySecretAnswer(answer: string) {
  const hash = process.env.SECRET_ANSWER_HASH;
  if (!hash) return false;
  return bcrypt.compare(answer.trim().toLowerCase(), hash);
}

export function getAuthors(): [string, string] {
  return [process.env.AUTHOR_1_NAME ?? "Persona 1", process.env.AUTHOR_2_NAME ?? "Persona 2"];
}

export function isValidAuthor(name: string) {
  return getAuthors().includes(name);
}
