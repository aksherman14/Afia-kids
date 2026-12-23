![AFIA Kids](.github/assets/banner.webp)

# AFIA Kids · Little Language Club

[![release gate](https://github.com/aksherman14/Afia-kids/actions/workflows/release-gate.yml/badge.svg)](https://github.com/aksherman14/Afia-kids/actions/workflows/release-gate.yml) ![Agents](https://img.shields.io/badge/AI%20agents-5-2E3B2A) ![Languages](https://img.shields.io/badge/languages-4-B08A3E) ![Offline](https://img.shields.io/badge/works-offline-2E3B2A)

![PWA](https://img.shields.io/badge/PWA-installable-2E3B2A) ![Offline](https://img.shields.io/badge/offline-ready-2E3B2A) ![Languages](https://img.shields.io/badge/languages-EN%20·%20UZ%20·%20RU%20·%20AR-B08A3E) ![Ads](https://img.shields.io/badge/ads-none-B08A3E)

An ad-free learning app for Muslim families: games, school practice, Quran, duas, stories and parent tools. It runs entirely on the device and works offline after the first open.

**[Open the app → kids.afiaon.com](https://kids.afiaon.com/)**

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

I direct the product and Claude agents do much of the building. The commit history shows which changes they co-wrote.

![Five agents in three stages: build, review and release](.github/assets/agents.webp)

| Agent | Role | Not allowed to |
|---|---|---|
| [Activity builder](.claude/agents/activity-builder.md) | Turns one written spec into one game, lesson or screen | Add ads, trackers or outside links, or weaken a parent lock |
| [Translator](.claude/agents/translator.md) | Completes and checks all four languages, including right-to-left layout | Reword Quran text |
| [Content reviewer](.claude/agents/content-reviewer.md) | Checks Islamic, age and picture rules, and asks for a source for every claim | Edit anything, or give a religious ruling |
| [Release QA](.claude/agents/release-qa.md) | Opens the app in a real browser and grades every issue from Blocker to Low | Edit app code, or loosen a check |
| [Release manager](.claude/agents/release-manager.md) | Writes the release note and names the version to go back to | Merge or publish |

The QA agent has tested major releases since early December 2026. The other four roles were written down as separate agents on December 22, 2026.

### From idea to a family's iPad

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

[Every step, gate and failure in detail](docs/workflow.md)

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
