import mongoose from "mongoose";

const playerSchema = new mongoose.Schema({
  playerName: { type: String, required: true, trim: true, index: true },
  gameId: { type: mongoose.Schema.Types.ObjectId, ref: "Game", required: true, index: true },
  gameCode: { type: String, required: true, uppercase: true, index: true },
  theme: {
    code: { type: String, default: null },
    name: { type: String, default: null },
    description: { type: String, default: null },
    icon: { type: String, default: null },
  },
  sabotage: {
    code: { type: String, default: null },
    title: { type: String, default: null },
    description: { type: String, default: null },
  },
  hasSpun: { type: Boolean, default: false },
  resultLocked: { type: Boolean, default: false },
  joinedAt: { type: Date, default: Date.now },
  spunAt: { type: Date, default: null },
  completedAt: { type: Date, default: null },
});

// A player name must be unique within a single game, but can repeat across games.
playerSchema.index({ gameId: 1, playerName: 1 }, { unique: true });

export default mongoose.model("Player", playerSchema);
