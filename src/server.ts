import dotenv from "dotenv";
dotenv.config({ path: [".env.local", ".env"] });

import { app } from "./app";
import { connectDB } from "./config/db";

const port = Number(process.env.PORT) || 3000;

async function start() {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`UMS API is running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

start();
