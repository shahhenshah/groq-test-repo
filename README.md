# code-reivew-test

Test repository for `shahhenshah/groq-review-bot`.

This repo intentionally contains a GitHub Actions workflow that calls the central Groq code review bot:

```yaml
uses: shahhenshah/groq-review-bot/.github/workflows/review.yml@main
```

## Required Secret

In this test repository, add:

```text
GROQ_API_KEY
```

GitHub path:

```text
Settings -> Secrets and variables -> Actions -> Repository secrets
```

If `shahhenshah/groq-review-bot` is private and this test repo cannot checkout it, also add:

```text
BOT_CHECKOUT_TOKEN
```

That token only needs read-only `Contents` access to the central bot repository.

## Test Flow

1. Push this project to `https://github.com/shahhenshah/groq-test-repo.git`.
2. Make sure the central bot repo has already been pushed to `main`.
3. Add `GROQ_API_KEY` to this test repo.
4. Create a branch.
5. Replace `src/userLookup.js` with `test-fixtures/userLookup.buggy.js`.
6. Open a pull request.

PowerShell commands for the first push:

```powershell
git init -b main
git add .
git commit -m "Add Groq review test repo"
git remote add origin https://github.com/shahhenshah/groq-test-repo.git
git push -u origin main
```

PowerShell commands for step 4-5 after `main` is pushed:

```powershell
git checkout -b trigger-groq-review
Copy-Item -Force test-fixtures/userLookup.buggy.js src/userLookup.js
git add src/userLookup.js
git commit -m "Introduce review test changes"
git push -u origin trigger-groq-review
```

The bot should comment on the PR because the fixture introduces risky code such as string-built SQL, unsafe `innerHTML`, and unbounded page limits.

## Local Test

```bash
npm test
```

## Release Note

The workflow currently points to `@main` for easy first testing. After you tag the central bot repository, change both references to `v1`:

```yaml
uses: shahhenshah/groq-review-bot/.github/workflows/review.yml@v1
with:
  bot_ref: v1
```
