# Design Document: Hermes Dashboard

## Overview

Hermes Dashboard is a read-only web application for inspecting a locally running Hermes Agent's configuration, state, and activity. It consists of two parts:

1. A **FastAPI backend** (`app.py`) that reads data files from `~/.hermes/` (or `$HERMES_HOME`) and exposes JSON API endpoints. It also serves the static frontend.
2. A **vanilla HTML/CSS/JS frontend** (`static/`) that renders a single-page application with sidebar navigation, dark/light theme support, and per-section data fetching.

The dashboard binds to `127.0.0.1:8787`, opens all files read-only, redacts API keys before they leave the backend, and requires zero build steps. Dependencies are limited to `fastapi`, `uvicorn`, and `pyyaml`.

The v0-generated Next.js prototype serves as the visual design reference. The actual implementation replicates its layout and component structure using vanilla web technologies.

## Architecture

```mermaid
graph LR
    subgraph Browser
        SPA["SPA (index.html + app.js + style.css)"]
    end

    subgraph "FastAPI (127.0.0.1:8787)"
        StaticMount["/static → static/"]
        RootRoute["GET / → index.html"]
        API["/api/* endpoints"]
    end

    subgraph "~/.hermes/ (read-only)"
        ConfigYAML["config.yaml"]
        EnvFile[".env"]
        SQLite["hermes_state.sqlite (WAL, ro)"]
        MemoryMD["MEMORY.md"]
        UserMD["USER.md"]
        SoulMD["SOUL.md"]
        SkillsDir["skills/*/SKILL.md"]
        CronJSON["cron/jobs.json"]
    end

    SPA -- "fetch /api/*" --> API
    SPA -- "GET /" --> RootRoute
    API -- "read" --> ConfigYAML
    API -- "read" --> EnvFile
    API -- "sqlite3 ro" --> SQLite
    API -- "read" --> MemoryMD
    API -- "read" --> UserMD
    API -- "read" --> SoulMD
    API -- "read" --> SkillsDir
    API -- "read" --> CronJSON
```

### Request Flow

1. Browser loads `GET /` → FastAPI returns `static/index.html`
2. `index.html` loads `style.css` and `app.js` from `/static/`
3. SPA initializes, renders sidebar, navigates to Overview by default
4. Each navigation triggers `fetch("/api/<endpoint>")` → JSON response → DOM render
5. Manual refresh button re-fetches the current section's endpoint

### Key Architectural Decisions

| Decision | Rationale |
|----------|-----------|
| Single `app.py` file | Keeps the backend simple; all endpoints + file readers in one module |
| No caching | Files are read fresh per request to guarantee data freshness (Req 12) |
| SQLite `?mode=ro` | Prevents accidental writes to the state database (Req 11.3) |
| `127.0.0.1` binding | Localhost-only access; non-localhost origins get 403 (Req 11.1, 11.5) |
| Vanilla JS SPA | No build step, no npm; hash-based routing (`#/config`, `#/sessions`, etc.) |
| CSS custom properties for theming | Mirrors the v0 prototype's design token approach; enables dark/light toggle without a framework |

## Components and Interfaces

### Backend Components

#### `app.py` — FastAPI Application

The single backend module. Contains:

- **`hermes_home()`** — Returns `Path(os.environ.get("HERMES_HOME", "~/.hermes")).expanduser()`
- **`read_config()`** — Reads and parses `config.yaml` with `yaml.safe_load()`
- **`read_env()`** — Parses `.env` file, returns list of `{key, value, is_set}` with values redacted
- **`redact(value: str) -> str`** — Returns first 4 chars + `"****"` for non-empty strings; `""` for empty/None
- **`get_db() -> sqlite3.Connection`** — Opens `hermes_state.sqlite` with `?mode=ro&journal_mode=wal` URI
- **`read_markdown(filename: str) -> dict`** — Reads a markdown file, returns `{exists, content, char_count, file_path}`
- **`parse_skills()`** — Walks `skills/` directory, parses YAML frontmatter from each `SKILL.md`
- **`read_cron()`** — Reads and parses `cron/jobs.json`

#### API Endpoints

| Endpoint | Method | Response Shape |
|----------|--------|---------------|
| `/api/status` | GET | `{hermes_home, files: {config_yaml: bool, env: bool, state_db: bool, memory_md: bool, user_md: bool, soul_md: bool, skills_dir: bool, cron_json: bool}}` |
| `/api/config` | GET | `{sections: {model: {...}, terminal: {...}, ...}, raw_yaml: str}` |
| `/api/env` | GET | `{variables: [{key, value, is_set}]}` |
| `/api/sessions` | GET | `{sessions: [...], total: int, limit: int, offset: int}` — supports `?limit=50&offset=0&search=` |
| `/api/sessions/{id}/messages` | GET | `{session: {id, title, model, ...}, messages: [{role, content, timestamp, tool_name}]}` |
| `/api/memory` | GET | `{memory: {exists, content, char_count, char_limit}, user_profile: {exists, content, char_count, char_limit}}` |
| `/api/soul` | GET | `{exists, content, file_path}` |
| `/api/skills` | GET | `{skills: [{name, category, description, path}], total: int, categories: [str]}` |
| `/api/cron` | GET | `{jobs: [{id, name, schedule, next_run, state, target, model, skills, enabled}]}` |

#### CORS & Security Middleware

- A middleware checks the `Origin` header on every request. If present and not `http://127.0.0.1:*` or `http://localhost:*`, returns 403.
- CORS headers set `Access-Control-Allow-Origin` to the request origin only when it matches localhost.

### Frontend Components

#### File Structure

```
static/
├── index.html    # App shell: sidebar, header, main content area, footer
├── style.css     # All styles (CSS custom properties for theming, responsive layout)
└── app.js        # SPA router, API fetching, DOM rendering for each page
```

#### `index.html` — App Shell

- Fixed sidebar (240px) with nav links, Hermes logo, theme toggle at bottom
- Header bar with page title, "Last updated" timestamp, refresh button
- `<main id="content">` container where pages render
- Footer with "Hermes Agent Dashboard · localhost:8787"
- Mobile: sidebar hidden, hamburger menu button in header opens sidebar as overlay
- `<meta name="color-scheme" content="dark light">` for OS-level theme hint

#### `style.css` — Theming & Layout

CSS custom properties mirroring the v0 prototype's design tokens:

```css
:root {
  --bg: #fafafa;
  --fg: #1a1a1a;
  --card: #ffffff;
  --card-fg: #1a1a1a;
  --muted: #f5f5f5;
  --muted-fg: #737373;
  --border: #e5e5e5;
  --primary: #4f6df5;
  --accent: #f0f2fe;
  --radius: 8px;
  /* ... */
}
.dark {
  --bg: #0a0a0f;
  --fg: #ececec;
  --card: #141420;
  --card-fg: #ececec;
  --muted: #1e1e2e;
  --muted-fg: #999;
  --border: #2a2a3a;
  --primary: #6b8aff;
  --accent: #1a1a2e;
}
```

Responsive breakpoints:
- `≥1024px`: sidebar visible, 2-column card grids
- `768px–1023px`: sidebar collapsed to icons or hidden, single-column
- `<768px`: sidebar as overlay sheet, hamburger toggle

#### `app.js` — SPA Logic

Hash-based router mapping:

| Hash | API Call | Renderer |
|------|----------|----------|
| `#/` or `#/overview` | `/api/status` + `/api/sessions?limit=5` | `renderOverview()` |
| `#/config` | `/api/config` | `renderConfig()` |
| `#/environment` | `/api/env` | `renderEnvironment()` |
| `#/sessions` | `/api/sessions` | `renderSessions()` |
| `#/sessions/:id` | `/api/sessions/:id/messages` | `renderSessionDetail()` |
| `#/memory` | `/api/memory` | `renderMemory()` |
| `#/soul` | `/api/soul` | `renderSoul()` |
| `#/skills` | `/api/skills` | `renderSkills()` |
| `#/cron` | `/api/cron` | `renderCron()` |

Each renderer:
1. Shows a loading spinner in `#content`
2. Fetches the API endpoint
3. On success: builds DOM elements and replaces `#content` innerHTML
4. On error: shows an error card with the message
5. Updates the "Last updated" timestamp in the header

Theme management:
- On load, check `localStorage.getItem("theme")`. If `null`, use `prefers-color-scheme` media query.
- Toggle cycles: system → light → dark → system
- Apply by adding/removing `.dark` class on `<html>`

## Data Models

### Backend Data Structures

#### Config Response

```python
# Parsed from config.yaml, returned as-is (dict)
{
    "model": {"default": "anthropic/claude-opus-4.6", "provider": "openrouter", ...},
    "terminal": {"backend": "local", "timeout": 180, ...},
    "compression": {"enabled": True, "threshold": 100000, ...},
    "memory": {"memory_enabled": True, "memory_char_limit": 2200, ...},
    "agent": {"max_turns": 100, "verbose": False, ...},
    "platform_toolsets": {"cli": [...], "telegram": [...], ...},
    "mcp_servers": {"context7": {"command": "npx", ...}, ...},
    "session_reset": {...},
    "streaming": {...},
    "browser": {...},
    "security": {...}
}
```

#### Environment Variable Entry

```python
{
    "key": "OPENROUTER_API_KEY",   # str — variable name
    "value": "sk-o****",            # str — redacted (first 4 chars + ****)
    "is_set": True                  # bool — whether the value is non-empty
}
```

Redaction rule: `value[:4] + "****"` if `len(value) >= 4`, else `value + "****"`. Empty/missing → `is_set: False`, `value: ""`.

#### Session List Item

```python
{
    "id": "sess_abc123",
    "title": "Code Review Assistant",  # nullable
    "platform": "cli",
    "model": "anthropic/claude-opus-4.6",
    "started_at": "2024-01-15T14:32:05",
    "message_count": 24,
    "tool_call_count": 8,
    "input_tokens": 12400,
    "output_tokens": 8200,
    "estimated_cost_usd": 0.03,
    "actual_cost_usd": None  # nullable
}
```

#### Message

```python
{
    "id": "msg_001",
    "role": "user" | "assistant" | "system" | "tool",
    "content": "...",
    "timestamp": "2024-01-15T14:32:10",
    "tool_name": None  # str when role == "tool"
}
```

#### Memory Response

```python
{
    "memory": {
        "exists": True,
        "content": "§ Entry 1\n§ Entry 2\n...",
        "char_count": 1847,
        "char_limit": 2200  # from config.yaml memory.memory_char_limit
    },
    "user_profile": {
        "exists": True,
        "content": "§ Entry 1\n...",
        "char_count": 1102,
        "char_limit": 1375  # from config.yaml memory.user_char_limit
    }
}
```

#### Skill

```python
{
    "name": "code_review",
    "category": "development",       # from parent directory or frontmatter
    "description": "Analyze code...",
    "path": "skills/development/code_review/SKILL.md"
}
```

#### Cron Job

```python
{
    "id": "cron_001",
    "name": "Daily Memory Backup",
    "schedule": "0 0 * * *",
    "schedule_display": "Daily at midnight",  # if present in JSON
    "next_run_at": "2024-01-16T00:00:00",
    "state": "scheduled",  # scheduled | paused | completed | running
    "target": "cli",
    "model": None,          # nullable model override
    "skills": ["memory_export"],
    "enabled": True
}
```

### SQLite Schema (Read-Only)

The backend reads from `hermes_state.sqlite` which has at minimum:

```sql
-- Sessions table
CREATE TABLE sessions (
    id TEXT PRIMARY KEY,
    title TEXT,
    platform TEXT,
    model TEXT,
    started_at TEXT,
    message_count INTEGER DEFAULT 0,
    tool_call_count INTEGER DEFAULT 0,
    input_tokens INTEGER DEFAULT 0,
    output_tokens INTEGER DEFAULT 0,
    estimated_cost_usd REAL,
    actual_cost_usd REAL
);

-- Messages table
CREATE TABLE messages (
    id TEXT PRIMARY KEY,
    session_id TEXT REFERENCES sessions(id),
    role TEXT,
    content TEXT,
    timestamp TEXT,
    tool_name TEXT
);

-- FTS5 virtual table for full-text search on messages
CREATE VIRTUAL TABLE messages_fts USING fts5(content, content=messages, content_rowid=rowid);
```

The backend queries these tables directly. Column names are mapped to the response shapes above. If the actual schema has different column names, the backend adapts with `SELECT ... AS ...` aliases.

### File Formats

#### `.env` Format
```
# LLM Provider
OPENROUTER_API_KEY=sk-or-v1-abc123...
ANTHROPIC_API_KEY=sk-ant-abc123...

# Tool API Keys
TELEGRAM_BOT_TOKEN=7234567890:AAH...
```

Parsed line-by-line: skip lines starting with `#` or empty. Split on first `=`.

#### `MEMORY.md` / `USER.md` Format
```markdown
§ User prefers concise, technical responses with code examples
§ Primary development stack: Python, TypeScript, React
§ Working on a machine learning pipeline project
```

Each entry is delimited by `§`. The backend returns the raw content; the frontend can split on `§` for individual entry display.

#### `SKILL.md` Format
```yaml
---
name: code_review
category: development
description: Analyze code for bugs, security issues, and style improvements
---
# Code Review Skill

Detailed documentation here...
```

YAML frontmatter between `---` delimiters is parsed for metadata. The markdown body is available but not required for the skills list view.



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Config parsing preserves all sections

*For any* valid YAML config file with N top-level keys, parsing it via `read_config()` and serializing the result to JSON should produce a dict containing exactly those N top-level keys, each with their nested values intact.

**Validates: Requirements 2.1**

### Property 2: Env file parsing extracts all key-value pairs

*For any* valid `.env` file containing N non-comment, non-empty lines with `KEY=VALUE` format, parsing it via `read_env()` should return exactly N entries, each with the correct `key` and `is_set` status.

**Validates: Requirements 3.1**

### Property 3: API key redaction safety

*For any* string value of length ≥ 1, `redact(value)` should return a string where at most the first 4 characters match the original, and the remainder is replaced with asterisks. Furthermore, *for any* `.env` file content, the `/api/env` response body should never contain any original value that is longer than 4 characters.

**Validates: Requirements 3.2, 3.5, 11.2**

### Property 4: Sessions ordered by started_at descending

*For any* set of session records in the database, the `/api/sessions` endpoint should return them in strictly non-increasing order of `started_at` timestamps.

**Validates: Requirements 4.1**

### Property 5: Messages ordered by timestamp ascending

*For any* session with N messages, the `/api/sessions/{id}/messages` endpoint should return all N messages in strictly non-decreasing order of `timestamp`.

**Validates: Requirements 4.3**

### Property 6: Session limit parameter caps results

*For any* positive integer L passed as the `limit` query parameter, the `/api/sessions` response should contain at most L session records, regardless of how many sessions exist in the database.

**Validates: Requirements 4.6**

### Property 7: FTS search returns matching sessions

*For any* message content string S stored in the database, searching with a substring of S via the `search` query parameter should return a result set that includes the session containing that message.

**Validates: Requirements 4.7**

### Property 8: Markdown file content round-trip with accurate character count

*For any* markdown file (MEMORY.md, USER.md, or SOUL.md) with content C, the corresponding API endpoint should return `content` equal to C and `char_count` equal to `len(C)`.

**Validates: Requirements 5.1, 5.2, 5.3, 5.4, 6.1**

### Property 9: Skills discovery and frontmatter parsing

*For any* skills directory tree containing N `SKILL.md` files each with valid YAML frontmatter specifying `name`, `description`, and `category`, the `/api/skills` endpoint should return exactly N skills, each with the correct `name`, `description`, and `category` fields, and `total` equal to N.

**Validates: Requirements 7.1, 7.2, 7.3, 7.5**

### Property 10: Skill category extraction from directory path

*For any* skill located at `skills/<category>/<skill_name>/SKILL.md` where the frontmatter does not specify a category, the returned skill's `category` field should equal the parent directory name `<category>`.

**Validates: Requirements 7.4**

### Property 11: Cron JSON round-trip

*For any* valid `cron/jobs.json` file containing N job objects, the `/api/cron` endpoint should return exactly N jobs, each preserving the `id`, `name`, `schedule`, `state`, and `enabled` fields from the source JSON.

**Validates: Requirements 8.1, 8.2**

### Property 12: Non-localhost origin rejection

*For any* HTTP request with an `Origin` header that is not `http://127.0.0.1:*` or `http://localhost:*`, the backend should respond with HTTP 403 status code.

**Validates: Requirements 9.10, 11.5**

### Property 13: Data freshness — no stale caching

*For any* data file (config.yaml, .env, MEMORY.md, etc.), if the file content is modified between two consecutive API requests to the corresponding endpoint, the second response should reflect the updated content.

**Validates: Requirements 12.2**

## Error Handling

### Backend Error Handling

| Scenario | Behavior |
|----------|----------|
| `config.yaml` missing | `/api/config` returns `{"error": "config.yaml not found", "path": "..."}` with HTTP 404 |
| `.env` missing | `/api/env` returns `{"variables": [], "warning": "No .env file found"}` with HTTP 200 |
| `hermes_state.sqlite` missing | `/api/sessions` returns `{"sessions": [], "total": 0, "warning": "Database not found"}` with HTTP 200 |
| `MEMORY.md` / `USER.md` missing | Respective field returns `{"exists": false, "content": "", "char_count": 0, "char_limit": ...}` |
| `SOUL.md` missing | `/api/soul` returns `{"exists": false, "content": "", "file_path": "..."}` |
| `skills/` missing or empty | `/api/skills` returns `{"skills": [], "total": 0, "categories": []}` |
| `cron/jobs.json` missing | `/api/cron` returns `{"jobs": [], "warning": "No cron jobs file found"}` |
| SQLite query error | Return `{"error": "Database query failed", "detail": "..."}` with HTTP 500 |
| YAML parse error | Return `{"error": "Failed to parse config.yaml", "detail": "..."}` with HTTP 500 |
| Invalid session ID | `/api/sessions/{id}/messages` returns `{"error": "Session not found"}` with HTTP 404 |
| Non-localhost origin | Return HTTP 403 with `{"error": "Forbidden: localhost only"}` |

### Frontend Error Handling

- Each page renderer wraps its `fetch()` in a try/catch
- On HTTP error (non-2xx): display an error card in the content area with the error message from the JSON response
- On network error: display "Unable to connect to backend. Is the server running on localhost:8787?"
- Errors are scoped to the current section — other sections remain navigable
- No global crash handler needed; each section is independently rendered

### Graceful Degradation

The overview page aggregates data from multiple endpoints. If any individual endpoint fails:
- The corresponding stat card shows "unavailable" instead of data
- Other stat cards continue to display normally
- The recent sessions list shows "unable to load" if the sessions endpoint fails

## Testing Strategy

### Dual Testing Approach

Testing uses both unit tests and property-based tests for comprehensive coverage:

- **Unit tests** (pytest): Verify specific examples, edge cases, error conditions, and integration points
- **Property-based tests** (Hypothesis): Verify universal properties across randomly generated inputs

Both are complementary — unit tests catch concrete bugs with known inputs, property tests verify general correctness across the input space.

### Property-Based Testing Configuration

- **Library**: [Hypothesis](https://hypothesis.readthedocs.io/) for Python
- **Minimum iterations**: 100 per property test (via `@settings(max_examples=100)`)
- **Tag format**: Each test is annotated with a comment: `# Feature: hermes-dashboard, Property {N}: {title}`
- **Each correctness property maps to exactly one Hypothesis test function**

### Test Organization

```
tests/
├── test_redaction.py        # Property 3: redaction safety
├── test_config.py           # Property 1: config parsing
├── test_env.py              # Property 2: env parsing
├── test_sessions.py         # Properties 4, 5, 6, 7: session ordering, limit, search
├── test_markdown.py         # Property 8: markdown round-trip + char count
├── test_skills.py           # Properties 9, 10: skills discovery + category extraction
├── test_cron.py             # Property 11: cron JSON round-trip
├── test_security.py         # Property 12: origin rejection
├── test_freshness.py        # Property 13: no stale caching
└── test_endpoints.py        # Unit tests: endpoint existence, error responses, edge cases
```

### Unit Test Coverage

Unit tests focus on:
- **Endpoint existence**: Each `/api/*` route returns 200 with expected JSON shape (Req 9.1–9.9)
- **Edge cases**: Missing files return appropriate warnings/empty responses (Req 2.10, 3.6, 4.8, 5.5, 5.6, 6.3, 7.6, 8.6)
- **Specific examples**: Config sections display correct fields (Req 2.2–2.9), cost display (Req 4.5), model override display (Req 8.3)
- **Error conditions**: Invalid session ID → 404, malformed YAML → 500, SQLite errors → 500

### Property Test Coverage

Each correctness property (1–13) is implemented as a single Hypothesis test:

| Property | Test | Strategy |
|----------|------|----------|
| 1 | `test_config_preserves_sections` | Generate random YAML dicts, write to temp file, verify parse output |
| 2 | `test_env_parsing_completeness` | Generate random KEY=VALUE lines, verify all keys extracted |
| 3 | `test_redaction_never_leaks` | Generate random strings, verify redact output + endpoint response |
| 4 | `test_sessions_descending_order` | Insert random sessions with random timestamps, verify order |
| 5 | `test_messages_ascending_order` | Insert random messages with random timestamps, verify order |
| 6 | `test_limit_caps_results` | Insert N sessions, request with limit L < N, verify len ≤ L |
| 7 | `test_fts_search_finds_matches` | Insert messages with random content, search for substrings |
| 8 | `test_markdown_roundtrip` | Generate random markdown content, write to temp file, verify API returns exact content + correct char_count |
| 9 | `test_skills_discovery` | Create random skill directories with YAML frontmatter, verify all found |
| 10 | `test_category_from_path` | Create skills at `skills/<cat>/<name>/SKILL.md`, verify category |
| 11 | `test_cron_roundtrip` | Generate random job JSON arrays, verify all fields preserved |
| 12 | `test_non_localhost_rejected` | Generate random non-localhost origin strings, verify 403 |
| 13 | `test_file_changes_reflected` | Write file, request, modify file, request again, verify different |

### Test Infrastructure

- Tests use `pytest` with `httpx.AsyncClient` (or `TestClient` from FastAPI) for endpoint testing
- Temporary directories (`tmp_path` fixture) simulate `~/.hermes/` with controlled file contents
- `HERMES_HOME` env var is overridden to point to the temp directory during tests
- SQLite test databases are created in-memory or in temp directories with the expected schema
