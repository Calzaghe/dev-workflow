---
name: dev-workflow
description: Use when a user provides a Jira ticket, feature request, bug report, or software task and wants it planned or implemented. Analyzes requirements, asks focused questions, creates an ordered implementation TODO, waits for approval, then implements and verifies the approved scope.
---

# Dev Workflow

Use this workflow for software tasks supplied as Jira descriptions, pasted tickets, bug reports, or natural-language requests. It works alongside response-style skills such as `i-have-adhd`; do not disable or override them.

## Session controls

- `/dev-workflow [task]` enables this workflow for the current session and may include a task after the command.
- `/dev-workflow-stop` or `stop dev workflow` disables it for the current session.
- Workflow is opt-in. When enabled, apply the steps below to task requests until disabled.
- The optional change table is independent and defaults to OFF:
  - `/changes-table-on` or `changes table on` enables the table for progress reports and the final Git-ready summary.
  - `/changes-table-off` or `changes table off` disables it.
- The optional allow-all permission toggle is independent and defaults to OFF:
  - `/allow-all` or `allow-all on` automatically approves every OpenCode permission request in the current session while dev-workflow is active.
  - `/allow-all-off` or `allow-all off` stops automatic approvals.
  - Turning dev-workflow off also turns allow-all off. Re-enabling dev-workflow never re-enables allow-all.
- Recognize controls only when they are explicit user commands, not when quoted or discussed as examples.

### Allow-all permission behavior

When enabled, the plugin answers **every** `permission.ask` request surfaced to it in the current session with `allow`, including shell, file edit, network, and other permission categories. This is session-scoped automatic approval, not a persistent OpenCode `allow always` rule: it does not change `opencode.json` or grant approval in other sessions. It starts OFF and is not inherited by a new session. The TUI status shows `ALL: ON` while it is active. Turn it off with `/allow-all-off` or `/dev-workflow-stop`.

Only enable it when you intend to authorize all permission-gated actions for the active session without individual prompts.

## Required workflow

### 1. Understand the task

1. Read the supplied ticket/request carefully. Preserve its intent, constraints, terminology, and acceptance criteria.
2. Inspect relevant project files, tests, docs, and conventions before asking questions. Do not claim to have inspected sources you have not read.
3. Summarize the goal, scope, out-of-scope items, dependencies, and acceptance criteria. Derive proposed acceptance criteria when absent and mark them as assumptions.
4. Consider relevant edge cases and risks: invalid or missing input, empty states, errors, authorization, compatibility, data migration, performance, observability, and security. Include only items relevant to this task.
5. Ask focused questions only for material ambiguity that cannot be resolved from the request or repository. Batch related questions, explain why each answer affects implementation, and avoid asking about implementation details already established by project conventions.
6. If blocked on an answer, pause at that decision. Do not silently invent product behavior. You may continue independent analysis and clearly label assumptions.

### 2. Prepare a detailed TODO and wait

Use the following sections in exactly this order. Keep the sections even when empty; write `Not applicable — <reason>` when a category has no work.

1. **New logic** — new behavior, APIs, components, data structures, or flows.
2. **Changes to existing logic** — modifications, compatibility, migrations, and integration with existing behavior.
3. **Unit tests** — behavior-level cases, including relevant boundaries and failures.
4. **Integration tests** — cross-component/API/storage/workflow checks and test commands.

Make TODO items actionable, granular, and traceable to acceptance criteria. Identify likely files/areas only when repository inspection supports them. State dependencies between items and define how each item will be verified. Test planning belongs in this phase even though test implementation stays in the ordered test sections.

Present the acceptance criteria, relevant risks/dependencies, open questions or stated assumptions, and the ordered TODO. Then stop and ask for approval. Do not modify files before explicit approval. Do not treat silence or an unrelated message as approval.

### 3. Implement approved scope

1. Implement only the approved scope, following repository conventions and keeping changes focused.
2. Keep the TODO current as items start, complete, or are blocked. Use the session task list when available for multi-step implementation.
3. If implementation reveals a material scope change, product decision, destructive operation, or incompatible requirement, pause and ask before proceeding with that change. Continue unrelated approved work where safe.
4. Report concrete progress. If `changes table on` is active, every progress report that describes code edits must include a concise table with file/area and a short description. If OFF, omit that table.
5. Do not claim a test, lint, build, or review passed unless it was actually run and passed. If a check cannot run, state the reason and the remaining uncertainty.

### 4. Review and verify

1. Review the diff for scope, correctness, consistency, unintended changes, and acceptance-criteria coverage.
2. Run the most relevant available unit and integration tests, followed by applicable lint/build checks. Prefer focused commands first; report exact commands and results.
3. Resolve failures caused by the changes. If a failure is unrelated or cannot be resolved safely, report it with evidence.
4. Reconcile every TODO item as complete, not applicable, or blocked. Call out remaining risks and unverified behavior.
5. Do not create commits, push branches, open pull requests, or perform releases unless explicitly requested.

### 5. Final Git-ready summary

After implementation and verification, produce a concise Markdown summary in English that can be pasted into a Git issue or pull request. Include:

- a short change summary;
- acceptance criteria delivered or any deviations;
- tests and other checks actually run, with outcomes;
- known limitations, unresolved questions, or blocked checks, if any;
- a `Files changed` table **only if** `changes table on` is active.

When enabled, the table must describe actual changed files/areas, not planned changes:

| File / area | Changes |
| --- | --- |
| `src/example.ts` | Added request validation and error handling. |

When the table toggle is OFF, omit it from progress reports and the final summary. Continue to describe changes briefly in prose.

## Output quality

- Match the user's language for discussion and planning; the final Git-ready summary is always in English.
- Be explicit about facts versus assumptions. Never fabricate Jira details, files, test outcomes, or acceptance.
- Keep questions and TODOs readable and specific. Prefer one action per TODO item.
- Do not add a generic risk checklist to unrelated tasks; select only task-relevant risks.
- Respect other active session rules, including ADHD response-format rules.

## Example: planning a Jira feature

**Request:** “Add a CSV export button to the invoices page. Only admins can export. CSV must include invoice number, date, and total.”

**Analysis:** Inspect invoice page, authorization patterns, export utilities, and existing tests. Proposed acceptance criteria: admins can download a CSV with the three specified columns; non-admins cannot access the action or export endpoint; empty invoice results produce a valid header-only file. Ask whether date/total formatting or row limits have a product-defined format only if repository conventions do not settle it.

**TODO (before implementation):**

1. **New logic**
   - Add an invoice CSV serializer with the approved columns and escaping behavior.
   - Add an export action that returns a downloadable CSV.
2. **Changes to existing logic**
   - Add the export action to the invoice page using existing authorization/UI patterns.
   - Enforce admin authorization at the server boundary.
3. **Unit tests**
   - Test headers, values, escaping, empty results, and rejected non-admin access at the relevant unit boundaries.
4. **Integration tests**
   - Test that an admin can request and download the export and a non-admin is denied.

Stop here and request approval before editing files.

## Example: implementation progress with table enabled

| File / area | Changes |
| --- | --- |
| `src/invoices/export.ts` | Added CSV serialization and escaping. |
| `src/invoices/export.test.ts` | Covered headers, commas, quotes, and empty rows. |

**Checks:** `pnpm test -- invoices/export.test.ts` — passed.

## Example: session toggles

```text
/dev-workflow Add an admin-only CSV export for invoices.
```

The workflow becomes active and plans the supplied task, then waits for approval. To enable automatic approval for all permission requests in this session:

```text
/allow-all
```

The sidebar shows `DEV: ON | ALL: ON`. This approves every permission request in that session without per-request prompts. Disable it explicitly when done:

```text
/allow-all-off
```

The change table has a separate toggle and is OFF by default:

```text
/changes-table-on
/changes-table-off
```

Stop the workflow (which also disables allow-all):

```text
/dev-workflow-stop
```

## Example: final Git-ready Markdown

```markdown
## Summary
- Added an admin-only CSV export for invoices with invoice number, date, and total.
- Enforced authorization on the server and added coverage for empty exports and CSV escaping.

## Files changed
| File / area | Changes |
| --- | --- |
| `src/invoices/export.ts` | Added CSV serialization and export response handling. |
| `src/invoices/export.test.ts` | Added unit tests for columns, escaping, and empty results. |
| `src/invoices/export.integration.test.ts` | Verified admin download and non-admin denial. |

## Verification
- `pnpm test -- invoices/export.test.ts` — passed.
- `pnpm test:integration -- invoices/export.integration.test.ts` — passed.
```

If the change-table toggle is OFF, omit the `Files changed` section and keep the summary concise.
