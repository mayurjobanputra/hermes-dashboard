# v0 Prompt — Hermes Agent Dashboard

Build a complete, multi-page dashboard UI for "Hermes Agent Dashboard" — a standalone web app that displays read-only configuration, state, and activity data from an AI agent called Hermes. The dashboard consumes JSON API endpoints and renders them in a clean developer-tool aesthetic.

## Global Layout

- Fixed left sidebar (240px) with navigation links and a theme toggle (dark/light, auto-detect OS preference). Sidebar collapses to a hamburger menu below 768px viewport width.
- Sidebar items (each with an icon): Overview, Config, Environment, Sessions, Memory, Soul, Skills, Cron Jobs.
- Active sidebar item has a highlighted background.
- Main content area to the right of the sidebar with 24px padding.
- Header inside the content area shows the current page title and a "Refresh" button (circular arrow icon).
- Footer: small text "Hermes Agent Dashboard · localhost:8787"
- Use CSS variables for theming. Dark theme: background #0d1117, card bg #161b22, border #30363d, text #e6edf3, muted #8b949e, accent #58a6ff. Light theme: standard light equivalents.
- Font: system-ui stack. Monospace for code/config values.

## Page 1: Overview (landing page)

A grid of summary stat cards (2 columns on desktop, 1 on mobile):

- Card 1: "Model" — shows model name (e.g., "anthropic/claude-opus-4.6") and provider badge (e.g., "openrouter"). Icon: cpu/chip.
- Card 2: "Sessions" — total session count number, subtitle "X active". Icon: message-square.
- Card 3: "Memory" — progress bar showing "1,847 / 2,200 chars", subtitle "84% used". Icon: brain.
- Card 4: "User Profile" — progress bar showing "1,102 / 1,375 chars", subtitle "80% used". Icon: user.
- Card 5: "Skills" — count number (e.g., "47 installed"), subtitle "12 categories". Icon: puzzle-piece.
- Card 6: "Cron Jobs" — count number (e.g., "3 scheduled"), subtitle "1 paused". Icon: clock.
- Card 7: "Terminal" — shows backend type badge (e.g., "local"), subtitle "timeout: 180s". Icon: terminal.
- Card 8: "Data Files" — shows green checkmarks or red X for each file (config.yaml, .env, state.db, MEMORY.md, USER.md, SOUL.md, skills/, cron/jobs.json). Icon: folder.

Below the cards: a "Recent Sessions" section showing the 5 most recent sessions in a compact list (title, model, time ago, message count).

## Page 2: Config

Display Hermes configuration organized as styled cards, one per config section. Each card has:
- A section header (e.g., "Model Configuration", "Terminal", "Compression", "Memory", "Agent Behavior", "Platform Toolsets", "Session Reset", "Streaming", "MCP Servers", "Browser", "Security").
- Key-value pairs rendered as label (muted) + value (normal weight, monospace for strings/numbers).
- Boolean values shown as green/red badges ("enabled" / "disabled").
- Arrays shown as comma-separated badges.
- Objects (like platform_toolsets) shown as nested key-value groups.
- Each card has a small "View YAML" toggle button in the top-right corner that switches to a syntax-highlighted raw YAML code block for that section.

## Page 3: Environment

A list of environment variable entries, each in a row/card:
- Key name in monospace (e.g., "OPENROUTER_API_KEY").
- Value shown as redacted: first 4 characters visible + asterisks (e.g., "sk-oR********"). If not set, show a muted "not set" badge.
- A green dot for "set" keys, gray dot for "not set" keys.
- Group by visual separator or subtle header if the .env file has section comments.

## Page 4: Sessions (list view)

- Search bar at the top with placeholder "Search messages..." (uses FTS5 on the backend).
- Below: a paginated table/list of sessions. Each row shows:
  - Session title (or "Untitled" in muted text)
  - Source platform badge (e.g., "cli", "telegram")
  - Model name
  - Start time (relative, e.g., "2 hours ago")
  - Message count
  - Tool call count
  - Token usage (input + output, compact format like "12.4k / 8.2k")
  - Estimated cost if available (e.g., "$0.03")
- Clicking a session row navigates to the session detail page.
- Pagination controls at the bottom (Previous / Next, showing "1-50 of 234").

## Page 5: Session Detail (separate page)

- Back button/breadcrumb at top: "← Sessions / Session Title"
- Session metadata bar: model, platform, started at, duration, total messages, total tokens, cost.
- Message thread below, styled like a chat:
  - "user" messages: right-aligned or left-aligned with a blue/accent left border.
  - "assistant" messages: left-aligned with a green left border. Content rendered as markdown.
  - "tool" messages: compact, muted background, showing tool_name badge + result content (collapsible if long).
  - "system" messages: muted italic text, collapsible.
  - Each message shows a small timestamp.

## Page 6: Memory

Side-by-side layout (stacks vertically on mobile):
- Left panel: "Agent Memory" header, progress bar (chars used / limit), then the memory entries listed as individual items with a subtle separator between each entry (entries are separated by § in the source file).
- Right panel: "User Profile" header, same layout — progress bar + entries.
- If either file doesn't exist, show an empty state message: "No memory entries yet" with a muted icon.

## Page 7: Soul / Persona

- Single card/panel showing the SOUL.md content rendered as markdown.
- If the file doesn't exist, show empty state: "No persona file configured" with a muted icon.
- Header: "Agent Persona" with a small subtitle showing the file path.

## Page 8: Skills

- Top bar: total skill count badge + a category filter dropdown (e.g., "All", "mlops", "data-science", "creative", "research", etc.).
- Below: a responsive card grid (3 columns desktop, 2 tablet, 1 mobile).
- Each skill card shows:
  - Skill name (bold)
  - Category badge (colored by category)
  - One-line description (truncated with ellipsis if too long)
- Clicking a skill card expands it inline or opens a modal showing the full skill description rendered as markdown.

## Page 9: Cron Jobs

- A table with columns: Name, Schedule, Next Run, State, Delivery Target, Model Override.
- State column uses colored badges: "scheduled" (green), "paused" (yellow), "completed" (gray), "running" (blue pulse).
- Paused/disabled jobs have a slightly muted row background.
- If a job has associated skills, show them as small badges in the row.
- Empty state: "No cron jobs configured" with a clock icon.

## Design Notes

- All data is mock/placeholder — use realistic-looking fake data that matches the Hermes Agent domain (model names like "anthropic/claude-opus-4.6", "google/gemini-3-flash-preview"; platform names like "cli", "telegram", "discord"; skill categories like "mlops", "data-science", "creative", "research", "productivity").
- Every section should have a subtle "Last updated: just now" timestamp in the top-right area.
- Use Lucide icons throughout.
- Cards should have subtle border, slight shadow on hover.
- Loading states: skeleton placeholders for each section.
- Error states: a muted error card with retry button.
- The entire UI should feel like a developer monitoring tool — think Grafana meets GitHub's dark mode, but simpler and more focused.
