# Tectonic

Offline writing and LaTeX editor with **Warm**, **Light**, and **Dark** modes, three editing views (**Write**, **Learn**, **Code**), a built-in LaTeX/math renderer, interactive lessons, and a fullscreen **Maximize / Restore** document preview toggle.

## Project Structure

- `src/` — TypeScript + Vite frontend (bundles Tailwind locally; zero external CDNs).
- `src/core/bridge.ts` — Unified platform bridge (Tauri 2 Rust IPC on desktop, Capacitor on Android/iOS, local offline storage on web).
- `src-tauri/` — Native **Tauri 2** desktop backend for **Windows** (`.msi`/`.exe`), **macOS** (`.dmg`), and **Linux** (`.AppImage`/`.deb`).
- `src-tauri/tectonic-core/` — Tested Rust library for atomic workspace persistence, safe project file I/O, local TeX engine detection, and CLI compilation.
- `android/` — **Capacitor Android** project generating installable `.apk` builds.
- `ios/` — **Capacitor iOS** Xcode project for iPhone & iPad.
- `public/manifest.webmanifest` + `public/sw.js` — Offline-installable PWA fallback.
- `.github/workflows/release.yml` — Automated builds for Windows, macOS (Apple Silicon & Intel), iOS, Android, and Linux.

## Quick Commands

```bash
npm install
npm run dev          # Local web dev server
npm run build        # Offline production bundle -> dist/
npm run test:rust    # Run Rust backend unit tests
```

## Building Downloadable Installers

| Platform | Output | Command / Runner |
|---|---|---|
| **Windows** | `.msi`, `.exe` (NSIS) | `npm run tauri:build` on Windows (or `windows-latest` CI) |
| **macOS (Apple Silicon & Intel)** | `.dmg`, `.app` | `npm run tauri:build` on macOS (or `macos-latest` CI) |
| **iOS (iPhone & iPad)** | Xcode project / `.ipa` | `npm run cap:ios` on macOS (requires Xcode signing for device install) |
| **Android** | `.apk` | `npm run cap:sync && cd android && ./gradlew assembleDebug` |
| **Linux** | `.AppImage`, `.deb` | `npm run tauri:build` on Linux |

## Features

- **Write mode** — Visual block editor (headings, paragraphs, lists, math chips, spreadsheet tables, images with inline upload).
- **Learn mode** — Shows live generated LaTeX and concise explanations directly below each block, plus the **Learn** hub with 5 interactive lessons and command reference.
- **Code mode** — Syntax-highlighted LaTeX editor with line numbers, snippet toolbar, and one-click fixes for common errors.
- **Maximize / Restore** — Expand either the document preview (`Maximize` button / `Esc`) or the editor to fill the screen.
- **Themes** — Switch cleanly between **Warm**, **Light**, and **Dark** modes (plus Ivory / Sepia / Night preview paper).
- **Offline Storage** — Plain local workspace persistence with zero accounts or cloud dependency.
