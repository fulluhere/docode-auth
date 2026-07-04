import { Router} from "express";
import * as authController from "../controllers/auth.controller.js"
const authRouter = Router();

// POST /api/auth/register
authRouter.post("/register", authController.register);

authRouter.post("/login", authController.login)
// GET /api/auth/get-me
authRouter.get("/get-me", authController.getMe)

authRouter.get("/refresh-token", authController.refreshToken)

authRouter.get("/logout", authController.logout)

// GET/api/auth/logout
authRouter.get("/logout-all", authController.logoutAll)

//GET/api/auth/verify-email
authRouter.get("/verify-email", authController.verifyEmail)

export default authRouter;