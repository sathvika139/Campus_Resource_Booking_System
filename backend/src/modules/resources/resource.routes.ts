import { Router } from "express";

import authMiddleware from "../../middlewares/auth.middleware";

import roleMiddleware from "../../middlewares/role.middleware";

import { create, getAll, remove, update } from "./resource.controller";
const router = Router();

router.post("/", authMiddleware, roleMiddleware("ADMIN"), create);

router.get("/", getAll);

router.delete("/:id", authMiddleware, roleMiddleware("ADMIN"), remove);

router.patch("/:id", authMiddleware, roleMiddleware("ADMIN"), update);

export default router;
