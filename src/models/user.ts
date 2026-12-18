import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    username: { type: String, required: true, unique: true, trim: true, lowercase: true, minlength: 3, maxlength: 30 },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["user", "admin", "manager"], default: "user" },
  },
  { collection: "users", timestamps: true }
);

export const User = model("User", userSchema);