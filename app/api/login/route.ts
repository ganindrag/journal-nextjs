import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const { identifier, password } = await req.json();
  const res = await fetch(`${process.env.STRAPI_URL}/auth/local`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ identifier, password }),
  });
  console.log(res);
  const data = await res.json();
  console.log(data);
  if (data.jwt) {
    cookies().set("token", data.jwt, { httpOnly: true });
    return NextResponse.json({ success: true });
  }
  return NextResponse.json(data, { status: 400 });
}
