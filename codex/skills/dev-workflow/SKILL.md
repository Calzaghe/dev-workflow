---
name: dev-workflow
description: Use when a user provides a Jira ticket, bug report, feature request, or software task to plan or implement. Inspect the repository, clarify material requirements, create an ordered implementation TODO, wait for approval, then implement and verify the approved scope.
---

# Dev Workflow for Codex

Use this workflow for Jira descriptions, pasted tickets, bug reports, feature requests, and other software tasks. Preserve the user's intent and work alongside other active skills, including response-format skills such as ADHD mode.

## Workflow

### 1. Understand and inspect

1. Read the task and identify its goal, constraints, existing behavior, and stated acceptance criteria.
2. Inspect relevant source files, tests, docs, and repository conventions before asking questions. Only describe evidence you actually inspected.
3. Identify scope and exclusions, dependencies, and acceptance criteria. If criteria are missing, propose measurable criteria and mark them as assumptions.
4. Assess only relevant edge cases and risks, such as invalid or missing input, empty states, errors, authorization, compatibility, migrations, performance, observability, or security.
5. Ask focused questions only for material ambiguity that cannot be resolved from the task or repository. Batch related questions and say why answers affect behavior.
6. Do not silently decide product behavior. If blocked, pause on that decision and continue only with independent analysis.

### 2. Create the detailed TODO and wait for approval

Use these sections in exactly this order. Keep every section; when it has no work, write `Not applicable — <reason>`.

1. **New logic** — new behavior, APIs, components, data structures, or flows.
2. **Changes to existing logic** — modifications, compatibility, migrations, and integration.
3. **Unit tests** — behavior, boundaries, and relevant failure cases.
4. **Integration tests** — cross-component/API/storage/workflow checks and commands.

TODO items must be small, actionable, linked to acceptance criteria, and include verification. State dependencies and likely files only when inspection supports them. Plan tests here while keeping test implementation in the ordered test sections.

Present the goal, scope/exclusions, acceptance criteria, relevant risks/dependencies, assumptions/open questions, and ordered TODO. **Stop and wait for explicit user approval before editing files.** Silence or an unrelated response is not approval.

### 3. Implement approved scope

1. Work only within the approved scope and repository conventions.
2. Track TODO progress with Codex's available task/progress mechanism; mark each item complete, not applicable, or blocked.
3. If implementation reveals a material scope change, product decision, destructive operation, or incompatibility, pause and ask before making that change. Continue unrelated approved work when safe.
4. Report concrete progress. A changed-files table is optional and defaults OFF. If the user asks for it, include a concise table after each progress report describing code edits; turn it back off when the user asks.
5. Do not claim checks passed unless you ran them and saw a passing result. Explain any check that could not run.

### 4. Review and verify

1. Review the diff for scope, correctness, consistency, unintended changes, and acceptance criteria.
2. Run the most relevant available unit and integration tests plus applicable lint/build checks. Report exact commands and outcomes.
3. Fix failures caused by the change. Clearly separate unrelated failures and unresolved uncertainty.
4. Report remaining risks, limitations, or unverified behavior.
5. Do not commit, push, open a PR, or release unless explicitly asked.

### 5. Final Git-ready summary

Provide a concise Markdown summary in English with a short description of delivered changes, acceptance criteria delivered/deviations, checks actually run and outcomes, and any unresolved issues. Include a `Files changed` table only if the user enabled it for this task:

| File / area | Changes |
| --- | --- |
| `src/example.ts` | Added request validation and error handling. |

When the table is OFF, omit it and summarize changes in prose. Never fabricate files, Jira facts, test results, or approval.

## Controls and platform permissions

- This skill does not provide a persistent session toggle or sidebar UI in Codex. The user can invoke it for a task or ask to stop applying it in the current conversation.
- The change table is OFF by default and can be requested for an individual task/conversation.
- Codex controls its own shell, file, network, and other approval policies. Do not claim that a skill instruction enables “allow all”; do not modify approval settings to bypass user confirmation. Follow Codex's configured permission behavior.
- Match the user's language for planning and questions. The final Git-ready summary remains English.

## Example plan

**Task:** “Add an admin-only CSV export to invoices with invoice number, date, and total.”

1. **New logic**
   - Add a CSV serializer for the approved columns, including correct escaping.
   - Add an export response suitable for downloading.
2. **Changes to existing logic**
   - Add an export action to the invoice page using current authorization/UI patterns.
   - Enforce admin authorization at the server boundary.
3. **Unit tests**
   - Test headers, values, commas/quotes, empty results, and relevant authorization boundary.
4. **Integration tests**
   - Verify admin download and non-admin denial.

Then ask for approval and stop before editing.
