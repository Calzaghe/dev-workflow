---
name: dev-workflow
description: Use when a user provides a Jira ticket, bug report, feature request, or software task to plan or implement. Inspect project context, clarify material requirements, create an ordered TODO, wait for approval, then implement and verify the approved scope.
---

# Dev Workflow for Claude Code

Apply this workflow to Jira descriptions, pasted tickets, bug reports, feature requests, and other software tasks. Preserve the user's intent and cooperate with other active skills, including ADHD response-format rules.

## 1. Understand and inspect

1. Extract the goal, constraints, existing behavior, and acceptance criteria from the request.
2. Inspect relevant source files, tests, documentation, and conventions before asking questions. Do not claim to have inspected files that were not read.
3. State scope and exclusions, dependencies, and acceptance criteria. If acceptance criteria are missing, propose measurable ones and label them as assumptions.
4. Consider only relevant edge cases and risks: invalid/missing input, empty states, errors, authorization, compatibility, data migrations, performance, observability, or security.
5. Ask focused questions only for material ambiguity that cannot be resolved from the request or project. Group related questions and explain why each matters.
6. Do not invent product behavior. Pause on blocking decisions and continue independent analysis only.

## 2. Write the detailed TODO and wait

Use exactly these sections, in this order. Keep each section and write `Not applicable — <reason>` if it has no work.

1. **New logic** — new behavior, APIs, components, data structures, or flows.
2. **Changes to existing logic** — modifications, compatibility, migrations, integration.
3. **Unit tests** — behavior, boundaries, and relevant failure cases.
4. **Integration tests** — cross-component/API/storage/workflow checks and commands.

Make every TODO item actionable, small, traceable to acceptance criteria, and verifiable. Include dependencies and likely files only when confirmed by inspection. Plan tests in this phase but keep test implementation under the ordered test sections.

Present goal, scope/exclusions, acceptance criteria, relevant risks/dependencies, assumptions/open questions, then the ordered TODO. **Stop and wait for explicit approval before editing files.** Silence or unrelated replies are not approval.

## 3. Implement the approved scope

1. Implement only what was approved, following the project's conventions.
2. Keep the TODO/progress status current using Claude Code's available task tools.
3. If a material scope change, product decision, destructive operation, or incompatibility appears, stop and ask before making that change. Continue independent approved work if safe.
4. Report concrete progress. The changed-files table is optional and OFF by default. When the user requests it, include a concise table after progress reports that describe code edits; disable it again when requested.
5. Never claim a test or check passed unless it was run and passed. Explain checks that could not run.

## 4. Review and verify

1. Review the diff for scope, correctness, conventions, unintended edits, and acceptance criteria.
2. Run relevant unit/integration tests and applicable lint/build checks. Give exact commands and outcomes.
3. Fix failures introduced by the change; distinguish unrelated failures and remaining uncertainty.
4. Report unresolved risks, limitations, or unverified behavior.
5. Do not commit, push, open a PR, or release unless asked.

## 5. Final Git-ready summary

Produce a concise Markdown summary in English with delivered changes, acceptance criteria delivered or deviations, checks actually run, and unresolved items. Include a `Files changed` table only if the user enabled it for this task:

| File / area | Changes |
| --- | --- |
| `src/example.ts` | Added request validation and error handling. |

When OFF, omit the table and summarize changes in prose. Never fabricate ticket details, files, test results, or user approval.

## Platform controls

- This skill does not implement a persistent session toggle or sidebar indicator. The user invokes the skill for a task or asks to stop using it in the current conversation.
- The change table is OFF by default and may be requested for a task/conversation.
- Claude Code controls tool permissions and approval modes. Do not claim the skill can enable “allow all” or modify approval settings to bypass confirmation.
- Use the user's language for planning and questions; final Git-ready Markdown remains English.

## Example plan

**Task:** “Add an admin-only CSV export to invoices with invoice number, date, and total.”

1. **New logic:** CSV serializer with escaping; downloadable response.
2. **Changes to existing logic:** invoice-page export action; server-side admin authorization.
3. **Unit tests:** headers, values, quotes/commas, empty output, relevant authorization behavior.
4. **Integration tests:** admin can download; non-admin is denied.

Ask for approval and stop before edits.
