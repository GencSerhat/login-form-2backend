import { jwt } from "jsonwebtoken";
import { ENV } from "../config/env.js";

/**
 * HttpOnly cookie içindeki JWT'yi doğrular.
 * Doğruysa req.user içine { id, email, role } koyar.
 */

export function requireAuth(req,res,next) {
    try {
        const token = req.cookies?.[ENV.COOKIE_NAME];
        if(!token) {
            return res.status(401).json({message:"Yetkisiz : oturun yok"});
        }
        const payload = jwt.verify(token,ENV.JWT_SECRET);
        req.user={
            id:payload.id,
            email:payload.email,
            role:payload.role??"user",

        };
        next();

    } catch (err) {
        return res.status(401).json({message:"Yetkisiz: token geçersiz veya süresi dolmuş"});
    }
}