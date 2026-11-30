# `dev-workflow` for Codex — examples

**Languages:** [English](./README.md) | [Polski](./README.pl.md)

## Feature ticket

**Ticket:** “Add a CSV export button to the invoices page. Only admins can export. CSV must include invoice number, date, and total.”

The skill first inspects the invoice page, authorization patterns, CSV helpers, and tests. It proposes acceptance criteria and asks only unresolved product questions, such as the date format when repository conventions do not answer it.

Its pre-approval plan follows the required order:

1. **New logic:** CSV serializer with escaping; downloadable response.
2. **Changes to existing logic:** invoice-page action; server-side admin authorization.
3. **Unit tests:** headers, values, escaping, empty results, and applicable authorization boundary.
4. **Integration tests:** successful admin download and non-admin denial.

It then waits for approval before changing files.

## Bug with incomplete details

**Request:** “The password reset link sometimes fails.”

Inspect token generation/expiry, mail URL construction, routing, and relevant tests. Separate observed facts from hypotheses. Ask for the exact failure or timing only if needed to choose behavior. Continue independent inspection while blocked, but do not implement a product decision based on an unstated assumption.

## Optional progress table

The table defaults OFF. If requested, include it after code-edit progress:

| File / area | Changes |
| --- | --- |
| `src/invoices/export.ts` | Added CSV serialization and escaping. |
| `src/invoices/export.test.ts` | Covered columns, quoted values, and empty rows. |

## Final Git-ready summary

The final summary is always in English. Example with the optional table enabled:

```markdown
## Summary
- Added an admin-only CSV export for invoices with invoice number, date, and total.
- Enforced server-side authorization and covered CSV escaping and empty results.

## Files changed
| File / area | Changes |
| --- | --- |
| `src/invoices/export.ts` | Added CSV serialization and download response handling. |
| `src/invoices/export.test.ts` | Added unit tests for columns, escaping, and empty results. |

## Verification
- `pytest tests/invoices/test_export.py` — passed.
- `pytest tests/invoices/test_export_integration.py` — passed.
```

Only include commands that were actually run. When the table is OFF, omit `Files changed`.
