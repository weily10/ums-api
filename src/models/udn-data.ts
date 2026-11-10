
import { Schema, model } from "mongoose";

const udnData = new Schema(
  {
    date: { type: Date, required: true, unique: true },
    activeMembers: { type: Number, default: 0 },        // 有效會員數
    phoneVerifiedCount: { type: Number, default: 0 },   // 手機完成驗證數
    emailVerifiedCount: { type: Number, default: 0 },   // EMAIL 完成驗證數
    dailyNewMembers: { type: Number, default: 0 },      // 每日新增會員數
    udnVisitingMembers: { type: Number, default: 0 },   // UDN 到站會員數
    pageViews: { type: Number, default: 0 },            // 瀏覽量
  },
   { collection: 'udn-data'}
);

export const UdnData = model("UdnData", udnData);