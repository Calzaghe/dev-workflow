# Dev Workflow for Claude Code

**Languages:** [English](./README.md) | [Polski](./README.pl.md)

This package provides a native Claude Code skill for planning and implementing Jira tickets, bug reports, feature requests, and other software tasks. The skill lives in [`skills/dev-workflow/SKILL.md`](./skills/dev-workflow/SKILL.md).

## Install with an agent

Give Claude Code or another coding agent this repository URL or a local clone and ask it to read this guide and install `claude-code/skills/dev-workflow/` to the appropriate Claude skills directory. Ask it to preserve existing files, verify the skill, and explain how to invoke it. This repository is private: the agent needs authenticated GitHub access, or you can provide a local clone.

Example request:

```text
Install the Claude Code dev-workflow skill from https://github.com/Calzaghe/dev-workflow.
Read claude-code/README.md, copy the skill to my user skills directory, preserve
existing files, verify it, and tell me how to invoke it.
```

## Manual installation

Copy `skills/dev-workflow/` to either:

- User-wide: `~/.claude/skills/dev-workflow/`
- Current repository only: `<repo>/.claude/skills/dev-workflow/`

For example, with the repository cloned to `~/dev-workflow`:

```sh
mkdir -p ~/.claude/skills
cp -R ~/dev-workflow/claude-code/skills/dev-workflow ~/.claude/skills/
```

Claude Code discovers skills from these locations. If the skill does not appear, restart Claude Code or start a new session.

## Use

Invoke it with `/dev-workflow` when available, or ask Claude Code to use the `dev-workflow` skill and provide the Jira ticket/task. Claude Code may also apply it automatically when the request matches the skill description.

The ordered TODO is:

1. New logic
2. Changes to existing logic
3. Unit tests
4. Integration tests

The workflow waits for explicit approval before editing, verifies the approved change, and ends with a short English Git-ready Markdown summary. A changed-files table is OFF by default and can be requested for a task. Claude Code permission modes and tool approvals remain controlled by Claude Code; a skill cannot enable a safe “allow everything” override.

See [`skills/dev-workflow/README.md`](./skills/dev-workflow/README.md) for examples.
