# Pipeline Zero — Write-up

**App:** Personal Blog API (Node.js / Express / MongoDB REST API)
**Pipeline:** GitHub Actions — `.github/workflows/ci.yml` (Install & Lint → Test → Build)

## What actually broke when I put a pipeline on my own code

This app had **no linter, no tests, and no git repo** before this project. The interesting part was that the very first lint run failed on code I had shipped and thought was fine.

### 1. The linter caught a real latent bug in my email validation (not hypothetical)

The first time I ran `npm run lint`, ESLint failed with a single error:

```
src/models/User.js
  19:21  error  Unnecessary escape character: \.  no-useless-escape
```

The `User` model validated emails with this regex:

```js
match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Please provide a valid email']
```

Inside the character class `[\w-\.]`, I had escaped the dot as `\.`. That's not just redundant — the `-` sitting between `\w` and `\.` was being read as a **character range**, so the class didn't mean what I assumed. ESLint's `no-useless-escape` is exactly the rule that surfaces this. Following the rule "fix the code, don't disable the rule", I corrected the class to `[\w.-]` (drop the escape, move the hyphen to the end so it is a literal). The lint step then passed cleanly.

I also hit the classic Express gotcha: the error-handling middleware needs a 4-argument signature `(err, req, res, next)`, but `next` is unused, which `no-unused-vars` flags. Rather than silence the rule, I renamed it to `_next` and configured `argsIgnorePattern: '^_'` — the standard "intentionally unused" convention, so the framework still recognises the handler and lint stays honest.

### 2. To make the app testable, I had to refactor it

`src/server.js` connected to MongoDB and called `app.listen()` at import time, so nothing could import the app without opening a DB connection and a port. I split it into `src/app.js` (builds and exports the Express app) and a thin `src/server.js` (connects the DB and listens). That refactor is what made the Supertest suite possible — it also happens to be better structure.

## Proving the pipeline blocks bad code — twice

> Fill in the two PR links after running the demonstration (see `CI_SETUP_RUNBOOK.md`).

### Break #1 — a failing test
- PR: `________________________________________`
- What I changed: introduced a deliberate assertion failure (or changed a real response so a test no longer matches).
- Result: the **Test** job went red, the **Build** job never ran (`needs: test`), and branch protection marked the PR **not mergeable**.
- Fix: reverted the change; all three checks went green and the PR became mergeable.

### Break #2 — a lint violation
- PR: `________________________________________`
- What I changed: introduced a lint violation (e.g. an unused variable).
- Result: the **Install & Lint** job went red, so **Test** and **Build** never started. PR blocked.
- Fix: removed the violation; pipeline green; PR mergeable.

## What this proved
The gating (`needs:`) means a failure in an early stage stops everything after it — no wasted build minutes on code that already failed lint or tests. Branch protection turns "the pipeline is red" into "you physically cannot merge this", which is the whole point.
