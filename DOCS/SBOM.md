# 📦 League Remixed — Security Bill of Materials (SBOM)

> Tracks all installed dependencies and their security status.
> **Verified** means the package was checked for major vulnerabilities at install time.

---

## Frontend Dependencies (`client/`)

| Package | Version | Date Added | Verified? | Purpose |
|---------|---------|------------|-----------|---------|
| `pixi.js` | ^8.x | 2026-02-18 | ✅ | 2D WebGL renderer (Otters-efx-engine core) |
| `socket.io-client` | ^4.x | 2026-02-18 | ✅ | WebSocket client for multiplayer |
| `howler` | ^2.x | 2026-02-18 | ✅ | Cross-browser audio playback |
| `vite` | ^7.x | 2026-02-18 | ✅ | Build tool & dev server |

## Backend Dependencies (`server/`)

| Package | Version | Date Added | Verified? | Purpose |
|---------|---------|------------|-----------|---------|
| `express` | ^5.x | 2026-02-18 | ✅ | HTTP server framework |
| `socket.io` | ^4.x | 2026-02-18 | ✅ | WebSocket server for multiplayer |
| `nodemon` | ^3.x | 2026-02-18 | ⚠️ | Dev auto-restart (2 high sev in transitive dep `minimatch`, dev-only) |

---

## Audit Status

| Scope | Last Audited | Vulnerabilities |
|-------|-------------|-----------------|
| Client | 2026-02-18 | **0** ✅ |
| Server | 2026-02-18 | **2 high** (dev deps only, `nodemon` → `minimatch`) |

---

*Last Updated: 2026-02-18*
