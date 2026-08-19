import "dotenv/config";
import express from "express";
import cors from "cors";
import http from "http";
import { connectDB } from "./config/db.js";
import { initSocket } from "./sockets/socketHandler.js";
import authRoutes from "./routes/authRoutes.js";
import gameRoutes from "./routes/gameRoutes.js";

import { autoSeed } from "./utils/autoSeed.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

app.get("/", (req, res) => res.status(200).json({ ok: true, message: "WEB INCOGNITO API is alive" }));
app.get("/health", (req, res) => res.status(200).json({ ok: true, service: "web-incognito-api" }));
app.get("/api/health", (req, res) => res.status(200).json({ ok: true, service: "web-incognito-api" }));

app.use("/api/auth", authRoutes);
app.use("/api", gameRoutes);

// Centralized error handler — keeps stack traces out of API responses.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    error: "SERVER_ERROR",
    message: "Something went wrong. Please try again.",
  });
});

const PORT = process.env.PORT || 5000;

async function start() {
  await connectDB();
  await autoSeed();
  const httpServer = http.createServer(app);
  initSocket(httpServer);
  httpServer.listen(PORT, () => {
    console.log(`[server] WEB INCOGNITO API listening on port ${PORT}`);
  });
}

start();
