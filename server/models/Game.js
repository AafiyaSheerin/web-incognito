import mongoose from "mongoose";

const gameSchema = new mongoose.Schema({
  gameCode: { type: String, required: true, unique: true, uppercase: true, trim: true, index: true },
  status: {
    type: String,
    enum: ["WAITING", "ACTIVE", "COMPLETED", "ENDED"],
    default: "WAITING",
  },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true },
  createdAt: { type: Date, default: Date.now },
  startedAt: { type: Date, default: null },
  endedAt: { type: Date, default: null },
});

export default mongoose.model("Game", gameSchema);
