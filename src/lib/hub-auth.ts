// ระบบเข้าใช้งานเว็บแม่ (hub) แบบบัญชีเดียว
// ชื่อผู้ใช้และรหัสผ่านอ่านจาก environment ฝั่ง server เท่านั้น (HUB_USERNAME, HUB_PASSWORD)
// ห้ามใส่ค่าจริงใน source หรือ NEXT_PUBLIC_* ถ้าไม่ได้ตั้งค่า ระบบจะไม่ให้ใครเข้า (fail closed)

export const HUB_SESSION_COOKIE = "hub_session";
export const HUB_SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 วัน

// หน้าที่เปิดได้โดยไม่ต้อง login (ลิงก์สไลด์ของ Class และหน้า login เอง)
export const PUBLIC_PATHS = new Set(["/hub-login", "/api/hub-login", "/ai-for-journalists", "/ai-journalism-gg"]);
export const PUBLIC_PREFIXES = ["/class/", "/_next/", "/fonts/"];

const encoder = new TextEncoder();

function getCredentials() {
  const username = process.env.HUB_USERNAME ?? "";
  const password = process.env.HUB_PASSWORD ?? "";
  return username && password ? { username, password } : null;
}

export function isHubAuthConfigured() {
  return getCredentials() !== null;
}

function toBase64Url(bytes: ArrayBuffer) {
  let binary = "";
  for (const byte of new Uint8Array(bytes)) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmac(key: string, message: string) {
  const cryptoKey = await crypto.subtle.importKey("raw", encoder.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return toBase64Url(await crypto.subtle.sign("HMAC", cryptoKey, encoder.encode(message)));
}

async function sha256(value: string) {
  return toBase64Url(await crypto.subtle.digest("SHA-256", encoder.encode(value)));
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// เปรียบเทียบผ่าน hash เพื่อให้เวลาตรวจไม่ขึ้นกับความยาวหรือตำแหน่งที่ผิด
export async function checkHubCredentials(username: string, password: string) {
  const credentials = getCredentials();
  if (!credentials) return false;
  const [userOk, passOk] = await Promise.all([
    sha256(username).then(async (value) => safeEqual(value, await sha256(credentials.username))),
    sha256(password).then(async (value) => safeEqual(value, await sha256(credentials.password))),
  ]);
  return userOk && passOk;
}

// session = "<วันหมดอายุ>.<ลายเซ็น>" เซ็นด้วยรหัสผ่านปัจจุบัน เปลี่ยนรหัสผ่านแล้ว session เก่าใช้ไม่ได้ทันที
export async function createHubSession(now = Date.now()) {
  const credentials = getCredentials();
  if (!credentials) throw new Error("Hub auth is not configured");
  const expiresAt = Math.floor(now / 1000) + HUB_SESSION_MAX_AGE;
  const signature = await hmac(credentials.password, `hub:${credentials.username}:${expiresAt}`);
  return `${expiresAt}.${signature}`;
}

export async function verifyHubSession(token: string | undefined, now = Date.now()) {
  const credentials = getCredentials();
  if (!credentials || !token) return false;
  const [expiresRaw, signature] = token.split(".");
  const expiresAt = Number(expiresRaw);
  if (!Number.isInteger(expiresAt) || !signature || expiresAt <= Math.floor(now / 1000)) return false;
  const expected = await hmac(credentials.password, `hub:${credentials.username}:${expiresAt}`);
  return safeEqual(signature, expected);
}

export function isPublicPath(pathname: string) {
  return PUBLIC_PATHS.has(pathname) || PUBLIC_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

// รับเฉพาะ path ภายในเว็บ กัน open redirect
export function safeNextPath(value: unknown) {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return "/home";
  if (value.startsWith("/hub-login") || value.startsWith("/api/")) return "/home";
  return value;
}
