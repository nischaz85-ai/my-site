import { NextResponse } from "next/server";
import { SESSION_COOKIE, SESSION_MAX_AGE, signIn } from "@/lib/auth";

export async function POST(request: Request) {
  let username = "";
  let password = "";
  try {
    const body = (await request.json()) as { username?: unknown; password?: unknown };
    if (typeof body.username === "string") username = body.username;
    if (typeof body.password === "string") password = body.password;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!username.trim() || !password || username.length > 200 || password.length > 200) {
    return NextResponse.json({ error: "Enter the username and password." }, { status: 400 });
  }

  const token = await signIn(username, password);
  if (!token) {
    return NextResponse.json({ error: "Wrong username or password." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}
