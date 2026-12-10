import { NextResponse, type NextRequest } from "next/server";
import { HUB_SESSION_COOKIE, isPublicPath, verifyHubSession } from "@/lib/hub-auth";

// ทุกหน้า (hub, personal, business, class, requestment และไฟล์ HTML ใน public) ต้อง login ก่อน
// ยกเว้นลิงก์สไลด์ของ Class ที่แชร์ให้ผู้เรียน และหน้า login
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (isPublicPath(pathname)) return NextResponse.next();

  if (await verifyHubSession(request.cookies.get(HUB_SESSION_COOKIE)?.value)) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const loginUrl = new URL("/hub-login", request.url);
  loginUrl.searchParams.set("next", `${pathname}${search}`);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  // ไม่ต้องตรวจไฟล์ asset ของ Next และรูป/ฟอนต์ (ไฟล์ .html ยังถูกตรวจ)
  matcher: ["/((?!_next/static|_next/image|.*\\.(?:png|jpe?g|gif|ico|svg|webp|woff2?|ttf|otf|webmanifest)$).*)"],
};
