import { NextResponse, type NextRequest } from "next/server";
import { HUB_SESSION_COOKIE, HUB_SESSION_MAX_AGE, checkHubCredentials, createHubSession, safeNextPath } from "@/lib/hub-auth";

export async function POST(request: NextRequest) {
  const form = await request.formData();
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "");
  const next = safeNextPath(form.get("next"));

  if (!(await checkHubCredentials(username, password))) {
    // หน่วงเวลาเล็กน้อยเพื่อชะลอการเดารหัส
    await new Promise((resolve) => setTimeout(resolve, 800));
    const back = new URL("/hub-login", request.url);
    back.searchParams.set("error", "1");
    back.searchParams.set("next", next);
    return NextResponse.redirect(back, 303);
  }

  const response = NextResponse.redirect(new URL(next, request.url), 303);
  response.cookies.set(HUB_SESSION_COOKIE, await createHubSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: HUB_SESSION_MAX_AGE,
  });
  return response;
}
