import { Router } from "express";
import { login, register } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.js";
import { registerSchema, loginSchema } from "../validators/auth.schema.js";


const router = Router();

// Kayıt
router.post("/register", validate(registerSchema), register);
//Giriş
router.post("/login",validate(loginSchema),login);

export default router;
