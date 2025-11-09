
import { Router } from "express";
//controladores
import { deleteUser, login, profile, refresh, register, updateUser } from "../controllers/auth/auth.controllers.js";
// middlewares
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/joi/schema.middleware.js";
import { loginSchema, registerSchema } from "../validations/auth.validation.js";

const router = Router()

router.post("/register", validate(registerSchema), register)
router.post("/login", validate(loginSchema), login)
router.get("/profile/:id", authMiddleware, profile)
router.put("/updateUser/:id", authMiddleware, updateUser)
router.delete("/deleteUser", authMiddleware, deleteUser)
// falta LOGOUT

// refresh token
router.post("/refresh", refresh)

export default router