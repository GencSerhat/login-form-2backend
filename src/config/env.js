import dotenv from "dotenv";
dotenv.config();

function toBool(v, fallback = false) {
  if (typeof v === "boolean") return v;
  if (typeof v === "string") {
    const s = v.trim().toLowerCase();
    if (["true", "1", "yes", "y"].includes(s)) return true;
    if (["false", "0", "no", "n"].includes(s)) return false;
  }
  return fallback;
}

export const ENV = {
  NODE_ENV: process.env.NODE_ENV ?? "development",
  PORT: Number(process.env.PORT ?? 4000),
  CLIENT_URL: process.env.CLIENT_URL ?? "http://localhost:5173",

  // Auth / JWT
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN ?? "1d",

  // Cookie
  COOKIE_NAME: process.env.COOKIE_NAME ?? "auth_token",
  COOKIE_SAME_SITE: process.env.COOKIE_SAME_SITE ?? "lax", // 'lax' | 'strict' | 'none'
  COOKIE_SECURE: toBool(process.env.COOKIE_SECURE, false),
};
