import { Router } from "express";
import { UdnData } from "../models/udn-data"

const router = Router();

router.get("/udn-data", async (_req, res) => {
    const stats = await UdnData.find().sort({ date: -1 }).limit(30);
    res.json(stats);
});

export { router as udnDataRouter };
