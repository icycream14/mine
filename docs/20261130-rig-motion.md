# Character rig and movement correction 0.9.2

User reported awkward assets and motion. Reconciled GitHub origin/main f1b5bc192c612f667765ee580dcc225dd3c1b34c and Sites source c657acde56fd86867353aa9c72034dc99dc0d428. Public GitHub upload explicitly authorized in the current conversation; older checkpoint approval blockers are historical and no longer apply.

Four independent transparent generations: torso, arm, leg, back torso. Sources copied unchanged to dist/assets/rig; originals retained. No collage, sheet or slicing. Metadata records visible alpha bounds; renderer draws every original image in full with its original aspect ratio. This fixes stretching and varying full-body silhouettes. A continuous joint animation replaces independent full-body pose switching for the basic skin. Opposing legs and arm swing follow travelled distance, gait blends into stop, blocked movement does not walk, and menus freeze pose. Shoulder, wrist and held tool use shared transforms. Upward movement uses back torso; horizontal facing mirrors the front torso. Bought skins remain on their existing artwork path, with distance-based footsteps.

Reference cave floor now uses a larger world-anchored texture instead of repeating a complete high-resolution image every 42 pixels. Darker navy peripheral shadow replaces gray wash. This does not claim a full terrain or mineral art replacement.

Automated validation includes check-rig plus all existing suites. Browser preview showed 0.9.2, loaded rig, held tool, back view on upward movement and larger cave floor texture. Actual phone and long-session performance remain unverified. Exact side/front/back hand-drawn direction sets for every skin and all environment art remain unfinished.

Images were generated independently using the built-in image generator. Prompts used existing miner as identity/style reference; torso removes limbs, arm points down with yellow sleeve and brown fist, leg points down with brown boot, back torso removes face/limbs. Each requested one component with transparent background and no collage. Runtime assembly is code animation of separate complete assets.

## 2026-11-30 14:00 KST motion refinement

Kept the four independent rig images and changed only their runtime articulation. Walking cadence now uses a 52 pixel cycle, reduces pendulum leg and arm rotation, lifts only the travelling foot, adds a small opposing horizontal foot offset and lowers vertical torso bounce. Mining recovery now uses a continuous sine curve instead of abrupt piecewise bends while preserving immediate contact damage. check-rig asserts opposing legs, nonnegative single-foot lift, shared grip direction and the previous direction, combat-aim and target-cleanup regressions. All check-*.cjs suites passed after rebuilding the hashed rig asset.

Local Chromium visual capture could not run because the installed wrapper points to a missing browser binary. This is an environment limitation, so foot contact and mining recovery remain visually unverified in this pass. No new images were generated, rejected images were not introduced, and no production deployment occurred before the final 21:00 run.
