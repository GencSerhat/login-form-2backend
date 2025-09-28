import { Router } from "express";
import { login, register,logout } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.js";
import { registerSchema, loginSchema } from "../validators/auth.schema.js";
import { current } from "../controllers/auth.controller.js";
import { requireAuth } from "../middlewares/auth.js";


const router = Router();

// Kayıt
router.post("/register", validate(registerSchema), register);
//Giriş
router.post("/login",validate(loginSchema),login);

router.get("/current",requireAuth,current);

router.post("/logout",logout );
export default router;
