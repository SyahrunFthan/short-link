import { auth, authGoogle, logout, refreshToken } from "controllers/auth.controller";
import { Router } from "express";
import schemas from "middlewares/schema.middleware";
import verifyToken from "middlewares/verifyToken.middleware";
import { authSchema } from "validations/auth.validation";

const router = Router();

router.get("/refresh-token", refreshToken);
router.post("/", schemas(authSchema), auth);
router.post("/logout", verifyToken, logout);
router.get("/google/callback", authGoogle);

export default router;
