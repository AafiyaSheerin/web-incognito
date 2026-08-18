import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";
import Theme from "../models/Theme.js";
import Sabotage from "../models/Sabotage.js";
import { THEMES, SABOTAGES } from "./seedData.js";

export async function autoSeed() {
  try {
    const username = process.env.SEED_ADMIN_USERNAME || "admin";
    const password = process.env.SEED_ADMIN_PASSWORD || "change-me-now";

    const existingAdmin = await Admin.findOne({ username });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(password, 10);
      await Admin.create({ username, passwordHash });
      console.log(`[auto-seed] created default admin "${username}"`);
    }

    for (const t of THEMES) {
      await Theme.updateOne({ code: t.code }, { $set: t }, { upsert: true });
    }

    for (const s of SABOTAGES) {
      await Sabotage.updateOne({ code: s.code }, { $set: s }, { upsert: true });
    }

    console.log(`[auto-seed] database verified (${THEMES.length} themes, ${SABOTAGES.length} sabotages)`);
  } catch (err) {
    console.error("[auto-seed] warning: failed to auto-seed:", err.message);
  }
}
