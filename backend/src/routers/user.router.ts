import { destroy, store, update } from "controllers/user.controller";
import { Router } from "express";
import schemas from "middlewares/schema.middleware";
import verifyRole from "middlewares/verifyRole.middleware";
import verifyToken from "middlewares/verifyToken.middleware";
import { storeUser, updateUser } from "validations/user.validation";

const router = Router();

router.post("/", verifyToken, verifyRole([0]), schemas(storeUser), store);
router.put("/:id", verifyToken, verifyRole([0]), schemas(updateUser), update);
router.delete("/:id", verifyToken, verifyRole([0]), destroy);

export default router;
