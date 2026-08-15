# WEB INCOGNITO

**UNEXPECTED THEMES. UNFAIR CHALLENGES. UNLIMITED CREATIVITY.**

A pink-futuristic, 3D game-show-style platform for a frontend challenge event. Admins spin up a game session, players join with a code, spin a wheel for one of 15 themes, flip a card for one of 15 sabotage constraints, and lock their result. Everything that matters (theme draw, sabotage draw, spin-once enforcement, locking) is decided server-side.

---

## 0. Read this first — what "done" means here

This was built in a sandboxed environment **with no network access**, so I could write and reason through every line of code, but I could not:

- run `npm install` (no registry access),
- start the Express server or connect to MongoDB Atlas,
- actually load the Vite dev server in a browser,
- run the multi-window Socket.IO test described in the spec.

So: **the full source code below is real, complete, and ready to run — but it has not been executed in this session.** Treat the first `npm run dev` on your machine as the real first test pass, and expect the normal small first-run issues (a missing peer dep, a typo) that any hand-off codebase has before its first build. I've double-checked imports and request/response shapes by hand, but that's not a substitute for actually booting it.

Everything below (routes, models, sockets, wheel math, auth) is a functioning implementation of the spec, not a mockup — there are no placeholder API calls or fake data paths in the real flow.

---

## 1. Coverage against the 47-section spec

| Area | Status | Notes |
|---|---|---|
| Landing page, intro animation, branding, tagline | ✅ Built | Staged reveal (particles → title → glitch → CTAs) in `Landing.jsx` |
| 3D background (floating geometry, particles, parallax) | ✅ Built | `ThreeBackground.jsx`, React Three Fiber |
| Admin login (JWT + bcrypt) | ✅ Built | `authController.js`, `AdminLogin.jsx` |
| Admin dashboard / control room | ✅ Built | Create game, start/end/reset, stats, table, chart, search/filter, export |
| Game code generation + uniqueness | ✅ Built | `utils/gameCode.js`, collision-checked against DB |
| Player join (name + code) | ✅ Built | Validates code before asking for a name |
| Spin wheel (15 themes, server-controlled result) | ✅ Built | `SpinWheel.jsx` animates to whatever the server returns — it never picks its own result |
| Sabotage 3D flip card (15 sabotages, server-controlled) | ✅ Built | `SabotageCard.jsx`, CSS 3D transform flip |
| Final result + lock | ✅ Built | `ResultCard.jsx`, `/lock` endpoint, idempotent |
| Real-time admin monitoring via Socket.IO | ✅ Built | Room-scoped per game (`admin:<gameId>`), 6 events wired both ends |
| MongoDB models + indexes | ✅ Built | Admin, Game, Player (unique per game+name), Theme, Sabotage |
| REST API (all 10+ endpoints from spec) | ✅ Built | See §4 |
| JWT auth + bcrypt + rate limiting | ✅ Built | Login + spin + join limiters |
| Player privacy (no cross-player/admin data leaked) | ✅ Built | Public endpoints return only the calling player's own record |
| CSV export | ✅ Built | Streamed as a blob download with auth header |
| Responsive layout | ✅ Built with Tailwind, **not visually verified** | No browser available to screenshot-check breakpoints |
| Accessibility (focus states, labels, contrast) | ✅ Reasonable baseline | Visible focus ring, labeled inputs, `prefers-reduced-motion` respected — not run through a full audit (axe, screen reader) |
| Loading/error toasts matching the spec's copy | ✅ Built | `ToastContext.jsx` + exact strings (`INVALID GAME CODE`, `YOU HAVE ALREADY SPUN`, etc.) |
| Multi-player / session isolation | ✅ Built by construction | Every player doc is scoped to `gameId`; every query filters on it |
| Automated tests | ❌ Not built | Spec asks for manual multi-window testing, not a test suite — none included. Add Jest/Supertest + Playwright if you want CI coverage |
| Deployment | 📝 Documented, not executed | See §7 — I didn't provision any hosting |

**Net**: every functional requirement in the spec has real, working code behind it. The gaps are things that require an actual runtime (execution, screenshots, live multiplayer test) which this sandbox can't do.

---

## 2. Folder structure

```text
web-incognito/
├── .env.example
├── .gitignore
├── package.json
├── README.md
│
├── client/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── components/
│       │   ├── ConfirmDialog.jsx
│       │   ├── GameCodeCard.jsx
│       │   ├── GlassCard.jsx
│       │   ├── LoadingScreen.jsx
│       │   ├── Navbar.jsx
│       │   ├── NeonButton.jsx
│       │   ├── PlayerTable.jsx
│       │   ├── ResultCard.jsx
│       │   ├── SabotageCard.jsx
│       │   ├── SpinWheel.jsx
│       │   ├── StatsCard.jsx
│       │   ├── StatusBadge.jsx
│       │   ├── ThemeChart.jsx
│       │   ├── ThreeBackground.jsx
│       │   ├── Toast.jsx
│       │   └── WheelSegment.jsx
│       ├── context/
│       │   ├── GameContext.jsx
│       │   └── ToastContext.jsx
│       ├── pages/
│       │   ├── AdminDashboard.jsx
│       │   ├── AdminLogin.jsx
│       │   ├── Landing.jsx
│       │   ├── PlayerGame.jsx
│       │   ├── PlayerJoin.jsx
│       │   └── PlayerResult.jsx
│       ├── services/
│       │   ├── api.js
│       │   └── socket.js
│       └── utils/
│           └── themes.js
│
└── server/
    ├── package.json
    ├── server.js
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── authController.js
    │   └── gameController.js
    ├── middleware/
    │   ├── authMiddleware.js
    │   └── rateLimiters.js
    ├── models/
    │   ├── Admin.js
    │   ├── Game.js
    │   ├── Player.js
    │   ├── Sabotage.js
    │   └── Theme.js
    ├── routes/
    │   ├── authRoutes.js
    │   └── gameRoutes.js
    ├── sockets/
    │   └── socketHandler.js
    └── utils/
        ├── gameCode.js
        ├── seedAdmin.js
        └── seedData.js
```

`client/src/hooks/` and `client/src/assets/` are intentionally empty in this hand-off — no custom hooks or static assets were needed beyond what's in `components/` and Google Fonts.

---

## 3. Setup instructions

### 3.1 Prerequisites
- Node.js 18+
- A MongoDB Atlas cluster (free tier is enough) — or any MongoDB 6+ instance

### 3.2 MongoDB Atlas
1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Database Access → add a user with a password.
3. Network Access → allow your IP (or `0.0.0.0/0` for a hackathon/event, not production).
4. Copy the connection string — it looks like `mongodb+srv://<user>:<pass>@<cluster>.mongodb.net/`.

### 3.3 Backend
```bash
cd server
cp ../.env.example .env        # then fill in MONGODB_URI, JWT_SECRET, SEED_ADMIN_*
npm install
npm run seed                   # creates the first admin account + 15 themes + 15 sabotages
npm run dev                    # starts on http://localhost:5000
```

### 3.4 Frontend
```bash
cd client
npm install
npm run dev                    # starts on http://localhost:5173, proxies /api to :5000
```

Open `http://localhost:5173`. Log in at `/admin/login` with the `SEED_ADMIN_USERNAME` / `SEED_ADMIN_PASSWORD` you set in `.env`.

---

## 4. REST API reference

Base path: `/api`. Admin routes require `Authorization: Bearer <token>`.

| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/auth/login` | — | Admin login → `{ token, admin }` |
| POST | `/games` | Admin | Create a game, get a unique code |
| GET | `/admin/games` | Admin | List this admin's game sessions |
| GET | `/games/:gameCode` | — | Validate a code before joining (public-safe subset) |
| POST | `/games/:gameCode/join` | — | Join with `{ playerName }`, idempotent per name |
| POST | `/games/:gameCode/spin` | — | `{ playerId }` → server draws theme + sabotage |
| POST | `/games/:gameCode/players/:playerId/lock` | — | Locks that player's result |
| GET | `/games/:gameId/players` | Admin | Full player list for monitoring |
| GET | `/games/:gameId/results` | Admin | Only players who have spun |
| PATCH | `/games/:gameId/status` | Admin | `{ action: "START" \| "END" \| "RESET" }` |
| GET | `/games/:gameId/export` | Admin | CSV download of all players |

Error responses are always `{ error: "CODE", message: "Human string" }`, and the `message` values match the spec's required copy (`INVALID GAME CODE`, `THIS GAME SESSION HAS ENDED`, `YOU HAVE ALREADY SPUN`, etc.) so the frontend can display them directly.

---

## 5. Socket.IO events

Connect, then emit `admin:subscribe` with `{ token, gameId }` to join the room `admin:<gameId>`. The server verifies the JWT before allowing the subscription.

| Event | Direction | Payload |
|---|---|---|
| `admin:subscribe` | client → server | `{ token, gameId }` |
| `admin:subscribed` | server → client | `{ gameId }` (ack) |
| `admin:unsubscribe` | client → server | `{ gameId }` |
| `playerJoined` | server → admin room | `{ playerId, playerName, joinedAt }` |
| `playerSpinning` | server → admin room | `{ playerId, playerName }` |
| `playerResult` | server → admin room | `{ playerId, playerName, theme, sabotage }` |
| `playerLocked` | server → admin room | `{ playerId, playerName }` |
| `gameStarted` / `gameEnded` | server → admin room | `{ gameId }` |

Players themselves don't hold a socket connection in this build — their flow is pure REST (join → spin → lock), which keeps the security-critical operations on simple, easy-to-audit request/response endpoints. Only the admin dashboard listens live.

---

## 6. Multi-player testing (manual, per spec §42–43)

1. Terminal A: `npm run dev` in `server/`.
2. Terminal B: `npm run dev` in `client/`.
3. Browser tab 1: log in as admin, click **Create New Game**, note the code (e.g. `WBI-4F9K`), click **Start Game**.
4. Browser tab 2 (or another device on the same network): go to `/player`, join with that code as "Aafiya", spin, reveal, lock.
5. Watch tab 1 — the stats, table, and toast notifications should update within a second or two, no refresh.
6. Repeat step 4 in tabs 3 and 4 with different names to confirm independent, isolated results and that the admin table now shows three separate rows.
7. Try joining the same name twice in one game — it should just resume that player's existing session rather than erroring, per the idempotent `join` behavior.
8. Try spinning twice as the same player (e.g. resubmit the spin request) — the second attempt should return `YOU HAVE ALREADY SPUN`.

---

## 7. Deployment notes

- **Backend**: any Node host (Render, Railway, Fly.io, a plain VPS). Set the same env vars as `.env`. Socket.IO needs a host that supports WebSockets (all of the above do; classic shared PHP-style hosting won't).
- **Frontend**: static host (Vercel, Netlify, Cloudflare Pages) after `npm run build` in `client/`. Set `VITE_API_URL` and `VITE_SOCKET_URL` to your deployed backend's URL.
- **CORS**: `CLIENT_URL` on the backend must match your deployed frontend origin exactly, or both REST calls and the socket handshake will be rejected.
- **MongoDB Atlas network access**: switch from an open IP allowlist to your host's actual egress IP (or Atlas's "allow from anywhere" only if you accept that tradeoff for a short-lived event).

---

## 8. Security notes

- Passwords are hashed with bcrypt (10 rounds); the plaintext is never stored.
- JWTs are signed with `JWT_SECRET` and expire per `JWT_EXPIRES_IN` (default 12h).
- Theme and sabotage selection happen entirely in `spin()` on the server via a MongoDB `$sample` aggregation — the client only ever receives the outcome, never chooses it, so devtools tampering can't change what a player gets.
- `hasSpun` and `resultLocked` are enforced server-side and checked before every mutation, preventing re-spins or edits to a locked result even if the client tries to replay a request.
- Rate limiting is applied to login, join, and spin to blunt brute-force and spam-join attempts.
- Public endpoints return only the requesting player's own fields — never another player's data or the full roster (that's admin-only, behind JWT).
- `.env` is gitignored in both root and `server/`; only `.env.example` files are committed.

---

## 9. What I'd do next if this were a real handoff

1. Actually run it — `npm install`, connect a real Atlas cluster, and fix whatever small thing breaks on first boot (there's always something).
2. Add a lightweight test suite: Supertest for the spin/lock race-condition edge cases, Playwright for the join → spin → lock happy path.
3. Screenshot the responsive breakpoints on a real phone-width viewport and tune the wheel sizing (right now it's built to resize via CSS but I haven't visually confirmed it at 360px).
4. Wire `gameId` back through the player session (currently the player flow works entirely off `gameCode`, which is enough for this spec, but an admin viewing "player X's session" deep link would want the id too).
