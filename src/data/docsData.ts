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

- **Smart Idle & Passive Window Guard**: Automatically pauses and trims unattended windows (300s general / 900s browser & static file managers) so stepping away from your desk never inflates work hours.
- **Domain Exclusion**: Configure domain rules in Settings to completely suppress tracking on sensitive portals (e.g. banking, healthcare, internal VPNs). Excluded domains are also filtered out of all Living Mirror behavioral insights.
- **Physical Erasure**: Deleting activity records enforces \`PRAGMA secure_delete = ON\` with WAL checkpoint truncation to physically overwrite unallocated disk blocks.
- **Incognito Isolation**: Instantly suspends all database writes and isolates sessions to volatile memory.

---

## 5. Knowledge Vault & Autonomous LLM Wiki

- **100% Local & Obsidian-Compatible**: Stores notes directly in \`~/Documents/LifeMirror Vault/\` using standard Markdown and YAML frontmatter. Open and edit in Obsidian, Logseq, or VS Code with 1 click.
- **3-Tier Periodic Notes Hierarchy**:
  - 🗓️ **Monthly Review** (\`periodic/monthly_YYYY-MM.md\`): Executive synthesis linking strictly to Weekly reviews with zero micro-session noise.
  - 📅 **Weekly Review** (\`periodic/weekly_YYYY-Www.md\`): Summarizes productivity, active hours, and links strictly to 7 Daily reviews.
  - ☀️ **Daily Review** (\`periodic/daily_YYYY-MM-DD.md\`): Summarizes focus and links to curated key work sessions (>2m) with human-readable titles.
- **Executive KPI Dashboard Strips**: Renders high-contrast tiles (Active Time, Top Project, Review Horizon, Coverage) and interactive breadcrumb navigation for instant 1-click drill-up.
- **Session Activity Drawer**: Click any activity block on your timeline to compile deep-work markdown notes, run 1-click AI enrichment, edit inline, or move to \`.trash/\`.
- **Fluid Resizable Sidepanels**: Draggable splitter bars (\`cursor-col-resize\`) let you smoothly adjust sidebar widths with persistent settings.

---

## 6. 1.0 Gold Master: Keyboard Instrument & Proof of Craft

- **🌊 Living S-Curve River Timeline**: The active moment pulses with harmonic dual-wave ripples (\`animate-ping\` / \`animate-pulse\`) and a live \`FLOWING · {duration}\` status badge ticking up second-by-second.
- **🎹 Keyboard Instrument Haptics**: Glide through your day with \`J\` / \`K\`, inspect with \`Space\`, dismiss with \`Escape\`, and toggle the Web Audio acoustic synthesizer with \`⌘M\` (\`[ 🔊 / 🔇 ]\`).
- **🧘 Zen Sanctum (\`⌘D\`)**: Enter a distraction-free, fullscreen flow state with a floating ambient intention HUD capsule.
- **⚡ Universal ⌘K Celestial Spotlight**: Access search, historical episodes, and quick actions from anywhere in the app with keyboard execution.
- **🪞 The Living Mirror & Behavioral Gravity (100% Offline)**: Replaces vanity productivity scores with a clean **Horizon Bar** (\`Build / Lookup / Drift\`) and 14-day pattern cards—surfacing your **Golden Window**, **Craft Bridges** (docs/repos that keep you in flow), **Streak Triggers**, and site **Tipping Points** (computed locally in SQL while respecting excluded domains and after-hours rest).
- **🌅 Morning Prelude & Golden Window Whispers**: Start with clear intention using 1-click presets (\`⚡ Deep Architecture Refactor\`, \`🎨 Design & Polish UI\`, \`🐛 Bug Triage & Hardening\`, \`📝 Writing & Strategy\`) paired with your personal peak focus window.
- **🌅 Evening Epilogue & 🌟 The Friday Afternoon Tapestry**: Golden-hour closure with **Intention vs. Reality** alignment, **Tomorrow's 1% Shift**, and 7-day weekly opus playback reels.
- **📸 Proof of Craft Flow Postcards**: 1-click export of breathtaking 1200x675 2x Retina dark-mode visual artifacts with clipboard copy and PNG download.
- **🛡️ 1-Click Privacy Scalpel**: Instantly exclude domains and scrub logs directly from the Session Drawer header and journey rows.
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

---

## Knowledge Vault Engine (\`vault.rs\`)

- **Safe Path Traversal Protection**: \`sanitize_relative_path\` rejects \`..\` segments, null bytes, and empty inputs. \`resolve_safe_vault_path\` verifies canonicalized target paths strictly reside within the canonical vault root, neutralizing symlink escape vulnerabilities.
- **Progressive Periodic Rollups**: \`compile_period_note\` generates strict 3-tier periodic notes hierarchy (Monthly $\\rightarrow$ Weekly $\\rightarrow$ Daily $\\rightarrow$ Curated Sessions), preventing cognitive fatigue.
- **Scheme Whitelist**: External URLs inside notes are restricted to \`http:\` and \`https:\`. Dangerous URI protocols (\`file:\`, \`javascript:\`) are blocked.
- **Atomic Reference Scrubbing**: \`delete_vault_file\` stages items in \`.trash/\` and scrubs all direct and aliased wikilinks (\`[[target|alias]]\`) across the vault.
`
  },
  {
    id: 'ai-setup',
    title: 'AI Setup (Local or Cloud Opt-In)',
    category: 'Setup',
    content: `# 🤖 AI Configuration (Local-First or Cloud Opt-In)

LifeMirror Desktop is private by default and local-first. You have complete choice over how AI reflects on your productivity:

---

## 1. Choosing Your Setup

- **Option 1: Private (Runs on your computer - Ollama)**:
  - 100% offline. Zero data ever leaves your computer.
  - Requires ~2.0 GB–4.0 GB disk space; best on 16GB+ RAM.
  - Direct 1-click in-app model downloader (\`llama3.2\`) on dashboard.
- **Option 2: Faster (Online Service - Bring Your Own Key)**:
  - 0 MB download size; runs instantly on any laptop.
  - Presets for Groq (high-speed free tier), OpenAI (gpt-4o-mini), and OpenRouter.
  - Gated behind the **Privacy & Data Impact Review** with interactive live payload preview.
- **Option 3: Track without AI (Skip for now)**:
  - Use LifeMirror purely as an offline activity tracker and focus timer.

---

## 2. Choosing Your AI Processing Mode

In **Settings → AI Settings**, select your preferred mode:

- **On-Demand (Default & Recommended)**:
  - Zero fan noise and all-day battery life.
  - Background memory sync and idle reflection forward passes are paused.
  - AI runs strictly when you click **Reflect with AI** or submit chat queries.
- **Continuous Background**:
  - Runs periodic 60s memory syncs and 10min idle reflections.
  - Automatically activates a **3-minute boot grace period** after OS startup.
  - Automatically dormant when Cloud AI is selected to prevent unintended API billing.

---

## 3. Defense-in-Depth Privacy & Circuit Breakers

- **Pre-flight Scrubbing**: Incognito sessions and blacklisted domains are permanently stripped before inference.
- **SSRF Hardened**: Cloud endpoints enforce HTTPS and block cloud metadata (169.254.169.254) and private RFC 1918 subnets.
- **1-Click Key Revocation**: Delete your API key from encrypted storage and revert to offline mode instantly.
- **Fail-Fast Circuit Breaker**: If local Ollama is offline, a 600ms health probe enters dormancy with zero socket hangs or retry storms.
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
  },
  {
    id: 'knowledge-vault',
    title: 'Knowledge Vault & LLM Wiki',
    category: 'User',
    content: `# 📚 Knowledge Vault & Autonomous LLM Wiki

Inspired by Andrej Karpathy's LLM Wiki architecture and Steve Krug's *Don't Make Me Think* design principles, LifeMirror transforms raw computer activity logs into a permanent, interlinked Markdown knowledge base.

---

## 1. Local-First & Obsidian-Native

- **Vault Location**: Stored directly in \`~/Documents/LifeMirror Vault/\` (on Windows: \`C:\\Users\\<User>\\Documents\\LifeMirror Vault\\\`).
- **Standard Markdown**: 100% interoperable with Obsidian, Logseq, Foam, VS Code, or any text editor.
- **Bidirectional Links**: Uses standard \`[[wikilinks]]\` and aliased links (\`[[projects/lifemirror|LifeMirror]]\`).
- **1-Click External Editing**: Click **"Open in Obsidian"** in the top navigation bar to launch the vault or active note in your default editor.

---

## 2. Vault Hierarchy

\`\`\`text
~/Documents/LifeMirror Vault/
├── index.md             # Hub linking all projects, topics, and periodic reviews
├── log.md               # Master chronological activity append log
├── projects/            # Project hubs auto-synced from memory nodes and custom notes
├── topics/              # Concept and research synthesis pages
├── sessions/            # Deep-dive work session notes compiled from timeline events
├── periodic/            # 3-tier hierarchical periodic reviews
└── .trash/              # Safe staging folder for archived or deleted notes
\`\`\`

---

## 3. "Don't Make Me Think" 3-Tier Drill-Down

To prevent cognitive fatigue and information overload:

1. 🗓️ **Monthly Review (\`periodic/monthly_YYYY-MM.md\`)**:
   - Executive synthesis summarizing month-long momentum, top projects, and active focus hours.
   - Links exclusively to the month's **Weekly Reviews** (\`[[periodic/weekly_2026-W47|Week 47]]\`). Zero micro-session clutter.
2. 📅 **Weekly Review (\`periodic/weekly_YYYY-Www.md\`)**:
   - Summarizes weekly accomplishments.
   - Links exclusively to the 7 **Daily Reviews** of that week with duration badges. Offline days are labeled \`*(Offline / Rest)*\`.
3. ☀️ **Daily Review (\`periodic/daily_YYYY-MM-DD.md\`)**:
   - Summarizes daily focus and links to curated key work sessions (>2 minutes) with clean titles:
     \`[[sessions/20261116_0930_backend-refactor|09:30 AM – Backend Refactor (45m)]]\`.

---

## 4. Executive Dashboards & Breadcrumbs

- **Executive KPI Strip**: Standardized high-contrast tiles (Active Time, Top Project, Review Horizon, Coverage) render at the top of every periodic note.
- **Interactive Breadcrumbs**: Clickable navigation (\`> [[index|🏠 Hub]] > [[weekly|Week 47]] > **Day Review**\`) enables instant 1-click drill-up.
- **Native Tables**: Parses markdown tables into modern HTML tables with formatted headers and hover effects.

---

## 5. Timeline Integration & Resizable Sidepanels

- **1-Click Period Note**: In the timeline header, click **"Day Note"**, **"Week Note"**, or **"Month Note"** to compile and view the period's note instantly.
- **Session Drawer**: Click any timeline block to open the slide-out drawer, compile session notes, run 1-click AI enrichment, edit inline, or move notes to \`.trash/\`.
- **Draggable Resizer Bars**: Drag splitter bars (\`cursor-col-resize\`) to customize sidebar widths across the Knowledge Vault explorer (220px–600px), main AI sidepanel (320px–750px), and session drawer (360px–850px). Settings are persisted across sessions.
`
  }
];
