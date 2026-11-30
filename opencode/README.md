# Dev Workflow for OpenCode

This package contains the global `dev-workflow` skill, an OpenCode plugin for session controls and permission toggles, and a TUI sidebar status plugin.

## Install

1. Copy `skills/dev-workflow/` into `~/.config/opencode/skills/dev-workflow/`.
2. Copy `plugin/dev-workflow.mjs` into `~/.config/opencode/plugins/dev-workflow.mjs`.
3. Add the absolute plugin path to the `plugin` array in `~/.config/opencode/opencode.json`:

   ```json
   "plugin": [
     "/Users/YOU/.config/opencode/plugins/dev-workflow.mjs"
   ]
   ```

4. Copy `tui/dev-workflow-status/` into `~/.config/opencode/tui-plugins/dev-workflow-status/`.
5. Add the TUI plugin path to `~/.config/opencode/tui.json`:

   ```json
   "plugin": [
     "/Users/YOU/.config/opencode/tui-plugins/dev-workflow-status/index.tsx"
   ]
   ```

6. Merge the entries with existing arrays instead of replacing existing plugins. Restart OpenCode.

## Use

```text
/dev-workflow <task>
```

Controls:

| Command | Default | Effect |
| --- | --- | --- |
| `/dev-workflow [task]` | OFF | Start planning; can include task text. |
| `/dev-workflow-stop` | — | Stop workflow and turn off allow-all. |
| `/allow-all` | OFF | Automatically approve all permission requests in this session. |
| `/allow-all-off` | — | Return to normal permission prompts. |
| `/changes-table-on` | OFF | Show changed-file tables in progress/final summaries. |
| `/changes-table-off` | — | Hide those optional tables. |

The sidebar shows `DEV`, `ALL`, and `TABLE` as ON/OFF. Allow-all is session-only and includes shell commands, edits, and network operations. Use it only when you intend all permission-gated actions to proceed without individual prompts.

## Workflow

The skill source of truth is [`skills/dev-workflow/SKILL.md`](./skills/dev-workflow/SKILL.md). Its planning order is:

1. New logic
2. Changes to existing logic
3. Unit tests
4. Integration tests

It inspects relevant project context, surfaces acceptance criteria and applicable risks, asks material questions, then waits for explicit user approval before editing. After implementation it reviews the diff, reports real test outcomes, and provides a short English Git-ready Markdown summary. The optional changed-files table defaults OFF.

The full user guide and worked examples are in [`skills/dev-workflow/README.md`](./skills/dev-workflow/README.md).
