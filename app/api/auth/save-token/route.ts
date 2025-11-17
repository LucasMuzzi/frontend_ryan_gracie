import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const { token, id } = await req.json();

  (await cookies()).set("auth_token", token, {
    httpOnly: true,
    path: "/",
    sameSite: "strict",
  });

  (await cookies()).set("auth_id", id, {
    httpOnly: true,
    path: "/",
    sameSite: "strict",
  });

  return NextResponse.json({ ok: true });
}
