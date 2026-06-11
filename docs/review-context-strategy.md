# Review Context Strategy

The Groq review model may support a large context window, but a long pull request can still exceed practical review limits. The bot should treat the context window as a budget, not as a target to fill.

## Recommended Approach

1. Build a file manifest from the pull request diff.
2. Drop generated files, lockfiles, build output, snapshots, and minified assets by default.
3. Rank files by risk:
   - security-sensitive code
   - authorization and identity paths
   - data writes and migrations
   - public request handlers
   - shared business logic
   - tests and docs
4. Send the highest-risk diff chunks first.
5. Ask the model for structured JSON findings only.
6. Validate every model finding against changed lines before posting.
7. If the diff is still too large, run staged reviews per file group and merge the top findings.

## Practical Token Budget

For a 130K token context window, reserve budget roughly like this:

- 10K tokens for system and review instructions.
- 10K tokens for repository and PR metadata.
- 90K tokens for ranked diff chunks.
- 20K tokens for model reasoning space and JSON response.

The bot should stop adding diff chunks before the prompt is full. Full prompts often reduce review quality because the model has less room to compare risks and produce precise comments.

## Future Bot Enhancements

- Read `.github/CODE_REVIEW_INSTRUCTIONS.md` from the target repository base branch.
- Summarize unchanged local context separately from changed lines.
- Cache file summaries by base commit.
- Split very large PRs into multiple model calls by risk group.
- Deduplicate findings across chunks before creating the GitHub review.
- Add a `max_files` and `risk_profile` input to the reusable workflow.
