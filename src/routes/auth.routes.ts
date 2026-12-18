import { Router } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/user";

const router = Router();

router.post("/register", async (req, res, next) => {
  try {
    const { username, password, confirmPassword } = req.body ?? {};

    if (typeof username !== "string" || typeof password !== "string") {
      return res.status(400).json({ message: "Username and password are required" });
    }
    const name = username.trim().toLowerCase();
    if (name.length < 3) {
      return res.status(400).json({ message: "Username must be at least 3 characters" });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: "Password must be at least 8 characters" });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }
    if (await User.exists({ username: name })) {
      return res.status(409).json({ message: "Username already taken" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username: name, passwordHash });

    res.status(201).json({ id: user._id, username: user.username, role: user.role });
  } catch (err: any) {
    if (err?.code === 11000) {
      return res.status(409).json({ message: "Username already taken" });
    }
    next(err);
  }
});

export { router as authRouter };