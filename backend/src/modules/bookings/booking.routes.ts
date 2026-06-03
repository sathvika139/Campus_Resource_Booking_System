import { Router } from "express";

import authMiddleware from "../../middlewares/auth.middleware";

import roleMiddleware from "../../middlewares/role.middleware";

import {
  create,
  myBookings,
  getBookings,
  updateStatus,
  cancelBooking,
} from "./booking.controller";

const router = Router();

router.post("/", authMiddleware, create);

router.get("/my-bookings", authMiddleware, myBookings);

router.get("/", authMiddleware, roleMiddleware("ADMIN"), getBookings);

router.patch(
  "/:id/status",
  authMiddleware,
  roleMiddleware("ADMIN"),
  updateStatus,
);

router.delete("/:id", authMiddleware, cancelBooking);

router.delete(
  "/admin/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  cancelBooking,
);

export default router;
