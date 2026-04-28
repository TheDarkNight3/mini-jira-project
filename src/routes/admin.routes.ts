import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";
import {
  getPendingUsers,
  approveUser,
  deleteUser
} from "../controllers/admin.controller";

const router = Router();

router.get("/users/pending", authMiddleware, roleMiddleware("admin"), getPendingUsers);
router.put("/users/:id/approve", authMiddleware, roleMiddleware("admin"), approveUser);
router.delete("/users/:id", authMiddleware, roleMiddleware("admin"), deleteUser);

export default router;