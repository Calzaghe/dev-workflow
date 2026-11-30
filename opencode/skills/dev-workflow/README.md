# `dev-workflow` — user guide

**Languages:** [English](./README.md) | [Polski](./README.pl.md)

`dev-workflow` is a session-scoped planning and implementation workflow for Jira tickets, bug reports, feature requests, and other software tasks. It inspects the repository, asks only material unanswered questions, writes an ordered and verifiable TODO, waits for approval, then implements and verifies the approved scope.

The skill is global in this OpenCode configuration. Its behavioral source of truth is [`SKILL.md`](./SKILL.md). The OpenCode plugin exposes session commands, permission controls, and a sidebar status indicator.

## Quick start

Start a workflow and pass the task directly:

```text
/dev-workflow Add pagination to the customer search endpoint. Keep the existing response shape backward compatible.
```

Or enable it first, then paste a Jira ticket or describe the task:

```text
/dev-workflow
```

The assistant inspects relevant project code and tests, summarizes scope and acceptance criteria, asks focused questions if needed, and presents an actionable TODO. It must wait for explicit approval before editing files.

## Commands

| Command | Default | Effect |
| --- | --- | --- |
| `/dev-workflow [task]` | OFF | Enables the workflow for this session; optionally starts planning the supplied task. |
| `/dev-workflow-stop` | — | Disables the workflow and automatically turns allow-all OFF. |
| `/allow-all` | OFF | Automatically approves every permission request for the active session, including shell, edits, and network operations. Requires dev-workflow to be ON. |
| `/allow-all-off` | — | Stops automatic approval; per-action OpenCode permissions resume. |
| `/changes-table-on` | OFF | Includes a changed-file/area table in edit progress reports and the final Git-ready Markdown. |
| `/changes-table-off` | — | Omits the optional table from progress and final output. |

Equivalent explicit chat controls are supported: `dev-workflow on`, `stop dev workflow`, `allow-all on`, `allow-all off`, `changes table on`, and `changes table off`. Controls are independent of ADHD response formatting. ADHD can stay ON while dev-workflow is ON.

## Session state and permission safety

- All toggles default to OFF in a new session.
- `DEV: ON/OFF`, `ALL: ON/OFF`, and `TABLE: ON/OFF` are shown in the sidebar.
- Allow-all automatically approves every permission request surfaced to OpenCode's permission hook in the active session, including shell commands, edits, and network operations. It does not modify persistent OpenCode configuration and does not apply to other sessions.
- `/dev-workflow-stop` disables allow-all. The toggle is limited to this session and is never written to persistent OpenCode config.
- While enabled, permission requests are approved without individual prompts. Enable it only when you intend this for the active session.

## Planning contract

Before edits, the workflow reports the goal, scope and exclusions, acceptance criteria, relevant risks/dependencies, assumptions, and blocking questions. It then prepares TODO sections in this exact order:

1. New logic
2. Changes to existing logic
3. Unit tests
4. Integration tests

Sections without work say `Not applicable` and explain why. TODO items should be small, actionable, linked to acceptance criteria, and include verification. The assistant waits for explicit user approval before changing files.

During implementation it keeps task status current and pauses for material scope changes or product decisions. It reviews the final diff, runs relevant tests and checks, reports exact results, and does not commit, push, or open a PR unless asked.

## Change-table toggle

The table is optional and defaults OFF. When enabled, it appears after each progress report that describes code edits and in the final English Markdown summary. Example:

| File / area | Changes |
| --- | --- |
| `src/search/pagination.ts` | Added cursor parsing and pagination metadata. |
| `src/search/pagination.test.ts` | Covered first page, next cursor, and invalid cursor. |

When OFF, the assistant still summarizes actual changes in prose; it omits the table.

## Full examples

### Example A — plan a Jira feature

**Ticket:** “Add a CSV export button to the invoices page. Only admins can export. CSV must include invoice number, date, and total.”

The assistant should inspect the invoice page, authorization patterns, CSV helpers, and tests before asking questions. It should propose verifiable acceptance criteria and ask only unresolved product questions, such as the date format, if repository conventions do not determine it.

Before implementation, the plan should look like:

1. **New logic**
   - Add an invoice CSV serializer with the approved columns and correct escaping.
   - Add a download response for the export.
2. **Changes to existing logic**
   - Add the export action to the invoice page using existing UI and authorization patterns.
   - Enforce admin authorization at the server boundary.
3. **Unit tests**
   - Cover headers, values, commas/quotes, empty results, and denied access at applicable unit boundaries.
4. **Integration tests**
   - Verify an admin downloads the CSV and a non-admin is denied.

The assistant stops and asks for approval here. It must not edit files before approval.

### Example B — handle a bug with incomplete requirements

**Request:** “The reset-password link sometimes fails.”

The assistant should inspect token generation, expiry checks, mail URL construction, routing, and relevant tests. It should distinguish confirmed observations from hypotheses. Useful questions may include the exact error or whether failures correlate with expiry; it should not ask the user to explain behavior already evident in the repository. The plan should include relevant invalid/expired-token behavior, safe error responses, unit coverage, and an integration path through the reset flow.

If the user cannot answer immediately, the assistant can propose a clearly marked assumption and continue independent analysis, but must pause before implementing product behavior dependent on that assumption.

### Example C — progress with change table enabled

| File / area | Changes |
| --- | --- |
| `src/invoices/export.ts` | Added CSV serialization and escaping. |
| `src/invoices/export.test.ts` | Added coverage for headers, quoted values, and empty rows. |

**Checks:** `pnpm test -- invoices/export.test.ts` — passed.

### Example D — final Git-ready Markdown

```markdown
## Summary
- Added an admin-only CSV export for invoices with invoice number, date, and total.
- Enforced authorization on the server and covered empty exports and CSV escaping.

## Files changed
| File / area | Changes |
| --- | --- |
| `src/invoices/export.ts` | Added CSV serialization and download response handling. |
| `src/invoices/export.test.ts` | Added unit tests for columns, escaping, and empty results. |
| `src/invoices/export.integration.test.ts` | Verified admin download and non-admin denial. |

## Verification
- `pnpm test -- invoices/export.test.ts` — passed.
- `pnpm test:integration -- invoices/export.integration.test.ts` — passed.
```

Only report checks that actually ran. If a test could not run, state why. When the table toggle is OFF, omit `Files changed` and summarize changes in prose.

## Troubleshooting

- **Sidebar says `DEV: OFF`:** run `/dev-workflow` in that session.
- **Allow-all did not turn on:** enable dev-workflow first, then run `/allow-all`; verify `ALL: ON` in the sidebar.
- **Want individual permission prompts again:** run `/allow-all-off` and confirm `ALL: OFF`.
- **No table wanted:** run `/changes-table-off`; the setting is independent of dev-workflow.
- **New session or plugin restart:** toggles return to OFF; enable only the modes you want for that session.

After installing or changing OpenCode plugins/config, restart OpenCode to load the changes.
