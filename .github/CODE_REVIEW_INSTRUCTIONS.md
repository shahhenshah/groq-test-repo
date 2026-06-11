# Code Review Instructions

This repository is used to test an automated Groq-powered pull request reviewer.

## Review Goals

The reviewer should identify actionable problems introduced by the pull request diff. The highest-value findings are security, authorization, correctness, data integrity, and reliability issues.

## Comment Policy

- Comment only on changed lines.
- Prefer fewer high-confidence comments over many speculative comments.
- Include the risk, the triggering scenario, and a concrete fix direction.
- Do not comment on formatting, naming, or broad refactors unless they create a concrete risk.

## Security Checklist

- User input must not be interpolated into SQL or shell commands.
- User-controlled HTML must be escaped or sanitized before rendering.
- Mutating actions must verify the current user's authorization.
- Pagination and limits must be bounded.
- Secrets must never be logged, rendered, or committed.

## Context Policy

When the diff is large, review only the highest-risk files first. Prefer changed application code over tests, generated files, lockfiles, snapshots, and build artifacts.
