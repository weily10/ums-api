import cors from "cors";
import express from "express";
import helmet from "helmet";
import { errorHandler } from "./middleware/error-handler";
import { notFoundHandler } from "./middleware/not-found";
import { healthRouter } from "./routes/health.routes";
import { udnDataRouter } from "./routes/udn-data.routes";
import { adsRouter } from "./routes/ads.routes"
import { authRouter } from "./routes/auth.routes"



const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    name: "UMS API",
    version: "1.0.0",
    message: "UMS REST API is running",
  });
});

app.use("/api/health", healthRouter);
app.use("/api/udn-data", udnDataRouter);
app.use("/api/ads-data", adsRouter);
app.use("/api/auth", authRouter);


app.use(notFoundHandler);
app.use(errorHandler);

export { app };
