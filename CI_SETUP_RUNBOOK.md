# CI Setup Runbook — the GitHub-side steps

Everything in the repo (linter, tests, workflow, README) is done and committed. These are the steps that need **your GitHub account** — do them in order.

Throughout, replace `OWNER` with your GitHub username and `REPO` with your repository name (e.g. `blog-posts-app`).

---

## 1. Create the empty GitHub repo and push

1. On <https://github.com/new>, create a repository named `REPO`. **Do not** add a README, `.gitignore`, or license (the repo already has them — an empty remote avoids merge conflicts).
2. Back in the project folder, connect and push:

```bash
git remote add origin https://github.com/OWNER/REPO.git
git push -u origin main
```

3. Open the **Actions** tab — the `CI` workflow should run on that first push and go green (3 jobs). The **Build** job's summary will have a downloadable `blog-api-package` artifact (the `.tgz`).

## 2. Fix the README badge

Edit `README.md`, replace the two `OWNER/REPO` placeholders in the badge URL with your real values, then commit and push:

```bash
git add README.md
git commit -m "docs: point CI badge at the real repo"
git push
```

The badge should render a green **CI · passing**.

## 3. Turn on branch protection (require all 3 checks)

> The status checks only appear in the list *after* the workflow has run at least once (step 1), so do this after the first green run.

Repo **Settings → Branches → Add branch ruleset** (or "Add rule" on the classic UI) for `main`:
- ✅ **Require a pull request before merging**
- ✅ **Require status checks to pass before merging**
  - Search and add all three: **Install & Lint**, **Test**, **Build**
- ✅ **Require branches to be up to date before merging** (recommended)
- Save.

## 4. Demonstration PR #1 — a failing test blocks the merge

```bash
git checkout -b demo/failing-test
```

Edit `tests/app.test.js` — in the "welcome payload" test, change the expected version so it no longer matches what the app returns:

```js
      version: '1.0.0',   // <-- change this line to:
      version: '2.0.0',   // deliberately wrong: the app returns 1.0.0, so the test fails
```

```bash
git add tests/app.test.js
git commit -m "test: deliberately break a test to prove CI blocks it"
git push -u origin demo/failing-test
```

Open a PR into `main`. **Expected:** the **Test** check fails, **Build** never runs, and the PR shows **"Merging is blocked"**. Screenshot it — that's deliverable PR link #1.

**Then fix it:** revert that one line back to `'1.0.0'`, commit, push to the same branch. All three checks go green and the PR becomes mergeable. Merge it.

## 5. Demonstration PR #2 — a lint violation blocks the merge

```bash
git checkout main && git pull
git checkout -b demo/lint-break
```

Add an unused variable to the top of `src/app.js` (right after the `require` lines):

```js
const unusedVariable = 42; // ESLint no-unused-vars will fail on this
```

```bash
git add src/app.js
git commit -m "chore: introduce a lint violation to prove CI blocks it"
git push -u origin demo/lint-break
```

Open a PR into `main`. **Expected:** the **Install & Lint** check fails, so **Test** and **Build** never start. PR blocked. Screenshot — that's deliverable PR link #2.

**Then fix it:** delete that line, commit, push. Pipeline green, PR mergeable. Merge it.

## 6. Finish the write-up

Paste the two PR URLs and what you observed into `PIPELINE_WRITEUP.md` (the real regex finding is already documented there from the actual setup).

---

### Deliverables checklist
- [ ] Repo link (or invite if private)
- [ ] PR link #1 — blocked by failing test, then fixed & merged
- [ ] PR link #2 — blocked by lint violation, then fixed & merged
- [ ] `PIPELINE_WRITEUP.md` completed with both PR links
- [ ] README shows the green CI badge + "How CI works here" section
