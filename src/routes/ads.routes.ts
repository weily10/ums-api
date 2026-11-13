import { Router, Request, Response, NextFunction } from "express";
import { AdsData, AdsDataDto } from '../models/ads-data'
import { ItemsQuery, PagedResult } from "../types/pagination";
import { parsePagination } from "../utils/pagination";

const router = Router();
const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 100;


router.get("/", async (
    req: Request<{}, PagedResult<AdsDataDto>, {}, ItemsQuery>,
    res: Response<PagedResult<AdsDataDto>>,
    next: NextFunction) => {
    try {
        const { page, pageSize, offset } = parsePagination(req.query);
        const filter = {};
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


router.put(":id/delete", async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
) => {
 })

export { router as adsRouter };
