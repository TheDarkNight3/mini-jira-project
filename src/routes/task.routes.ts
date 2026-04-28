import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";
import {
  createTask,
  getTasks,
  updateTaskStatus,
  deleteTask
} from "../controllers/task.controller";

const router = Router();

router.post("/", authMiddleware, roleMiddleware("admin", "member"), createTask);
router.get("/", authMiddleware, getTasks);
router.patch("/:taskId/status", authMiddleware, roleMiddleware("admin", "member"), updateTaskStatus);
router.delete("/:taskId", authMiddleware, roleMiddleware("admin"), deleteTask);

export default router;