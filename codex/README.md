# Dev Workflow for Codex

**Languages:** [English](./README.md) | [Polski](./README.pl.md)

This package provides a native Codex skill that plans and implements Jira tickets, bug reports, feature requests, and other software tasks. The skill is located in [`skills/dev-workflow/SKILL.md`](./skills/dev-workflow/SKILL.md).

## Install with an agent

Give Codex or another coding agent this repository URL or a local clone and ask it to read this guide and install `codex/skills/dev-workflow/` into the appropriate Codex skills directory. Ask it to preserve existing files, verify the skill's `SKILL.md`, and explain how to invoke it. This repository is private: the agent needs authenticated GitHub access, or you can provide a local clone.

Example request:

```text
Install the Codex dev-workflow skill from https://github.com/Calzaghe/dev-workflow.
Read codex/README.md, copy the skill to my Codex user skills directory, preserve
existing files, verify it, and tell me how to invoke it.
```

## Manual installation

Copy the `skills/dev-workflow/` directory to either:

- User-wide: `~/.agents/skills/dev-workflow/`
- Current repository only: `<repo>/.agents/skills/dev-workflow/`

For example, with the repository cloned to `~/dev-workflow`:

```sh
mkdir -p ~/.agents/skills
cp -R ~/dev-workflow/codex/skills/dev-workflow ~/.agents/skills/
```

Restart Codex or start a new conversation if the skill list does not refresh.

## Use

Invoke explicitly with `$dev-workflow` when supported by the client, or ask Codex to use the `dev-workflow` skill and paste the Jira ticket/task. Codex may also select it automatically when the task clearly matches the skill description.

The skill inspects the project, asks focused questions, creates an ordered TODO, and waits for explicit approval before editing. The required TODO order is:

1. New logic
2. Changes to existing logic
3. Unit tests
4. Integration tests

The skill ends with a concise English Git-ready Markdown summary. A changed-files table is optional and OFF by default; ask for it in the conversation to enable it for that task. Codex permission approval is controlled by Codex's own settings and user prompts; this skill does not override those controls.

See [`skills/dev-workflow/README.md`](./skills/dev-workflow/README.md) for worked examples.
