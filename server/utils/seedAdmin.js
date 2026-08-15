// Run with: npm run seed --prefix server
// Creates the first Admin account and populates Theme/Sabotage collections.
// Safe to re-run: it skips records that already exist.

import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDB } from "../config/db.js";
import Admin from "../models/Admin.js";
import Theme from "../models/Theme.js";
import Sabotage from "../models/Sabotage.js";
import { THEMES, SABOTAGES } from "./seedData.js";
import mongoose from "mongoose";

async function run() {
  await connectDB();

  const username = process.env.SEED_ADMIN_USERNAME || "admin";
  const password = process.env.SEED_ADMIN_PASSWORD || "change-me-now";

  const existingAdmin = await Admin.findOne({ username });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(password, 10);
    await Admin.create({ username, passwordHash });
    console.log(`[seed] created admin "${username}"`);
  } else {
    console.log(`[seed] admin "${username}" already exists, skipping`);
  }

  for (const t of THEMES) {
    await Theme.updateOne({ code: t.code }, { $setOnInsert: t }, { upsert: true });
  }
  console.log(`[seed] ensured ${THEMES.length} themes`);

  for (const s of SABOTAGES) {
    await Sabotage.updateOne({ code: s.code }, { $setOnInsert: s }, { upsert: true });
  }
  console.log(`[seed] ensured ${SABOTAGES.length} sabotages`);

  await mongoose.disconnect();
  console.log("[seed] done");
}

run().catch((err) => {
  console.error("[seed] failed:", err);
  process.exit(1);
});
