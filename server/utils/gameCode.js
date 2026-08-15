import Game from "../models/Game.js";

const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // no 0/O/1/I to avoid confusion

function randomSegment(length = 4) {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
  }
  return out;
}

// Generates a unique code like "WBI-4F9K", retrying on the rare collision.
export async function generateGameCode() {
  for (let attempt = 0; attempt < 10; attempt++) {
    const code = `WBI-${randomSegment(4)}`;
    const exists = await Game.findOne({ gameCode: code }).lean();
    if (!exists) return code;
  }
  throw new Error("Could not generate a unique game code, please retry.");
}
