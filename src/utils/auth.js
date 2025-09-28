import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { ENV } from "../config/env.js";

/**
 * Kullanıcı parolasını güvenli şekilde hash'ler.
 * @param {string} plain - düz parola
 * @returns {Promise<string>} hash
 */

export async function hashPassword(plain) {
    const saltRounds=10;
    return await bcrypt.hash(plain,saltRounds);
}

/**
 * Düz parolayı hash ile kıyaslar.
 * @param {string} plain - düz parola
 * @param {string} hash - veritabanındaki hash
 * @returns {Promise<boolean>}
 */

export async function verifyPassword(plain, hash) {
    return await bcrypt.compare(plain,hash);
}

/**
 * Access Token üretir.
 * @param {{ id: string, email: string, role?: string }} payload
 * @returns {string} JWT
 */

export function signAccessToken(payload){
    if(!ENV.JWT_SECRET) {
        throw new Error("JWT_SECRET is ot defined");
    }
    return jwt.sign(payload,ENV.JWT_SECRET,{
        expiresIn: ENV.JWT_EXPIRES_IN, // Örn:id
    });
}
/**
 * HttpOnly cookie ayarları (dev/prod farklılıkları ENV'den gelir).
 */

export function getAuthCookieOptions() {
    const sameSite = ENV.COOKIE_SAME_SITE==="none"
    ? "none"
    :ENV.COOKIE_SAME_SITE==="strict"
    ? "strict"
    :"lax";

    return {
        httpOnly:true,
        secure:Boolean(ENV.COOKIE_SECURE), //prd/https'te true olmalı
        sameSite,
        //prod'da domain/path/expiry ayarlarını ihtiyaç olursa ekleyeibliriz
    };
}

