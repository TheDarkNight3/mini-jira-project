import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";
import {
  createProject,
  getProjects,
  addMemberToProject
} from "../controllers/project.controller";

const router = Router();

router.post("/", authMiddleware, roleMiddleware("admin"), createProject);
router.get("/", authMiddleware, getProjects);
router.put("/:projectId/members", authMiddleware, roleMiddleware("admin"), addMemberToProject);

export default router;