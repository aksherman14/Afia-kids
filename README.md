![AFIA Kids](.github/assets/banner.webp)

# AFIA Kids · Little Language Club

[![release gate](https://github.com/aksherman14/Afia-kids/actions/workflows/release-gate.yml/badge.svg)](https://github.com/aksherman14/Afia-kids/actions/workflows/release-gate.yml) ![Agents](https://img.shields.io/badge/AI%20agents-42-2E3B2A) ![Languages](https://img.shields.io/badge/languages-4-B08A3E) ![Offline](https://img.shields.io/badge/works-offline-2E3B2A)

![PWA](https://img.shields.io/badge/PWA-installable-2E3B2A) ![Ads](https://img.shields.io/badge/ads-none-B08A3E)

An ad-free learning app for Muslim families: games, school practice, Quran, duas, stories and parent tools. It runs entirely on the device and works offline after the first open.

**[Open the app → kids.afiaon.com](https://kids.afiaon.com/)**

## At a glance

| | |
|---|---|
| **The problem** | Families want one safe app for school, languages and Quran, and every answer has to be right. |
| **What this does** | 120 activities in four languages, with no ads, working offline. |
| **The team** | 42 agents: auditors, linguists, game testers, writers, artists and builders |
| **What keeps it safe** | A release gate tests every change in a real browser and blocks serious faults. |
| **Who decides** | Scholars, native speakers and the owner make the final calls. |
| **Proof** | The [live app](https://kids.afiaon.com/) |

## What's inside

- **120 activities** across math, reading, spelling, science, history, geography, money, coding and logic. Levels adjust to how well each child is doing.
- **Quran reader** with recitation, translation and a choice of reciter.
- **Stories** of the prophets and of great Muslims, written for different ages.
- **Four languages:** English, Uzbek, Russian and Arabic, with full right-to-left layout.
- **Parent tools** behind a PIN: profiles for each child, time limits, goals and progress reports.
- **Private by design:** no email is needed to sign up, and progress is stored on the device.

## Screens

| | |
|---|---|
| ![Pick a category](.github/assets/play.webp)<br>**Pick a category** | ![Play and practise](.github/assets/ten.webp)<br>**Play and practise** |
| ![Games by subject](.github/assets/math.webp)<br>**Games by subject** | ![Stories of great Muslims](.github/assets/stories.webp)<br>**Stories of great Muslims** |

## Built by a team of AI agents

I direct the product. A team of **42 specialist Claude agents** writes, builds, checks and releases it, each with one job. They share one tracker, and the agent who fixes something never approves it.

![42 agents in five groups: lead and audit, language and sound, game testing, content, design and build](.github/assets/agents.webp)

### From idea to a family's iPad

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

Islamic content also needs a real scholar's sign-off, and languages need native speakers. No agent replaces them.

### The full team

**Lead and audit**

| Agent | Job | Work so far |
|---|---|---|
| [Principal QA architect](.claude/agents/qa-architect.md) | Owns the master inventory, the shared tracker and who checks what. | 39,990 tracked checks |
| [Curriculum inspector](.claude/agents/curriculum-inspector.md) | Reviews every lesson, question and answer as if a school district were deciding. | 8,779 checks on 1,781 items |
| [Standards auditor](.claude/agents/standards-auditor.md) | Compares the app with state and district standards, skill by skill. | 150 skills mapped, 63,000 math items machine-checked |
| [Quran and Islamic content editor](.claude/agents/quran-islamic-editor.md) | Checks Quran text, recitation, duas, stories and sources. | Brief by the owner |
| [Family, school and data QA](.claude/agents/family-data-qa.md) | Tests profiles, PINs, approvals, reports, backup and school workflows. | 99 account checks |
| [Regression tester](.claude/agents/release-qa.md) | Runs the full automated suite and grades every issue. | 160+ browser checks each run |
| [Independent release director](.claude/agents/release-director.md) | Retests fixes independently and says whether a build is ready. | 360 activity opens, 53 screens |

**Language and sound**

| Agent | Job | Work so far |
|---|---|---|
| [English linguist](.claude/agents/linguist-english.md) | Verifies every English letter, sound, word, picture and answer. | Part of 3,393 language checks |
| [Uzbek linguist](.claude/agents/linguist-uzbek.md) | Verifies every Uzbek letter, sound, word, picture and answer. | Part of 3,393 language checks |
| [Russian linguist](.claude/agents/linguist-russian.md) | Verifies every Russian letter, sound, word, picture and answer. | Part of 3,393 language checks |
| [Arabic linguist](.claude/agents/linguist-arabic.md) | Verifies every Arabic letter, sound, word, picture and answer. | Part of 3,393 language checks |
| [Sign language reviewer](.claude/agents/linguist-asl.md) | Verifies every sign, fingerspelled letter and number. | Letters and numbers checked |
| [World languages reviewer](.claude/agents/linguist-world-languages.md) | Reviews Spanish, French, Turkish, Urdu, Hindi and Chinese in Language Explorer. | Brief by the owner |
| [Vocabulary source checker](.claude/agents/vocabulary-checker.md) | Checks every word against an approved dictionary entry. | 194 words in the source list |
| [Audio and speech QA](.claude/agents/audio-speech-qa.md) | Tests every voice clip, sound and audio button. | 16,402 clips measured |
| [Voice producer](.claude/agents/voice-producer.md) | Lists missing recordings and produces the voice clips. | 2,100+ clips in one run |

**Game testing**

| Agent | Job | Work so far |
|---|---|---|
| [Game and learning interaction QA](.claude/agents/game-qa.md) | Plays every game and checks each rule, level and reward. | 7,740 rows, 447 game runs |
| [Action games reviewer](.claude/agents/game-review-action.md) | Plays and simplifies snake, archery, stack, merge, Ibrahim's Journey and family games. | About 250 findings across the eight |
| [Math and money games reviewer](.claude/agents/game-review-math-money.md) | Plays and simplifies number, fraction, money and measuring games. | About 250 findings across the eight |
| [Logic and coding games reviewer](.claude/agents/game-review-logic-coding.md) | Plays and simplifies puzzles, patterns, sequences and first coding games. | About 250 findings across the eight |
| [Word and reading games reviewer](.claude/agents/game-review-words-reading.md) | Plays and simplifies spelling, word building and reading games. | About 250 findings across the eight |
| [Science, history and geography games reviewer](.claude/agents/game-review-science-history.md) | Plays and simplifies science, history and map games. | About 250 findings across the eight |
| [Little ones games reviewer](.claude/agents/game-review-little-ones.md) | Plays and simplifies ages 2 to 5, where a child can't read yet. | About 250 findings across the eight |
| [Language room games reviewer](.claude/agents/game-review-world-language.md) | Plays and simplifies games inside the language rooms. | About 250 findings across the eight |
| [Lessons, quizzes and careers reviewer](.claude/agents/game-review-lessons.md) | Plays and simplifies quizzes, lessons, early learning cards and the careers explorer. | About 250 findings across the eight |

**Content**

| Agent | Job | Work so far |
|---|---|---|
| [Companions writer](.claude/agents/muslim100-companions.md) | Writes sourced life stories of the Prophet's family and Companions. | 5 stories, 17 chapters drafted |
| [Early scholars writer](.claude/agents/muslim100-early-scholars.md) | Writes sourced life stories of scholars and rulers up to about the year 1000. | 23 stories, 69 chapters drafted |
| [Medieval era writer](.claude/agents/muslim100-medieval.md) | Writes sourced life stories of figures from about 1000 to 1700. | 31 figures, 89 chapters drafted |
| [Modern era writer](.claude/agents/muslim100-modern.md) | Writes sourced life stories of figures from 1700 to today. | 11 stories, 33 chapters drafted |
| [Biography and sports writer](.claude/agents/biography-sports-writer.md) | Writes sourced biography chapters and sports lessons. | 116 chapters on 39 people |
| [Careers and colleges researcher](.claude/agents/careers-college-researcher.md) | Researches jobs, colleges, costs and scholarships by age. | 119 jobs, colleges in 50 states and D.C. |
| [Qaida path builder](.claude/agents/qaida-builder.md) | Builds the step-by-step Arabic reading path. | 18-lesson path in preview |
| [Age band planner](.claude/agents/age-band-planner.md) | Sets what each age sees, how long texts are and which tools appear. | 7 age bands with sources |
| [Content standards keeper](.claude/agents/content-standards-keeper.md) | Checks that every new item has ages, art, text, audio and sources. | Standard v1, checked by code |

**Design and build**

| Agent | Job | Work so far |
|---|---|---|
| [Principal product designer](.claude/agents/product-designer.md) | Improves every screen's clarity, look and accessibility. | 88 screens and states at 3 sizes |
| [Principal frontend engineer](.claude/agents/frontend-engineer.md) | Reproduces confirmed defects and fixes them at the source. | 32 regression checks added |
| [Activity builder](.claude/agents/activity-builder.md) | Builds or changes a game, lesson or screen from one written spec. | 120 activities in the app |
| [Navigation builder](.claude/agents/navigation-builder.md) | Makes moving around the app effortless. | Path shown on every screen |
| [School and teacher tools builder](.claude/agents/school-builder.md) | Builds classes, homework, term plans and teacher tools. | Class, homework and report loop |
| [Age band illustrator](.claude/agents/age-band-illustrator.md) | Makes artwork in a different style for each age group. | 660+ pictures for ages 14 to 18 |
| [Badge designer](.claude/agents/badge-designer.md) | Designs badges that suit each age. | 6 looks, 114 surah badges |
| [Integrator](.claude/agents/integrator.md) | Combines finished branches into one tested build. | 10+ branches combined |

"Brief by the owner" means the role is written and ready, and its results aren't recorded here yet. Drafts and audit fixes wait on review branches until they are approved.

**Use the team again:** open the repo in Claude Code and ask for an agent by name, with the [shared brief](docs/team/shared-brief.md). [Every step, gate and failure](docs/workflow.md)

## Install on an iPad or iPhone

1. Open **https://kids.afiaon.com/** in **Safari**.
2. Tap **Share** → **Add to Home Screen** → **Add**.
3. Open it from the new icon and create your family. Stay online for a minute the first time so everything is saved for offline use.

Tip: lock the iPad to the app with **Settings → Accessibility → Guided Access**.

## Updates
When a new version is published, the app shows **“New version ready — Update”** the next time it opens with internet. Progress is kept.

## Data
Everything is stored on the device. Use **Parent Tools → Settings → Backup & restore** to keep a copy.

## How it's built

Plain JavaScript, HTML and CSS with no framework. A service worker handles offline use, and GitHub Pages hosts it.

| Path | What it holds |
|---|---|
| `src/` | Source parts: games, stories, Quran reader, parent tools |
| `index.html` | The built app |
| `sw.js` | Service worker for offline use and updates |
| `art/`, `audio/`, `fonts/` | Illustrations, voice clips and typefaces |
| `qa/` | Automated browser tests (Python and Playwright) |
| [`DESIGN.md`](DESIGN.md) | Design tokens, components and route map |

Run the checks with `python3 qa/run_qa.py`, or add `--quick` for a shorter pass.
