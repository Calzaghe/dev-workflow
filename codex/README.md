# Dev Workflow for Codex

**Languages:** [English](./README.md) | [Polski](./README.pl.md)

**Status: planned.** This folder reserves a platform-specific home for a Codex-compatible version of the `dev-workflow` skill.

The OpenCode package is not assumed to work unchanged in Codex: Codex has its own skill discovery, command, permission, and UI conventions. A future implementation should add the native skill format, installation steps, examples, and verification guidance here while preserving the shared planning contract:

1. New logic
2. Changes to existing logic
3. Unit tests
4. Integration tests

It should inspect context, ask material questions, wait for approval before code edits, verify the approved implementation, and produce an English Git-ready summary.
