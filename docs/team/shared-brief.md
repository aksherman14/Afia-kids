# Shared brief for every audit agent

Give this to each agent together with its own file. Use one chat per role and one shared tracker across all chats.

## Scope

Work on the existing app at https://kids.afiaon.com/. Use the live site, the code, the content catalogs and the built-in test family. Use disposable profiles for anything that changes data.

Check every page and every single learning item in your scope. That includes screens without their own URL, screens for one age or role, dialogs, loading and error states, questions, letter forms, audio clips and game levels. A sample can reveal a defect, but full coverage needs a result for each item.

## What a finding must contain

| Field | Example |
|---|---|
| ID | `LING-012` |
| Where | Screen or activity, and how to reach it |
| Who | Role, and age or grade |
| Language, device, browser | When it matters |
| Expected and actual result | What should happen, and what did |
| Evidence | Screenshot, recording or exact input |
| Severity | Blocker, High, Medium or Low |
| Proposed fix | What to change, and where |

## Statuses

| Status | Meaning |
|---|---|
| Pending | Not checked yet |
| Passed | Checked, and right |
| Failed | Checked, and wrong |
| Blocked | Can't be checked, with the exact reason |
| Fixed awaiting retest | Changed, but nobody else has checked it |
| Verified | Another agent saw it working on the build under review |

## Rules

1. Opening a page proves only that it opened. Audio, tracing, answers and progress are separate checks.
2. Report real counts, and list what is still pending or blocked.
3. If something is out of reach, name the blocker and carry on with the rest.
4. Changes go to a review branch. The agent who fixes something never verifies it.
5. When a native speaker, teacher, scholar or the owner must decide, say exactly what the question is.
6. Finish with the work done, the evidence, the changes and the next role.
