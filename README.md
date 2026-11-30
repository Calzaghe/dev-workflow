# Dev Workflow

**Languages:** [English](./README.md) | [Polski](./README.pl.md)

Cross-agent development workflow skills and integrations.

## Available platforms

| Platform | Status | Files |
| --- | --- | --- |
| OpenCode | Available | [`opencode/`](./opencode/) |
| Codex | Available | [`codex/`](./codex/) |
| Claude Code | Available | [`claude-code/`](./claude-code/) |

The workflow is designed to work alongside response-style skills such as ADHD mode. Platform-specific skill instructions and integrations live in their own folders; each platform README documents the supported controls.

## Quick start

Choose your platform's installation guide: [OpenCode](./opencode/README.md), [Codex](./codex/README.md), or [Claude Code](./claude-code/README.md).

For OpenCode, start with:

```text
/dev-workflow Add pagination to customer search without breaking the existing response shape.
```

The skill inspects the project, asks focused questions if needed, writes an ordered TODO, and waits for approval before editing.

## Install with an agent

You can give your coding agent this repository URL or a local clone and ask it to install the version for your platform. Ask the agent to read the relevant platform README and preserve existing configuration. The agent needs access to this private repository; authenticate to GitHub first or provide a local clone.

## Contributing another platform

Add the platform's native skill format, setup instructions, examples, and any runtime-specific integration under a new top-level folder. Keep platform behavior explicit; do not claim a control or indicator exists unless that platform implements it.
