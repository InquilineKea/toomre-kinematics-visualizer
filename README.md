# Toomre Kinematics Visualizer

A scientific visualization tool for stellar kinematics, plotting stars on a **Toomre Diagram** (`V` vs `√(U² + W²)`). Supports fetching representative datasets for the Local Neighborhood, Pleiades, Nyx stream, Omega Centauri, Halo streams, Cygnus, Auriga, Radcliffe Wave, Cygnus Rift, and famous named stars via Gemini AI.

Ported from a Google AI Studio applet archive (`2026-01-31`) stored in Google Drive (`My Drive / Google AI Studio`).

## Local Setup

```bash
npm install
cp .env.example .env.local
# Add your GEMINI_API_KEY to .env.local
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Notes

- Requires a `GEMINI_API_KEY` in `.env.local` for live AI-powered dataset loading (`gemini-3-flash-preview` via `@google/genai`).
- Keep API keys out of version control (`.env.local` is gitignored).
