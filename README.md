# Dev Workflow

**Languages:** [English](./README.md) | [Polski](./README.pl.md)

Cross-agent development workflow skills and integrations.

## Available platforms

| Platform | Status | Files |
| --- | --- | --- |
| OpenCode | Available | [`opencode/`](./opencode/) |
| Codex | Planned | [`codex/README.md`](./codex/README.md) |

The workflow is designed to work alongside response-style skills such as ADHD mode. Platform-specific commands and UI integrations live in their own folders; the planning contract is documented in each platform's skill.

## OpenCode quick start

See [`opencode/README.md`](./opencode/README.md) for install instructions and the session controls. The short version:

```text
/dev-workflow Add pagination to customer search without breaking the existing response shape.
```

The skill inspects the project, asks focused questions if needed, writes an ordered TODO, and waits for approval before editing.

## Install with an agent

You can give your coding agent this repository URL or a local clone and ask it to install the version for your platform. For OpenCode, ask the agent to read [`opencode/README.md`](./opencode/README.md), install the skill, runtime plugin, and optional sidebar plugin, and preserve existing configuration. The agent needs access to the repository; for this private repo, authenticate to GitHub first or provide a local clone.

## Contributing another platform

Add the platform's native skill format, setup instructions, examples, and any runtime-specific integration under a new top-level folder. Keep platform behavior explicit; do not claim a control or indicator exists unless that platform implements it.
