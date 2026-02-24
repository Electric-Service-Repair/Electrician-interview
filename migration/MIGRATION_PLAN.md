# AiLab Migration Plan: Electrician Interview Sector

## Overview
This document outlines the extraction and absorption of the Electrician Interview Prep App into the AiLab Three-Layer Fortress.

## Directory Mapping
- **Presentation Layer**: `presentation/electrician-interview/`
  - Ported from `src/` and `index.html`. Remains an optional web-build module.
- **Service Layer**: `service/learning/srs-engine.py`
  - Ported SM2 logic and keyword scoring.
  - Added persistence with SHA-256 integrity and Termux-native speech-to-text hooks.
- **Data Layer (Lore)**: `data/lore/electrical-interview/`
  - `questions.json`: Expanded to 106 questions (initial + 100 expansion).
  - `user-progress.json`: Stores SRS state and streaks.

## Integrated CLI Commands (DEATHSTAR)
The `deathstar` router is refactored to support:
- `deathstar interview electrician --mode mock`: Launches a randomized 5-question session.
- `deathstar interview electrician --mode mock --voice`: Enables Termux voice recognition input.
- `deathstar interview electrician --mode srs`: Focuses on due cards based on SM2 algorithm.

## Automation
- **Termux Cron**: Daily 07:30 refresh of due cards with `termux-toast` notifications.
- **Sick Vato Easter Eggs**: Recursive narrative triggers on 30-day streaks and perfect NEC recall sessions.

## Execution
1. Copy `migration/` contents to AiLab root.
2. Register `electrician-interview` in `deathstar` router.
3. Initialize `user-progress.json`.
4. Enable `termux-speech-to-text` permissions.
