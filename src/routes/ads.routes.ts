import { Router, Request, Response, NextFunction } from "express";
import { AdsData, AdsDataDto } from '../models/ads-data'
import { ItemsQuery, PagedResult } from "../types/pagination";
import { parsePagination } from "../utils/pagination";
import { isValidObjectId } from "mongoose";


const router = Router();
const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 100;


router.get("/", async (
    req: Request<{}, PagedResult<AdsDataDto>, {}, ItemsQuery>,
    res: Response<PagedResult<AdsDataDto>>,
    next: NextFunction) => {
    try {
        const { page, pageSize, offset } = parsePagination(req.query);
        const filter = { isActive: { $ne: false } };
        const [rows, totalItems] = await Promise.all([
            AdsData.find(filter)
                .sort({ itemNo: 1, _id: 1 }) // _id as tie-breaker keeps pages stable
                .skip(offset)
                .limit(pageSize)
                .lean<AdsDataDto[]>(),
            AdsData.countDocuments(filter),
        ]);
        res.json({
            data: rows,
            page,
            pageSize,
            totalItems,
            totalPages: Math.ceil(totalItems / pageSize),
        });
    } catch (err) {
        next(err);
    }
});


router.put("/:id/delete", async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
) => {
    try {
        const { id } = req.params;
        if (!isValidObjectId(id)) {
            return res.status(400).json({ message: "Invalid id" });
        }

        const ad = await AdsData.findByIdAndUpdate(
            id,
            { $set: { isActive: false } },
            { new: true}
        ).lean<AdsDataDto>();

         

        if (!ad) return res.status(404).json({ message: "Not found" });
        res.json(ad);
    } catch (err) {
        next(err)
    }
})

export { router as adsRouter };
