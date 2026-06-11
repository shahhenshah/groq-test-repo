## Summary

- What changed:
- Why this change is needed:
- Main user flow affected:

## Validation

- [ ] I ran the local tests.
- [ ] I checked the changed workflow or configuration paths.
- [ ] I reviewed security-sensitive input, output, and authorization paths.

## Reviewer Notes

Please focus the review on:

- Correctness bugs introduced by this diff.
- Security issues such as injection, XSS, unsafe rendering, secret exposure, and missing authorization.
- Data-loss or data-corruption risks.
- Reliability issues that could break normal user flows.

Please avoid low-value style comments unless they hide a real maintainability or correctness risk.

## AI Review Instructions

Use this priority order:

1. Blocking security or data-loss issues.
2. High-confidence correctness bugs.
3. Reliability and edge-case failures.
4. Maintainability issues only when they are directly actionable.

For each finding, include:

- The concrete risk.
- The likely runtime scenario.
- A small, specific fix direction.

Keep comments tied to changed lines. If no actionable finding exists, say that clearly.
