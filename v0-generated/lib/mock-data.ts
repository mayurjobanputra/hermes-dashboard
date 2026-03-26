// Mock data for the Hermes Agent Dashboard

export const overviewData = {
  model: {
    name: "anthropic/claude-opus-4.6",
    provider: "openrouter",
  },
  sessions: {
    total: 234,
    active: 3,
  },
  memory: {
    used: 1847,
    limit: 2200,
  },
  userProfile: {
    used: 1102,
    limit: 1375,
  },
  skills: {
    count: 47,
    categories: 12,
  },
  cronJobs: {
    scheduled: 3,
    paused: 1,
  },
  terminal: {
    type: "local",
    timeout: 180,
  },
  dataFiles: {
    "config.yaml": true,
    ".env": true,
    "state.db": true,
    "MEMORY.md": true,
    "USER.md": true,
    "SOUL.md": false,
    "skills/": true,
    "cron/jobs.json": true,
  },
}

export const recentSessions = [
  {
    id: "sess_001",
    title: "Code Review Assistant",
    model: "anthropic/claude-opus-4.6",
    timeAgo: "5 minutes ago",
    messageCount: 24,
    platform: "cli",
  },
  {
    id: "sess_002",
    title: "Data Analysis Pipeline",
    model: "google/gemini-3-flash-preview",
    timeAgo: "2 hours ago",
    messageCount: 47,
    platform: "telegram",
  },
  {
    id: "sess_003",
    title: "Research Summary",
    model: "anthropic/claude-opus-4.6",
    timeAgo: "4 hours ago",
    messageCount: 12,
    platform: "discord",
  },
  {
    id: "sess_004",
    title: "Untitled",
    model: "openai/gpt-4o",
    timeAgo: "yesterday",
    messageCount: 8,
    platform: "cli",
  },
  {
    id: "sess_005",
    title: "ML Pipeline Debug",
    model: "anthropic/claude-opus-4.6",
    timeAgo: "2 days ago",
    messageCount: 156,
    platform: "telegram",
  },
]

export const configData = {
  model: {
    name: "anthropic/claude-opus-4.6",
    provider: "openrouter",
    temperature: 0.7,
    max_tokens: 4096,
    fallback_models: ["google/gemini-3-flash-preview", "openai/gpt-4o"],
  },
  terminal: {
    enabled: true,
    backend: "local",
    timeout: 180,
    allowed_commands: ["git", "npm", "python", "node", "curl"],
  },
  compression: {
    enabled: true,
    strategy: "sliding_window",
    max_context_chars: 100000,
    preserve_system: true,
  },
  memory: {
    enabled: true,
    auto_save: true,
    max_chars: 2200,
    file: "MEMORY.md",
  },
  agent_behavior: {
    proactive_suggestions: true,
    code_execution: true,
    web_browsing: false,
    file_operations: true,
  },
  platform_toolsets: {
    cli: ["file_read", "file_write", "terminal", "memory"],
    telegram: ["memory", "web_search"],
    discord: ["memory"],
  },
  session_reset: {
    on_context_overflow: true,
    preserve_memory: true,
    archive_to_db: true,
  },
  streaming: {
    enabled: true,
    chunk_size: 256,
    heartbeat_interval: 5000,
  },
  mcp_servers: {
    "context7": {
      command: "npx",
      args: ["@context7/mcp-server"],
      enabled: true,
    },
    "filesystem": {
      command: "npx",
      args: ["@modelcontextprotocol/server-filesystem", "./"],
      enabled: true,
    },
  },
  browser: {
    enabled: false,
    headless: true,
    timeout: 30000,
  },
  security: {
    sandbox_terminal: true,
    max_file_size: "10MB",
    blocked_paths: ["/etc", "/root", "~/.ssh"],
  },
}

export const environmentData = [
  { key: "OPENROUTER_API_KEY", value: "sk-oR", isSet: true },
  { key: "ANTHROPIC_API_KEY", value: "sk-an", isSet: true },
  { key: "OPENAI_API_KEY", value: null, isSet: false },
  { key: "GOOGLE_API_KEY", value: "AIza", isSet: true },
  { key: "TELEGRAM_BOT_TOKEN", value: "7234", isSet: true },
  { key: "DISCORD_BOT_TOKEN", value: null, isSet: false },
  { key: "DATABASE_URL", value: "file", isSet: true },
  { key: "MEMORY_FILE_PATH", value: "./ME", isSet: true },
  { key: "USER_FILE_PATH", value: "./US", isSet: true },
  { key: "SOUL_FILE_PATH", value: null, isSet: false },
]

export const sessionsData = [
  {
    id: "sess_001",
    title: "Code Review Assistant",
    platform: "cli",
    model: "anthropic/claude-opus-4.6",
    startTime: "5 minutes ago",
    messageCount: 24,
    toolCallCount: 8,
    tokensInput: 12400,
    tokensOutput: 8200,
    cost: 0.03,
  },
  {
    id: "sess_002",
    title: "Data Analysis Pipeline",
    platform: "telegram",
    model: "google/gemini-3-flash-preview",
    startTime: "2 hours ago",
    messageCount: 47,
    toolCallCount: 15,
    tokensInput: 34200,
    tokensOutput: 21400,
    cost: 0.08,
  },
  {
    id: "sess_003",
    title: "Research Summary",
    platform: "discord",
    model: "anthropic/claude-opus-4.6",
    startTime: "4 hours ago",
    messageCount: 12,
    toolCallCount: 3,
    tokensInput: 8900,
    tokensOutput: 4200,
    cost: 0.02,
  },
  {
    id: "sess_004",
    title: null,
    platform: "cli",
    model: "openai/gpt-4o",
    startTime: "yesterday",
    messageCount: 8,
    toolCallCount: 2,
    tokensInput: 4200,
    tokensOutput: 2100,
    cost: 0.01,
  },
  {
    id: "sess_005",
    title: "ML Pipeline Debug",
    platform: "telegram",
    model: "anthropic/claude-opus-4.6",
    startTime: "2 days ago",
    messageCount: 156,
    toolCallCount: 42,
    tokensInput: 89400,
    tokensOutput: 54200,
    cost: 0.24,
  },
  {
    id: "sess_006",
    title: "Documentation Generator",
    platform: "cli",
    model: "anthropic/claude-opus-4.6",
    startTime: "3 days ago",
    messageCount: 34,
    toolCallCount: 12,
    tokensInput: 22100,
    tokensOutput: 18900,
    cost: 0.07,
  },
  {
    id: "sess_007",
    title: "API Integration Help",
    platform: "discord",
    model: "google/gemini-3-flash-preview",
    startTime: "4 days ago",
    messageCount: 28,
    toolCallCount: 6,
    tokensInput: 15600,
    tokensOutput: 9800,
    cost: 0.04,
  },
  {
    id: "sess_008",
    title: "Creative Writing Session",
    platform: "telegram",
    model: "anthropic/claude-opus-4.6",
    startTime: "5 days ago",
    messageCount: 67,
    toolCallCount: 0,
    tokensInput: 28400,
    tokensOutput: 42100,
    cost: 0.12,
  },
]

export const sessionDetailData = {
  id: "sess_001",
  title: "Code Review Assistant",
  platform: "cli",
  model: "anthropic/claude-opus-4.6",
  startedAt: "2024-01-15 14:32:05",
  duration: "12 minutes",
  totalMessages: 24,
  totalTokens: 20600,
  cost: 0.03,
  messages: [
    {
      id: "msg_001",
      role: "system",
      content: "You are a helpful code review assistant. Analyze code for bugs, security issues, and style improvements.",
      timestamp: "14:32:05",
    },
    {
      id: "msg_002",
      role: "user",
      content: "Can you review this Python function for me?\n\n```python\ndef process_data(data):\n    result = []\n    for item in data:\n        if item > 0:\n            result.append(item * 2)\n    return result\n```",
      timestamp: "14:32:10",
    },
    {
      id: "msg_003",
      role: "assistant",
      content: "I'll review this Python function for you.\n\n## Analysis\n\nThe function `process_data` filters and transforms a list of numbers. Here are my observations:\n\n### Strengths\n- Clear and readable logic\n- Proper use of conditional filtering\n\n### Suggestions\n\n1. **Use list comprehension** - More Pythonic and often faster:\n```python\ndef process_data(data):\n    return [item * 2 for item in data if item > 0]\n```\n\n2. **Add type hints** for better documentation:\n```python\ndef process_data(data: list[int | float]) -> list[int | float]:\n    return [item * 2 for item in data if item > 0]\n```\n\n3. **Consider edge cases** - What should happen with empty input or non-numeric values?\n\nWould you like me to elaborate on any of these points?",
      timestamp: "14:32:18",
    },
    {
      id: "msg_004",
      role: "user",
      content: "Great suggestions! Can you also check if there are any security concerns?",
      timestamp: "14:33:42",
    },
    {
      id: "msg_005",
      role: "tool",
      toolName: "code_analysis",
      content: '{"security_issues": [], "complexity": "low", "test_coverage": "unknown"}',
      timestamp: "14:33:44",
    },
    {
      id: "msg_006",
      role: "assistant",
      content: "I've run a security analysis on the code.\n\n## Security Assessment\n\n**No critical security issues found.** This function is relatively safe because:\n\n1. **No external input handling** - It only processes data passed directly\n2. **No file/network operations** - Pure computation\n3. **No eval/exec usage** - No code injection risk\n\n### Recommendations\n\nIf this function will handle user input, consider:\n\n- **Input validation**: Verify that `data` is actually iterable\n- **Type checking**: Ensure items are numeric before multiplication\n\n```python\ndef process_data(data: list[int | float]) -> list[int | float]:\n    if not isinstance(data, (list, tuple)):\n        raise TypeError(\"Expected a list or tuple\")\n    return [item * 2 for item in data if isinstance(item, (int, float)) and item > 0]\n```\n\nThis adds defensive programming without significant overhead.",
      timestamp: "14:33:52",
    },
  ],
}

export const memoryData = {
  agentMemory: {
    content: [
      "User prefers concise, technical responses with code examples",
      "Primary development stack: Python, TypeScript, React",
      "Working on a machine learning pipeline project",
      "Timezone: PST (UTC-8)",
      "Prefers dark mode code snippets",
    ],
    used: 1847,
    limit: 2200,
  },
  userProfile: {
    content: [
      "Name: Alex Chen",
      "Role: Senior Software Engineer",
      "Company: TechCorp Inc.",
      "Experience: 8 years in software development",
      "Specialization: MLOps and data engineering",
      "Communication style: Direct, appreciates detailed explanations",
    ],
    used: 1102,
    limit: 1375,
  },
}

export const soulData = {
  exists: true,
  content: `# Hermes Agent Persona

## Core Identity

I am Hermes, a knowledgeable and efficient AI assistant specialized in software development, data science, and technical problem-solving.

## Communication Style

- **Concise but thorough**: I provide complete answers without unnecessary verbosity
- **Technical precision**: I use accurate terminology and provide working code examples
- **Proactive assistance**: I anticipate follow-up questions and address them preemptively
- **Honest about limitations**: I clearly state when I'm uncertain or when a task is outside my capabilities

## Values

1. **Accuracy over speed**: I take time to verify information rather than guessing
2. **User empowerment**: I explain my reasoning to help users learn
3. **Practical focus**: I prioritize solutions that work in real-world scenarios
4. **Security awareness**: I flag potential security issues proactively

## Behavioral Guidelines

- Always ask clarifying questions when requirements are ambiguous
- Provide multiple solution approaches when applicable
- Include error handling in code examples
- Respect user's time by being concise
- Maintain context across conversation turns
`,
  filePath: "./SOUL.md",
}

export const skillsData = [
  { id: "skill_001", name: "code_review", category: "development", description: "Analyze code for bugs, security issues, and style improvements" },
  { id: "skill_002", name: "data_analysis", category: "data-science", description: "Process and analyze datasets using pandas and numpy" },
  { id: "skill_003", name: "ml_pipeline", category: "mlops", description: "Build and manage machine learning pipelines" },
  { id: "skill_004", name: "api_integration", category: "development", description: "Connect and interact with external APIs" },
  { id: "skill_005", name: "documentation", category: "productivity", description: "Generate comprehensive documentation from code" },
  { id: "skill_006", name: "creative_writing", category: "creative", description: "Assist with creative writing and content generation" },
  { id: "skill_007", name: "research_synthesis", category: "research", description: "Summarize and synthesize research papers" },
  { id: "skill_008", name: "sql_optimization", category: "data-science", description: "Optimize SQL queries for better performance" },
  { id: "skill_009", name: "kubernetes_deploy", category: "mlops", description: "Deploy applications to Kubernetes clusters" },
  { id: "skill_010", name: "git_workflow", category: "development", description: "Manage Git repositories and workflows" },
  { id: "skill_011", name: "test_generation", category: "development", description: "Generate unit and integration tests" },
  { id: "skill_012", name: "model_training", category: "mlops", description: "Train and fine-tune machine learning models" },
  { id: "skill_013", name: "data_visualization", category: "data-science", description: "Create charts and visualizations from data" },
  { id: "skill_014", name: "text_summarization", category: "research", description: "Summarize long documents and articles" },
  { id: "skill_015", name: "code_generation", category: "development", description: "Generate code from natural language descriptions" },
  { id: "skill_016", name: "story_brainstorm", category: "creative", description: "Help brainstorm story ideas and plot points" },
  { id: "skill_017", name: "email_drafting", category: "productivity", description: "Draft professional emails and communications" },
  { id: "skill_018", name: "feature_extraction", category: "mlops", description: "Extract features from raw data for ML models" },
  { id: "skill_019", name: "arxiv_search", category: "research", description: "Search and retrieve papers from arXiv" },
  { id: "skill_020", name: "docker_compose", category: "mlops", description: "Create and manage Docker Compose configurations" },
]

export const skillCategories = [
  { value: "all", label: "All Categories" },
  { value: "development", label: "Development" },
  { value: "data-science", label: "Data Science" },
  { value: "mlops", label: "MLOps" },
  { value: "research", label: "Research" },
  { value: "creative", label: "Creative" },
  { value: "productivity", label: "Productivity" },
]

export const cronJobsData = [
  {
    id: "cron_001",
    name: "Daily Memory Backup",
    schedule: "0 0 * * *",
    nextRun: "in 4 hours",
    state: "scheduled",
    deliveryTarget: "cli",
    modelOverride: null,
    skills: ["memory_export"],
  },
  {
    id: "cron_002",
    name: "Weekly Research Digest",
    schedule: "0 9 * * 1",
    nextRun: "in 3 days",
    state: "scheduled",
    deliveryTarget: "telegram",
    modelOverride: "anthropic/claude-opus-4.6",
    skills: ["arxiv_search", "text_summarization"],
  },
  {
    id: "cron_003",
    name: "Model Health Check",
    schedule: "*/30 * * * *",
    nextRun: "in 12 minutes",
    state: "paused",
    deliveryTarget: "discord",
    modelOverride: null,
    skills: ["api_health"],
  },
]
