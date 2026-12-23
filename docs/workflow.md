# How a change reaches a family

Families get every merge to `main` at once, so the checks come before the merge.

```mermaid
flowchart TD
    S[Owner writes a spec] --> B[Activity builder]
    B --> T[Translator]
    T --> C{{Content reviewer}}
    C -->|rule broken| B
    C -->|pass| PR[Pull request]
    PR --> G{{Release gate<br/>160+ browser checks}}
    G -->|Blocker or High| B
    G -->|pass| M[Release manager<br/>writes the note]
    M --> O{{Owner approves}}
    O -->|changes| B
    O -->|merge| L[Live on every device<br/>as an update]
    L --> V[Check the live app]
    V -->|problem| X[Go back to the<br/>last good version]
```

## Step by step

| Step | Starts when | Who | Produces | Gate to pass |
|---|---|---|---|---|
| 1. Build | The owner writes a spec | Activity builder | A branch | Opens at a young and an older age |
| 2. Translate | New text was added | Translator | All four languages | No missing or untranslated text |
| 3. Review content | Text, art or audio changed | Content reviewer | Pass, or problems with the rule broken | No hard rule broken, and every claim has a source |
| 4. Test | A pull request is opened | `release gate` workflow, then Release QA | Report and screenshots | No Blocker or High |
| 5. Prepare | Tests pass | Release manager | Release note | New version number in `index.html` and `sw.js` |
| 6. Release | The owner merges | GitHub Pages | "New version ready" in the app | The live app opens, one game works, offline works |
| 7. Watch | Every Monday | `release gate` workflow | Fresh report | Still no Blocker or High |

## When something goes wrong

| What happens | Response |
|---|---|
| A test finds a Blocker or High | The gate turns red. Back to the builder, then retest the same area. |
| The content reviewer is unsure | It counts as not passed. A qualified person decides. |
| A problem appears after release | Revert the merge. Devices pick up the earlier build as a new update. |
| Something can't be tested here | It is listed in the release note, such as Safari on a real iPad. |

## What only a person can do

- Approve and merge a release.
- Decide religious questions, with a qualified scholar.
- Confirm Uzbek, Russian and Arabic wording as a native speaker.
- Test on a real iPad.

## Run it

Open the repo in Claude Code and ask for an agent by name, for example *"Use release-qa on this branch."*

```bash
python3 qa/run_qa.py --quick    # what the gate runs, about 8 minutes
python3 qa/run_qa.py            # full run, before a big release
```
