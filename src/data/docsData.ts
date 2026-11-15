import { APP_LINKS } from '../constants/links';

export interface DocArticle {
  id: string;
  title: string;
  category: 'User' | 'Developer' | 'Setup' | 'Workflow';
  content: string;
}

export const DOCS_ARTICLES: DocArticle[] = [
  {
    id: 'user-guide',
    title: 'User Setup & Guide',
    category: 'User',
    content: `# 🖥️ LifeMirror Desktop: User Guide

LifeMirror Desktop turns your raw daily computer activity logs into a serpentine scrollable timeline with continuous focus metrics, distraction defense, and on-demand local AI reflections.

- **GitHub Repository**: [PieApps/lifemirror-desktop](${APP_LINKS.github.repo})
- **Releases**: [Latest Releases & Binaries](${APP_LINKS.github.releases})

---

## 1. Installation

\`\`\`bash
# Clone the repository and run locally
git clone ${APP_LINKS.github.repo}.git
cd lifemirror-desktop
npm install
npm run tauri dev
\`\`\`

---

## 2. Chrome Extension & Browser Reflection

The LifeMirror Chrome extension operates in **dual modes**:
- **Standalone In-Browser Mode**: Works immediately out-of-the-box inside Chrome without requiring the desktop application. Includes a dedicated **Chrome Side Panel** featuring a 24-hour focus rhythm heat-strip, top domain breakdown with animated progress bars, automated page descriptions (\`<meta name="description">\`), smart auto-tags (\`💻 Dev\`, \`📚 Docs\`, \`🎬 Media\`), and a 1-click easy revise popover.
- **Desktop Sync Mode**: Automatically syncs active web browsing sessions, page descriptions, and category tags directly into the local LifeMirror Desktop application via Chrome's secure **Native Messaging API** (stdio pipes, zero open ports).

### Installation Options
- **Official Web Store**: Install directly from the [Chrome Web Store](${APP_LINKS.ecosystem.chromeExtension}). Supported on Chrome, Brave, Edge, Arc, Opera, and Vivaldi.
- **Developer / Unpacked Mode**:
  1. Open Chrome and navigate to \`chrome://extensions/\`.
  2. Enable **Developer Mode** (top right toggle).
  3. Click **Load unpacked** and select \`companion-extension/\`.
  4. (Optional for Desktop sync) Run \`npm run install-host\` to register the native messaging host manifest.

---

## 3. Local AI Processing Modes

LifeMirror Desktop decouples passive focus tracking ($T=0$ in native Rust at <0.01% CPU) from heavy LLM inference:

- **On-Demand Intelligence (Default & Recommended)**:
  - Background forward passes (60s memory sync & 10min idle reflections) are paused.
  - Eliminates laptop fan spin, thermal throttling, and battery drain.
  - Local AI only computes when explicitly summoned: clicking **Reflect with AI**, entering chat queries, or triggering context resumption.
- **Continuous Background Mode**:
  - Automatically runs periodic 60s memory embedding syncs and 10min idle reflections in the background.
  - Features an automated **3-minute boot grace period** so OS startup completes without CPU/GPU contention.
  - Ideal for plugged-in desktop PCs with dedicated GPUs.
- **Fail-Fast Circuit Breaker & Offline Dormancy**:
  - If Ollama is offline or uninstalled, LifeMirror performs a sub-second (600ms) health check and remains completely dormant.
  - Zero background socket retry storms, zero UI freezing, and zero unnecessary battery draw.

---

## 4. Privacy, Domain Exclusion & Physical Erasure

- **Domain Exclusion**: Configure domain rules in Settings to completely suppress tracking on sensitive portals (e.g. banking, healthcare, internal VPNs).
- **Physical Erasure**: Deleting activity records enforces \`PRAGMA secure_delete = ON\` with WAL checkpoint truncation to physically overwrite unallocated disk blocks.
- **Incognito Isolation**: Instantly suspends all database writes and isolates sessions to volatile memory.
`
  },
  {
    id: 'developer-docs',
    title: 'Developer & Architecture Guide',
    category: 'Developer',
    content: `# 🛠️ LifeMirror Desktop: Technical Architecture

LifeMirror Desktop uses a local-first architecture combining Tauri 2.0 (Rust backend), React frontend, and SQLCipher database encryption.

---

## Ingestion vs. Inference Decoupling

LifeMirror separates passive focus tracking from heavy LLM inference:

1. **Passive Ingestion ($T=0$)**:
   - Native OS poller (Wayland, Win32, macOS) queries active window focus every 1 second.
   - Chrome Native Messaging host streams tab transitions over stdin stdio pipe (4-byte length prefix).
   - CPU utilization remains below 0.01% with zero open network sockets.

2. **JIT On-Demand Inference**:
   - Background memory loops are paused when \`ai_processing_mode == "on_demand"\`.
   - Forward passes only run upon explicit user request (*Reflect with AI*, chat prompt).
   - Ollama health checks utilize pooled HTTP clients with a strict **600ms fail-fast timeout** to guarantee immediate dormancy when Ollama is offline.

3. **Atomic Sync Guard**:
   - Background memory flushes use \`static IS_SYNCING: AtomicBool\` to prevent overlapping sync tasks from piling up.

---

## SQLCipher Encrypted Database Schema

\`\`\`sql
-- activity_logs table
CREATE TABLE activity_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  app_name TEXT NOT NULL,
  window_title TEXT NOT NULL,
  start_time TEXT NOT NULL,
  duration INTEGER NOT NULL,
  source TEXT NOT NULL,
  url TEXT,
  icon_url TEXT,
  domain_tag TEXT,
  notes TEXT
);

-- settings table
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
\`\`\`

### Physical Erasure PRAGMAs
When deleting activity records, the database engine enforces:
\`\`\`sql
PRAGMA secure_delete = ON;
PRAGMA wal_checkpoint(TRUNCATE);
\`\`\`

---

## Serpentine S-Curve Bézier Calculus

Cubic Bézier curve segments sweep alternating left and right margins down the page:
$$y = (i + 0.5) \\times \\text{rowHeight}$$
$$x = (i \\pmod 2 == 0) ? \\text{width} \\times 0.875 : \\text{width} \\times 0.125$$
`
  },
  {
    id: 'ollama-setup',
    title: 'Optional Ollama Setup',
    category: 'Setup',
    content: `# 🤖 Local AI Configuration with Ollama

LifeMirror Desktop works 100% standalone. If you choose to enable local LLMs, LifeMirror interfaces via Ollama's HTTP API.

---

## 1. Fast Setup

1. Install and launch [Ollama](https://ollama.com).
2. Pull a recommended model:
   \`\`\`bash
   ollama pull llama3.2
   \`\`\`
3. In LifeMirror Desktop **Settings → Local AI**, verify endpoint (\`http://localhost:11434\`) and model (\`llama3.2\`).

---

## 2. Choosing Your AI Processing Mode

In **Settings → Local AI**, select your preferred mode:

- **On-Demand (Default & Recommended)**:
  - Zero fan noise and all-day battery life.
  - Background memory sync and idle reflection forward passes are paused.
  - Local AI runs strictly when you click **Reflect with AI** or submit chat queries.
- **Continuous Background**:
  - Runs periodic 60s memory syncs and 10min idle reflections.
  - Automatically activates a **3-minute boot grace period** after OS startup.
  - Recommended for desktop PCs with dedicated GPUs.

---

## 3. Fail-Fast Circuit Breaker

If Ollama is stopped, crashed, or uninstalled:
- The sub-second (600ms) health probe fails fast immediately.
- The app enters complete dormancy with **zero socket hangs** and **zero background retry storms**.
- Core tracking, encrypted journals, and S-Curve timelines continue running normally.
`
  },
  {
    id: 'workflow-guide',
    title: 'Workflow & Security Guidelines',
    category: 'Workflow',
    content: `# 📋 Workflow & Verification Protocol

Before committing changes to LifeMirror Desktop, adhere to the strict verification rulebook:

1. **Incognito Rule**: If \`incognito\` setting is \`true\`, skip all database write transactions and clear shared active focus state immediately.
2. **On-Demand Rule**: Ensure \`ai_processing_mode\` defaults to \`"on_demand"\` for fresh installations and existing migrations.
3. **Fail-Fast Rule**: Ollama availability checks must fail within 600ms without background retry storms when offline.
4. **Physical Purge Rule**: Purge routines must execute \`PRAGMA secure_delete = ON\` and WAL truncation while preserving unattached manual notes.
5. **Compilation**: Run \`npm run build\` and \`cargo test --manifest-path src-tauri/Cargo.toml\`.
`
  }
];
