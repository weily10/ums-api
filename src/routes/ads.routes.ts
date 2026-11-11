import { Router } from "express";
import { AdsData } from '../models/ads-data'

const router = Router();

router.get("/", async(_req, res) => {
    const stats = await AdsData.find().sort({ date: -1 }).limit(30).lean();
    console.log('res', res);

    res.json(stats);
});

export { router as adsRouter };
