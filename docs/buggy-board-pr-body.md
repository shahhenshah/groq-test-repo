# Add simple board feature

## Summary

- Adds a small in-memory board module with create, list, render, search SQL builder, and delete helpers.
- Adds smoke tests for the new board helpers.
- Adds formal review guidance for automated and human code review.

## Validation

- [x] Local Node tests pass with `node --test`.
- [x] The Groq PR review workflow is still configured for `shahhenshah/groq-review-bot`.
- [ ] Security-sensitive paths need careful review.

## Reviewer Notes

Please review this PR as if it were production application code. Focus on security, authorization, data integrity, and correctness. In particular, inspect how user-controlled board fields move through rendering, search, pagination, and deletion paths.

## AI Review Instructions

Use this priority order:

1. Blocking security or data-loss issues.
2. High-confidence correctness bugs.
3. Reliability and edge-case failures.
4. Maintainability issues only when directly actionable.

For each finding, include the concrete risk, the likely runtime scenario, and a specific fix direction. Keep inline comments tied to changed lines.
