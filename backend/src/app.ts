import express from "express";
import cors from "cors";
import authMiddleware from "./middlewares/auth.middleware";
import authRoutes from "./modules/auth/auth.routes";
import roleMiddleware from "./middlewares/role.middleware";
import resourceRoutes from "./modules/resources/resource.routes";
import bookingRoutes from "./modules/bookings/booking.routes";
import analyticsRoutes from "./modules/analytics/analytics.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Campus Resource Booking API Running");
});

app.use("/api/auth", authRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/analytics", analyticsRoutes);

app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    success: true,
    message: "Protected route accessed",
  });
});

app.get("/api/admin", authMiddleware, roleMiddleware("ADMIN"), (req, res) => {
  res.json({
    success: true,
    message: "Welcome Admin",
  });
});

export default app;
