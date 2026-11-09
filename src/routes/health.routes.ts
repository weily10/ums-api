import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).json({
    status: "ok",
    service: "ums-api",
    timestamp: new Date().toISOString(),
  });
});

export { router as healthRouter };
