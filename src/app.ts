import express from "express";
import cors from "cors";
import testRoutes from "./routes/test.routes";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import uploadRoutes from "./routes/upload.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import dishCostRoutes from "./routes/dish-cost.routes";
import analyticsRoutes from "./routes/analytics.routes";
import { errorMiddleware } from "./middleware/error.middleware";
import { requestLogger } from "./middleware/requestLogger";

const app = express();
app.use(requestLogger);
app.use(cors());
app.use(express.json());

app.get("/health", (_, res) => {
  res.status(200).json({
    status: "OK",
  });
});

app.use("/api", userRoutes);

app.use("/api/upload", uploadRoutes);

app.use("/api/test", testRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/dish-costs", dishCostRoutes);

app.use("/api/analytics", analyticsRoutes);

app.use(errorMiddleware);

export default app;
