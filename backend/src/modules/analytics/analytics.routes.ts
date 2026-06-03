import { Router } from "express";

import authMiddleware from "../../middlewares/auth.middleware";

import roleMiddleware from "../../middlewares/role.middleware";

import { dashboardStats } from "./analytics.controller";

const router = Router();

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("ADMIN"),
  dashboardStats,
);

export default router;
