# Requirements Document

## Introduction

Hermes Dashboard is a standalone web application that provides a read-only visual interface for inspecting the configuration, state, and activity of a locally running Hermes Agent instance. The dashboard runs on the same machine as Hermes and reads its data files directly from `~/.hermes/`. It is a separate project (not embedded in the Hermes repo) with a Python backend (FastAPI) serving a static frontend, launched via a single command on localhost.

## Glossary

- **Dashboard**: The standalone web application comprising a Python backend and static HTML/JS frontend
- **Backend**: A FastAPI Python server that reads Hermes data files and exposes JSON API endpoints
- **Frontend**: A static HTML/JavaScript single-page application served by the Backend that renders Hermes state
- **Hermes_Home**: The `~/.hermes/` directory where the Hermes Agent stores all configuration and state files
- **Config_File**: The YAML configuration file at `~/.hermes/config.yaml` containing model, provider, toolset, memory, compression, skills, session reset, streaming, security, browser, agent, and MCP server settings
- **Env_File**: The `.env` file at `~/.hermes/.env` containing API keys and secrets
- **State_DB**: The SQLite database at `~/.hermes/state.db` (WAL mode, FTS5) containing sessions, messages, memory, and user profile data
- **Memory_File**: The markdown file at `~/.hermes/MEMORY.md` containing the agent's persistent memory entries
- **User_File**: The markdown file at `~/.hermes/USER.md` containing the user profile entries
- **Soul_File**: The markdown file at `~/.hermes/SOUL.md` containing the agent's personality/persona definition
- **Skills_Dir**: The `~/.hermes/skills/` directory containing skill subdirectories, each with a `SKILL.md` file with YAML frontmatter
- **Cron_File**: The JSON file at `~/.hermes/cron/jobs.json` containing scheduled job definitions
- **API_Key**: A secret credential stored in the Env_File that must be redacted before display

## Requirements

### Requirement 1: Project Structure and Launch

**User Story:** As a developer, I want to launch the Hermes Dashboard with a single command, so that I can quickly inspect my Hermes Agent setup without complex installation.

#### Acceptance Criteria

1. THE Dashboard SHALL be a standalone project in its own directory, independent of the Hermes Agent repository
2. THE Backend SHALL be a FastAPI Python application that serves both the API endpoints and the static Frontend files
3. WHEN the user runs `python app.py` or `uvicorn app:app`, THE Backend SHALL start an HTTP server on `127.0.0.1:8787`
4. WHEN the Backend starts, THE Dashboard SHALL serve the Frontend at the root URL path `/`
5. THE Dashboard SHALL require only Python standard library packages plus `fastapi`, `uvicorn`, and `pyyaml` as dependencies
6. THE Dashboard SHALL include a `requirements.txt` file listing all Python dependencies

### Requirement 2: Configuration Display

**User Story:** As a developer, I want to see all my Hermes configuration settings in one place, so that I can verify my setup without reading YAML files manually.

#### Acceptance Criteria

1. WHEN the Frontend loads, THE Dashboard SHALL display the full parsed contents of the Config_File organized by section (model, terminal, compression, memory, skills, agent, session_reset, streaming, browser, security)
2. WHEN the Config_File contains a `model.default` field, THE Dashboard SHALL display the default model name prominently
3. WHEN the Config_File contains a `model.provider` field, THE Dashboard SHALL display the inference provider name alongside the model
4. WHEN the Config_File contains a `terminal` section, THE Dashboard SHALL display the terminal backend type, working directory, and timeout settings
5. WHEN the Config_File contains a `compression` section, THE Dashboard SHALL display the compression enabled state, threshold, target_ratio, protect_last_n, and summary_model
6. WHEN the Config_File contains a `memory` section, THE Dashboard SHALL display the memory_enabled state, user_profile_enabled state, memory_char_limit, and user_char_limit values
7. WHEN the Config_File contains an `agent` section, THE Dashboard SHALL display max_turns, verbose state, and reasoning_effort level
8. WHEN the Config_File contains a `platform_toolsets` section, THE Dashboard SHALL display each platform and its assigned toolset list
9. WHEN the Config_File contains an `mcp_servers` section, THE Dashboard SHALL display each MCP server name and its connection type (command-based or URL-based)
10. IF the Config_File does not exist at the expected path, THEN THE Backend SHALL return an error response with a descriptive message indicating the file was not found

### Requirement 3: Environment Variables Display

**User Story:** As a developer, I want to see which API keys and environment variables are configured, so that I can verify my integrations are set up without exposing secrets.

#### Acceptance Criteria

1. WHEN the Env_File exists, THE Backend SHALL parse all key-value pairs from the Env_File
2. THE Backend SHALL redact all API_Key values by replacing characters after the first 4 with asterisks (e.g., `sk-o****`)
3. WHEN an API_Key value is empty or unset, THE Dashboard SHALL display the key name with a "not set" indicator
4. THE Dashboard SHALL group environment variables by their section comments (LLM Provider, Tool API Keys, Terminal, Browser, etc.)
5. THE Backend SHALL never transmit unredacted API_Key values in any API response
6. IF the Env_File does not exist, THEN THE Dashboard SHALL display a message indicating no environment file was found

### Requirement 4: Chat Sessions Display

**User Story:** As a developer, I want to browse my past chat sessions and messages, so that I can review conversation history and token usage.

#### Acceptance Criteria

1. WHEN the State_DB exists, THE Backend SHALL query the `sessions` table and return a list of sessions ordered by `started_at` descending
2. THE Dashboard SHALL display each session with its ID, source platform, model, title (when available), start time, message count, tool call count, and token usage (input_tokens, output_tokens)
3. WHEN the user selects a session, THE Backend SHALL query the `messages` table for that session_id and return all messages ordered by timestamp ascending
4. THE Dashboard SHALL display each message with its role, content, timestamp, and tool_name (when the role is "tool")
5. WHEN a session has `estimated_cost_usd` or `actual_cost_usd` values, THE Dashboard SHALL display the cost information
6. THE Backend SHALL support a `limit` query parameter on the sessions endpoint with a default of 50 sessions
7. THE Backend SHALL support a `search` query parameter that uses the FTS5 `messages_fts` table to find sessions containing matching text
8. IF the State_DB does not exist, THEN THE Backend SHALL return an empty list with a warning message

### Requirement 5: Memory and User Profile Display

**User Story:** As a developer, I want to see my agent's persistent memory and user profile contents, so that I can understand what the agent remembers about me and my environment.

#### Acceptance Criteria

1. WHEN the Memory_File exists, THE Backend SHALL read and return the raw markdown content of the Memory_File
2. WHEN the User_File exists, THE Backend SHALL read and return the raw markdown content of the User_File
3. THE Dashboard SHALL display the memory content with a character count and the configured memory_char_limit from the Config_File as a usage indicator
4. THE Dashboard SHALL display the user profile content with a character count and the configured user_char_limit from the Config_File as a usage indicator
5. IF the Memory_File does not exist, THEN THE Dashboard SHALL display a message indicating no memory entries exist
6. IF the User_File does not exist, THEN THE Dashboard SHALL display a message indicating no user profile entries exist

### Requirement 6: Soul/Persona Display

**User Story:** As a developer, I want to see my agent's personality configuration, so that I can review the persona that shapes the agent's behavior.

#### Acceptance Criteria

1. WHEN the Soul_File exists, THE Backend SHALL read and return the raw markdown content of the Soul_File
2. THE Dashboard SHALL render the Soul_File content in a readable format
3. IF the Soul_File does not exist, THEN THE Dashboard SHALL display a message indicating no persona file was found

### Requirement 7: Skills Inventory

**User Story:** As a developer, I want to see all installed skills with their metadata, so that I can review what capabilities my agent has.

#### Acceptance Criteria

1. WHEN the Skills_Dir exists, THE Backend SHALL scan all subdirectories for `SKILL.md` files
2. THE Backend SHALL parse the YAML frontmatter from each `SKILL.md` file to extract `name`, `description`, `category`, and other metadata fields
3. THE Dashboard SHALL display each skill as a row in a table with columns for name, category, and description
4. WHEN a skill directory is nested under a category directory (e.g., `skills/mlops/axolotl/`), THE Backend SHALL extract the category from the directory path
5. THE Dashboard SHALL display the total count of installed skills
6. IF the Skills_Dir does not exist or is empty, THEN THE Dashboard SHALL display a message indicating no skills are installed

### Requirement 8: Cron/Scheduled Jobs Display

**User Story:** As a developer, I want to see all my scheduled cron jobs and their status, so that I can monitor automated tasks.

#### Acceptance Criteria

1. WHEN the Cron_File exists, THE Backend SHALL parse the JSON and return the list of jobs
2. THE Dashboard SHALL display each job with its ID, name, schedule_display, next_run_at, state (scheduled/paused/completed), deliver target, enabled status, and last_status
3. WHEN a job has a `model` override, THE Dashboard SHALL display the model override alongside the job
4. WHEN a job has associated skills, THE Dashboard SHALL display the skill names
5. THE Dashboard SHALL visually distinguish between enabled and paused/disabled jobs
6. IF the Cron_File does not exist, THEN THE Dashboard SHALL display a message indicating no cron jobs are configured

### Requirement 9: API Endpoint Design

**User Story:** As a developer, I want clean REST API endpoints, so that the dashboard data can be consumed programmatically or by alternative frontends.

#### Acceptance Criteria

1. THE Backend SHALL expose `GET /api/config` returning the parsed Config_File contents as JSON
2. THE Backend SHALL expose `GET /api/env` returning redacted environment variable key-value pairs as JSON
3. THE Backend SHALL expose `GET /api/sessions` returning a paginated list of sessions as JSON
4. THE Backend SHALL expose `GET /api/sessions/{session_id}/messages` returning messages for a specific session as JSON
5. THE Backend SHALL expose `GET /api/memory` returning memory and user profile content with usage statistics as JSON
6. THE Backend SHALL expose `GET /api/soul` returning the Soul_File content as JSON
7. THE Backend SHALL expose `GET /api/skills` returning the list of parsed skills as JSON
8. THE Backend SHALL expose `GET /api/cron` returning the list of cron jobs as JSON
9. THE Backend SHALL expose `GET /api/status` returning a health check with the Hermes_Home path and which data files exist
10. THE Backend SHALL set CORS headers to allow requests only from `127.0.0.1` and `localhost` origins

### Requirement 10: Frontend User Interface

**User Story:** As a developer, I want a clean, navigable web interface, so that I can easily browse different sections of my Hermes setup.

#### Acceptance Criteria

1. THE Frontend SHALL be a single-page application using vanilla HTML, CSS, and JavaScript with no build step required
2. THE Frontend SHALL provide a sidebar or tab navigation with sections: Status, Config, Environment, Sessions, Memory, Soul, Skills, and Cron Jobs
3. WHEN the user navigates to a section, THE Frontend SHALL fetch the corresponding API endpoint and render the data
4. THE Frontend SHALL use a dark theme consistent with terminal/developer tooling aesthetics
5. THE Frontend SHALL display a loading indicator while API requests are in progress
6. IF an API request fails, THEN THE Frontend SHALL display an error message in the relevant section without crashing the entire page
7. THE Frontend SHALL be responsive and usable at viewport widths from 768px to 1920px

### Requirement 11: Security Constraints

**User Story:** As a developer, I want the dashboard to be secure by default, so that my configuration and secrets are not exposed to unauthorized access.

#### Acceptance Criteria

1. THE Backend SHALL bind only to `127.0.0.1` (localhost), not to `0.0.0.0` or any external interface
2. THE Backend SHALL never log or return unredacted API_Key values in any response, log output, or error message
3. THE Backend SHALL open the State_DB in read-only mode (`?mode=ro` URI parameter) to prevent accidental writes
4. THE Backend SHALL access all Hermes_Home files in read-only mode
5. IF a request is received from a non-localhost origin, THEN THE Backend SHALL reject the request with a 403 status code

### Requirement 12: Data Freshness

**User Story:** As a developer, I want the dashboard to show current data, so that I see the latest state of my Hermes setup.

#### Acceptance Criteria

1. WHEN the user navigates to a section, THE Frontend SHALL fetch fresh data from the Backend on each navigation
2. THE Backend SHALL read files from disk on each API request rather than caching stale data
3. THE Frontend SHALL display the timestamp of the last data fetch for each section
4. THE Frontend SHALL provide a manual refresh button for each section to re-fetch data on demand
