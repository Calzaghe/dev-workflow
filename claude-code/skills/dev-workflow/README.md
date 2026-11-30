# `dev-workflow` for Claude Code — examples

**Languages:** [English](./README.md) | [Polski](./README.pl.md)

## Plan a feature

**Ticket:** “Add a CSV export button to invoices. Only admins can export. Include invoice number, date, and total.”

Inspect invoice UI, authorization, CSV helpers, and relevant tests. Ask about unresolved formatting only if repository conventions do not decide it. Then present:

1. **New logic:** serializer with approved columns and CSV escaping; download response.
2. **Changes to existing logic:** invoice-page action; server-side admin authorization.
3. **Unit tests:** headers, values, commas/quotes, empty output, authorization boundary.
4. **Integration tests:** admin download and non-admin denial.

Wait for explicit approval before editing.

## Clarify a bug

**Request:** “The password reset link sometimes fails.”

Inspect token creation/expiry, email URL, routing, and tests. Identify facts separately from hypotheses. Ask only for missing details that change behavior. Continue independent analysis while blocked; do not code against unconfirmed product assumptions.

## Optional progress table

The table defaults OFF. When requested, include it after code-edit progress:

| File / area | Changes |
| --- | --- |
| `src/invoices/export.ts` | Added CSV serialization and escaping. |
| `src/invoices/export.test.ts` | Covered columns and empty results. |

## Git-ready summary

Final Markdown is always English. Example with table enabled:

```markdown
## Summary
- Added an admin-only CSV export with invoice number, date, and total.
- Enforced server-side authorization and covered CSV escaping.

## Files changed
| File / area | Changes |
| --- | --- |
| `src/invoices/export.ts` | Added serializer and download response. |
| `src/invoices/export.test.ts` | Added unit coverage for columns and escaping. |

## Verification
- `npm test -- invoices/export.test.ts` — passed.
```

Only list checks actually run. Omit the table when it is OFF.
