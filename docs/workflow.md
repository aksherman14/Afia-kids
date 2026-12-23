# How a change reaches a family

Families get every merge to `main` at once, so the checks come before the merge. Each audit runs as one chat per role, with one shared tracker.

```mermaid
flowchart TD
    O[Owner's plan] --> P[Age band planner]
    P --> W[Content writers<br/>and researchers]
    P --> B[Builders, artists<br/>and voice]
    W --> S{{Content standard<br/>check}}
    B --> S
    S -->|incomplete| W
    S -->|complete| A[QA architect<br/>assigns every item]
    A --> L[Linguists and<br/>audio QA]
    A --> C[Curriculum and<br/>Islamic review]
    A --> G[Game QA and<br/>eight reviewers]
    A --> D[Design and<br/>family data QA]
    L --> T[(Shared tracker)]
    C --> T
    G --> T
    D --> T
    T --> F[Frontend engineer]
    F --> I[Integrator]
    I --> R{{Release gate<br/>160+ browser checks}}
    R -->|Blocker or High| F
    R -->|pass| V{{Release director<br/>retests independently}}
    V -->|not ready| F
    V -->|ready| M{{Owner merges}}
    M --> X[Live on every device]
```

## Step by step

| Step | Starts when | Who | Produces | Gate to pass |
|---|---|---|---|---|
| 1. Plan | The owner has an idea | Age band planner | Ages, limits and tools | Every number has a source |
| 2. Create | The plan is set | Writers, researchers, builders, artists, voice | Drafts on their own branches | Content standard: ages, art, text, audio, sources |
| 3. Assign | Drafts are complete | QA architect | A tracker row for every item | Every row has an owner and an expected result |
| 4. Review | Rows are assigned | Linguists, curriculum, Islamic, audio, game, design and family QA | Findings with evidence | Every row has a status |
| 5. Fix | Findings are confirmed | Frontend engineer | Fix and regression check | Reproduced before, passing after |
| 6. Combine | Fixes are ready | Integrator | One build and a release note | All test suites pass together |
| 7. Gate | A pull request is opened | `release gate` workflow, Regression tester | Report and pictures | No Blocker or High |
| 8. Decide | The gate is green | Release director | Ready or not ready | Fixes seen working by someone who didn't write them |
| 9. Release | The owner merges | GitHub Pages | "New version ready" in the app | The live app opens, one game works, offline works |

## When something goes wrong

| What happens | Response |
|---|---|
| A reviewer is unsure | It counts as not passed. A native speaker, teacher or scholar decides. |
| Two branches change the same file | The integrator asks both owners. Nothing is dropped silently. |
| The gate finds a Blocker or High | Back to the engineer, then the same area is tested again. |
| Something can't be tested | It is marked Blocked with the reason, and listed in the release note. |
| A problem appears after release | Revert the merge. Devices pick up the earlier build as a new update. |

## What only a person can do

- Sign off Islamic content, as a qualified scholar.
- Confirm wording as a native speaker, and signs as a fluent signer.
- Test on a real iPad.
- Approve and merge a release.

## Run it

Open the repo in Claude Code and ask for an agent by name, for example *"Use linguist-uzbek with the shared brief."* Start each role in its own chat, and give them all the same tracker.

```bash
python3 qa/run_qa.py --quick    # what the gate runs, about 8 minutes
python3 qa/run_qa.py            # full run, before a big release
```
