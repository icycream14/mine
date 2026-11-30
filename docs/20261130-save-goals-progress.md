# Save and growth goal continuation

User requested continuation of the outstanding mine game work. Fetched origin/main successfully; local HEAD is 30 commits ahead with no remote-only commits at start. Preserved existing unrelated untracked bundle dist/game.bdcb9b4bd1.js.

## Changes

Separated authoritative primary persistence from optional legacy run mirror and cleanup. Previously an exception writing the mirror or removing it marked an already committed save as failed. Backup remains independent; a failed primary write preserves the previous primary and continues to warn. Quota and generic failures receive accurate distinct messages. Recovery rearms later warnings. This addresses a reproducible error path, not a proven explanation of every earlier browser warning.

Added three selectable growth priorities in the quest panel: equipment, mine unlocks and quests. Selection persists and drives the existing town growth hint. Requirements update from current progression. Invalid imported focus falls back to equipment. Existing economy, save key, tool bounds and rewards retained.

## Validation

PASS: check-assets, check-game, check-progression, check-items, check-storage, check-mining, check-motion, check-reference2483, check-storage-failures, check-goals. JavaScript syntax and git diff whitespace checks passed. Rebuilt content-hashed game bundle and HTML reference.

Browser preview showed automatic saving active and restored an exploration at 82 percent battery after reload. Quest goal controls rendered and switching to mine unlocks displayed the next mine and actual level/mining requirements. Physical phone and long-session performance were not tested. No claim of complete specification delivery.

## Continuation and publication

Outstanding art, directional poses, natural terrain, endgame systems and economy/device verification remain governed by the full implementation ledger. Final production publication remains the previously requested 2026-11-30 21:00 Asia/Seoul run. No deployment in this pass.

Earlier automatic approval review rejected public GitHub source/assets publication for missing explicit sharing authorization. No push or alternate publication route attempted. Local changes are reviewable; public upload requires explicit authorization for the source and generated images to icycream14/mine. The previous checkpoint records the rejection.
