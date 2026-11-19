
import { Schema, model, InferSchemaType, Types } from "mongoose";

const adsData = new Schema(
    {
        itemNo: { type: Number, required: true, unique: true },                 // 項次
        code: { type: Number, required: true, unique: true },     // 編號
        topicName: { type: String, required: true },              // 主題名稱
        topicTag: { type: String, default: "" },                  // 主題標籤
        matchingAnalysis: { type: String, default: "" },          // 媒合分析
        behaviorAnalysis: { type: String, default: null },        // 行為分析
        device: { type: String, default: "" },                    // 載具
        deliverableImpressions: {                                 // 可投遞曝光數 (Desktop / Mobile)
            desktop: { type: Number, default: 0 },
            mobile: { type: Number, default: null },
        },
        desktopList: { type: String, default: "N/A" },            // 桌機名單
        desktopListStatus: { type: String, default: "N/A" },      // 桌機名單狀態
        mobileList: { type: String, default: "N/A" },             // 手機名單
        mobileListStatus: { type: String, default: "N/A" },       // 手機名單狀態
        createdBy: { type: String, default: "" },                 // 建檔人
        createdAt: { type: Date, default: Date.now },               // 建檔日期
        isActive: { type: Boolean, default: false },             
        actions: { type: Schema.Types.Mixed, default: null },     // 功能
    },
    { collection: 'ads' }
);

export type AdsDataType = InferSchemaType<typeof adsData>;

export type AdsDataDto = AdsDataType & { _id: Types.ObjectId };

export const AdsData = model("AdsData", adsData);