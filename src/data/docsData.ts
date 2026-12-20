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

LifeMirror Desktop turns your daily computer time into a calm, visual timeline with gentle distraction protection and optional private AI summaries.

- **Releases & Installers**: [Download Latest Version](${APP_LINKS.github.releases})
- **Open-Source Repository**: [PieApps/lifemirror-desktop](${APP_LINKS.github.repo})

---

## 1. Quick Installation

1. Download the installer for Windows (.exe), macOS (.dmg), or Linux (.deb / AppImage) from the Downloads section above.
2. Open the app. Your private focus timeline begins automatically—no account, credit card, or setup required.

---

## 2. Browser Companion Extension (Optional)

The LifeMirror Browser Extension works in **two helpful modes**:
- **Standalone in Your Browser**: Works immediately inside Chrome, Brave, Edge, Arc, Opera, or Vivaldi. Gives you a Side Panel with your 24-hour focus rhythm, top sites, and quick tags.
- **Desktop Sync**: Automatically groups visited tabs cleanly into your LifeMirror Desktop timeline—using your browser's built-in local messaging with zero internet uploads.

### Installing the Extension
- Install in one click from the [Chrome Web Store](${APP_LINKS.ecosystem.chromeExtension}).

---

## 3. Choosing Your AI Mode (Optional)

LifeMirror works completely standalone with zero AI. Whenever you want automated summaries, pick the mode that fits your computer:

- **On-Device (Ollama — Default & Recommended)**:
  - Runs 100% offline on your device via Ollama.
  - Stays asleep in the background so your laptop stays quiet and battery-friendly.
  - Only computes when you click **Summarize with AI** or ask a question in **Ask LifeMirror**.
- **Cloud AI (Your Key — Optional)**:
  - Connect Gemini, Groq, OpenAI, or OpenRouter with zero extra downloads.
  - Always shows a **Data Sharing Review** preview of what will be shared first, and automatically strips out incognito sessions and excluded websites.
- **Continuous Background Mode**:
  - Best for plugged-in desktop PCs with dedicated graphics. Waits 3 minutes after startup so your computer boots quickly, then updates summaries automatically.

---

## 4. Privacy, Hidden Sites & Private Pause

- **Smart Break Detection**: Automatically trims unattended desk time so lunch breaks or stepping away never inflate your focus hours.
- **Hidden Websites**: Add banking, healthcare, or personal portals to your exclusion list in Settings—or hide any site in 1 click directly from your timeline.
- **Permanent Erasure**: Anything you delete is overwritten permanently on your drive.
- **Private Pause (Incognito) Mode**: Pauses all recording in one click so nothing is saved to your history.

---

## 5. Local Markdown Notes Folder

- **100% Local & Obsidian-Friendly**: Saves clean Markdown notes in ~/Documents/LifeMirror Vault/ so you can open them in Obsidian, Logseq, or any text editor with one click.
- **3-Tier Periodic Reviews**:
  - 🗓️ **Monthly Review**: Big-picture momentum linking cleanly to your Weekly reviews.
  - 📅 **Weekly Review**: Celebrates your week and links cleanly to your 7 Daily reviews.
  - ☀️ **Daily Review**: Summarizes your day and links to key focus sessions (over 2 minutes).
- **Session Drawer**: Click any block on your timeline to write notes, click **Summarize with AI**, or **Save to Notes**.

---

## 6. Mindful Rituals & Shortcuts

- **🎹 Easy Keyboard Navigation**: Navigate your day with J / K, view details with Space, add a note with R, dismiss with Escape, and toggle sound effects with ⌘M.
- **🧘 Focus Mode (⌘D)**: Full-screen focus view showing only your current goal and timer.
- **⚡ Search & Commands (⌘K)**: Search sessions, notes, and actions in seconds.
- **🌅 Daily Goal & Review**: Start with Today's Goal ("What matters today?") and wrap up with a Daily Review.
- **📸 Shareable Summary Images**: Export clean 1200×675 PNG summary cards of your day, week, or month via **Share Image**.
`
  },
  {
    id: 'developer-docs',
    title: 'Developer & Architecture Guide',
    category: 'Developer',
    content: `# 🛠️ LifeMirror Desktop: Technical Architecture

LifeMirror Desktop uses a local-first architecture combining Tauri 2.0 (Rust backend), React frontend, and SQLCipher database encryption.

---

## Building from Source (Contributors)

\`\`\`bash
git clone ${APP_LINKS.github.repo}.git
cd lifemirror-desktop
npm install
npm run tauri dev
\`\`\`

For unpacked Chrome extension development:
1. Open \`chrome://extensions/\` and enable **Developer Mode**.
2. Click **Load unpacked** and select \`companion-extension/\`.
3. Run \`npm run install-host\` to register the native messaging host manifest.

---

## Ingestion vs. Inference Decoupling

LifeMirror separates passive focus tracking from heavy LLM inference:

1. **Passive Ingestion (T = 0)**:
   - Native OS poller (Wayland, Win32, macOS) queries active window focus every 1 second.
   - Chrome Native Messaging host streams tab transitions over stdin stdio pipe (4-byte length prefix).
   - CPU utilization remains below 0.01% with zero open network sockets.

2. **JIT On-Demand Inference**:
   - Background memory loops are paused when \`ai_processing_mode == "on_demand"\`.
   - Forward passes only run upon explicit user request (**Summarize with AI**, **Ask LifeMirror** chat prompt).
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

## Serpentine S-Curve Bézier Math

Cubic Bézier curve segments sweep alternating left and right margins down the page:
- \`y = (i + 0.5) * rowHeight\`
- \`x = (i % 2 === 0) ? width * 0.875 : width * 0.125\`

---

## Knowledge Vault Engine (\`vault.rs\`)

- **Safe Path Traversal Protection**: \`sanitize_relative_path\` rejects \`..\` segments, null bytes, and empty inputs. \`resolve_safe_vault_path\` verifies canonicalized target paths strictly reside within the canonical vault root, neutralizing symlink escape vulnerabilities.
- **Progressive Periodic Rollups**: \`compile_period_note\` generates strict 3-tier periodic notes hierarchy (Monthly → Weekly → Daily → Curated Sessions), preventing cognitive fatigue.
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

- **Option 1: On-Device (Ollama)**:
  - 100% offline. Zero data ever leaves your computer.
  - Requires ~2.0 GB–4.0 GB disk space; best on 16GB+ RAM.
  - Download models (\`llama3.2\`) directly in-app when prompted.
- **Option 2: Cloud AI (Your Key)**:
  - 0 MB download size; runs instantly on any laptop.
  - Presets for Gemini, Groq (high-speed free tier), OpenAI (gpt-4o-mini), and OpenRouter (Multiple Models).
  - Gated behind the **Data Sharing Review** with a live **Preview of Data Sent**.
- **Option 3: AI Off (Tracking Only)**:
  - Use LifeMirror purely as an offline activity tracker and focus timer.

---

## 2. Choosing Your AI Processing Mode

In **Settings → AI**, select your preferred mode:

- **On-Demand (Default & Recommended)**:
  - Zero fan noise and all-day battery life.
  - Background memory sync and idle reflection forward passes are paused.
  - AI runs strictly when you click **Summarize with AI** or submit chat queries.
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
- **1-Click External Editing**: Click the external-open button in the **Notes** toolbar to launch the active note in Obsidian or your default editor.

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
- **Interactive Breadcrumbs**: Clickable navigation (\`> [[index|🏠 Notes Index]] > [[weekly|Week 47]] > **Day Review**\`) enables instant 1-click drill-up.
- **Native Tables**: Parses markdown tables into modern HTML tables with formatted headers and hover effects.

---

## 5. Timeline Integration & Resizable Sidepanels

- **1-Click Review**: In the timeline header, click **Review** (or **Weekly Review** / **Monthly Review**) to compile and view the period's summary instantly.
- **Session Drawer**: Click any timeline block to open the slide-out drawer, compile session notes, run **Summarize with AI**, edit inline, or **Save to Notes**.
- **Summary Report**: Click **Summary Report** in the Notes sidebar to combine your reviews, projects, and sessions into one Markdown report.
- **Draggable Resizer Bars**: Drag splitter bars (\`cursor-col-resize\`) to customize sidebar widths across the Notes explorer (220px–600px), main AI sidepanel (320px–750px), and session drawer (360px–850px). Settings are persisted across sessions.
`
  }
];
