import mongoose from "mongoose";

const sabotageSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true }, // e.g. "01"
  title: { type: String, required: true },
  description: { type: String, required: true },
  difficulty: { type: String, enum: ["EASY", "MEDIUM", "HARD"], default: "MEDIUM" },
  active: { type: Boolean, default: true },
});

export default mongoose.model("Sabotage", sabotageSchema);
