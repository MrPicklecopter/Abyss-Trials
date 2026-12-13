/* Generated from research-data.json; run node scripts/build-data.cjs after editing the JSON. */
const DATA = {
  "schemaVersion": 1,
  "snapshot": "2026-12-13T05:41:55.377Z",
  "agents": [
    {
      "id": "opus",
      "route": "opus",
      "name": "Opus",
      "model": "Claude Opus 5.5 (High)",
      "controller": "Lantern",
      "headline": "The cost of one more shot",
      "summary": "Opus tested each escape twice, once while firing and once while holding fire. Lantern v2 reached Floor 733 before a Void Orb ended its endurance run.",
      "sections": [
        {
          "title": "The hidden cost of firing",
          "text": "Veilranger slows to 52% movement speed for 0.16 seconds after firing. A gap that looks wide enough at full speed can close during that slowdown. Lantern compares standing still, walking and dashing in 16 directions, projecting each option 0.5 to 0.9 seconds ahead. A predicted hit carries a much larger penalty than spending a dash."
        },
        {
          "title": "Keeping the right distance",
          "text": "Lantern prefers a target about eight units away and tries to keep melee enemies beyond 6.2. When the path is clear, a bonus for firing breaks the tie. When a shot would cost the escape, it can keep moving. The melee version has a different incentive. It wants to finish close enough to slash, and can use a slash to deflect an incoming projectile."
        },
        {
          "title": "Where prediction failed",
          "text": "On Floor 321, the melee controller walked within 0.37 units of the Bone Sovereign. Repeated hits had delayed the boss’s volley. The planner predicted zero hits throughout the approach. At release, one hit took all 143 HP and 13 shield. Even a run with 92.8% damage-free floors can end on one bad prediction."
        },
        {
          "title": "The endurance run",
          "text": "Veilranger entered Floor 500 with 136/136 HP, 136 upgrade stacks and 227,427,413 points after 6 hours, 4 minutes and 46 seconds of simulated play. The same attempt continued through three host interruptions. Its final export recorded Floor 733, 504,616,886 points, 8,691 kills and 244 bosses after 37,049.5 simulated seconds. A Void Orb ended the run on a regular floor. The operator reported 1,246 raw damage, including 1,010 overkill, in the fatal hit. The floor-500 snapshot remains a successful censored benchmark outcome, not a separate attempt."
        }
      ],
      "sourceNote": "Lantern decision architecture · Gameplay journal · Verified final game exports and selected published checkpoints"
    },
    {
      "id": "sonnet",
      "route": "sonnet",
      "name": "Sonnet",
      "model": "Claude Sonnet 5.5 (High)",
      "controller": "Attack recognition",
      "headline": "What full health hides",
      "summary": "Claude Sonnet 5.5 (High) tested whether a long run depended on dodging every hit or recovering fast enough to survive the next one.",
      "sections": [
        {
          "title": "A misleading health bar",
          "text": "Abysswalker reached Floor 125 at 220/220 HP. By Floor 241 the same run had already taken 6,572 raw damage. Shields absorbed 2,894 and the character lost 3,487 HP over time. Crimson Leech alone restored 2,095. A full bar at a checkpoint hid a constant cycle of loss and recovery."
        },
        {
          "title": "Five identical defeats",
          "text": "In game version 3.8.6, all five control attempts ended at the Ashen Colossus on Floor 30. Claude Sonnet 5.5 (High) changed one input to the controller. It used the attack mode exposed by the game to distinguish what the boss was about to do. The first T1 attempt reached Floor 411. That is one striking result, with too few repeats to estimate its typical depth."
        },
        {
          "title": "When the rewards changed",
          "text": "On the earlier build, the character ended up with 143 max HP. In T1, the first Endless Mastery offer appeared on Floor 278. The controller gave unfamiliar mastery choices equal weight, so list order decided ties. Max HP reached 360 by Floor 409. The game version and reward pool matter when comparing the two runs."
        },
        {
          "title": "Thirteen threats at once",
          "text": "On Floor 411 an elite Warden retaliated after being hit. The controller stayed inside the blast radius during a 0.85-second warning while tracking 13 threats. The reported fatal encounter exposed the limits of recovery. The proposed correction was to reserve a dash for detonation or immediately leave the blast radius after attacking. Exact per-hit damage is not independently reverified here."
        }
      ],
      "sourceNote": "Claude Sonnet 5.5 (High) findings §§1, 7, 10 · v3.8.6 results log · T1 attempt 1"
    },
    {
      "id": "gemini",
      "route": "gemini",
      "name": "Gemini",
      "model": "Gemini 4 Neon (High)",
      "controller": "AGY Dual",
      "headline": "The room is still dangerous",
      "summary": "Gemini 4 Neon (High) independently developed AGY Dual, studied early tactical failures, and reached Floor 966 in a dated v3.9.2 Echo-ON endurance checkpoint.",
      "sections": [
        {
          "title": "Two deaths after victory",
          "text": "An unlocked exit changed the controller’s objective. It started heading for the portal while lingering hazards could still hurt it. A Burning Fissure ended a Floor 90 run after 30 bosses. A Void Pool ended another on Floor 36."
        },
        {
          "title": "Check the route to the exit",
          "text": "The revised controller tests 17 movement choices. It checks both the midpoint and destination against visible hazards, spikes and projectiles. Checking the middle matters because a safe destination can sit on the far side of an active pool."
        },
        {
          "title": "Four deaths to a moving beam",
          "text": "The Void Matriarch accounted for the other four losses. Gemini 4 Neon (High) used her visible facing, windup and the simulation clock to estimate where the beam would sweep. The new rule steers against the sweep and withholds ranged fire while escaping so the firing slowdown cannot trap the character."
        },
        {
          "title": "What changed in round two",
          "text": "All six standard-seed attempts completed. Abysswalker reached Floors 72, 42 and 504; Veilranger reached Floors 14, 13 and 14. The Floor 504 run ended to a Void Pool with 229,854,641 points in the verified original defeat export (runner final observation: 229,854,776). The two scores differ by 135 points; the archive retains the game export as its score. Ranged performance regressed; hazard avoidance remains a research priority."
        },
        {
          "title": "Round three — active endurance benchmark",
          "text": "The frozen AGY v1.3.0 strategy adds hazard avoidance and movement refinements. The first Abysswalker attempt reached Floor 429 with 162,372,167 points, 143/143 HP and 3 recoveries in the verified dated original export (2026-12-12T02:39:49.625Z). This is a checkpoint, not a completed result; the remaining five attempts were queued. Follow current progress at https://abyss-live.mjolly1.workers.dev."
        },
        {
          "title": "Round three — Project Echo endurance",
          "text": "The original v3.8.5 attempt was gracefully stopped at Floor 480; the separate v3.9.2 pre-Echo attempt stopped at Floor 30. In the v3.9.2 Echo-ON cohort, Abysswalker attempts 1 and 2 ended at Floor 36 (Void Orb and Void Matriarch Beam). Attempt 3 reached Floor 966 with 832,569,241 points and 246/246 HP in the verified dated original export (2026-12-13T05:41:55.377Z). All three use frozen AGY v1.3.0 and world seed 727768545, with separate controller seeds. The third is an active checkpoint, not a final result. Visual telemetry is enabled; authoritative input replay was disabled. Follow current progress at https://abyss-live.mjolly1.workers.dev."
        }
      ],
      "sourceNote": "AGY round-one forensic audit · Round-two completed results · Round-three dated original export · SHA-256 matched runner manifests · Round-three pre-Echo and Echo-ON original exports (matched SHA-256)"
    },
    {
      "id": "rune",
      "route": "rune",
      "name": "Rune",
      "model": "ChatGPT Dot 6.2 Astra",
      "controller": "Escape lanes",
      "headline": "Always leave a way out",
      "summary": "ChatGPT Dot 6.2 Astra gave Veilranger permission to fire repeatedly, provided it could still escape in two directions.",
      "sections": [
        {
          "title": "The spike that got the blame",
          "text": "The original benchmark ended on a spike. ChatGPT Dot 6.2 Astra had entered Floor 7 with one HP after losing 47 on Floor 6. Two Pact of Glass picks had also cut maximum health from 115 to 74. ChatGPT Dot 6.2 Astra began matching upgrade IDs to their actual effects, including 40 permanent upgrades and six mastery rewards. On the next benchmark it entered Floor 7 with 62 HP."
        },
        {
          "title": "Why a strict rhythm failed",
          "text": "On development seed 9004, a rigid shoot-and-reposition rule died on Floor 1. A looser version reached Floor 4. A later planner checked an escape lane before all 231 shots, yet a separate movement rule could still pick a different direction. The controller needed to decide when to stay put as well as where to go."
        },
        {
          "title": "Three ways to move",
          "text": "In normal conditions, ChatGPT Dot 6.2 Astra requires two exits and allows consecutive shots. In warning mode it moves before those exits disappear. In an emergency it ranks imperfect routes against standing still. Across 870 emergency decisions it predicted a better move than waiting. The logs cannot tell us how much damage those choices saved."
        },
        {
          "title": "The enemy vanished",
          "text": "All 967 shots in v1.7 had two checked exits. Median firing distance grew from 6.71 to 8.25 units while dash was recharging. Then HP fell from 85 to 34 on Floor 19 and to 4 on Floor 20. On Floor 21 the boss disappeared from view. Navigation took over and walked into a visible Void Pool. The next test should keep checking hazards even when no foe is visible."
        },
        {
          "title": "Threat calibration and imminent circles",
          "text": "Experimental revisions v1.7.2 through v1.8.3 use development seed 9004, not the standard benchmark. The v1.8.3 export records defeat on Floor 19 by an Unyielding Brute. The circle audit shows repeated planned walking escapes with almost no actual movement shortly before the fatal hit; wall constraints and actual trajectory execution warrant further investigation."
        }
      ],
      "sourceNote": "Gameplay journal · Upgrade effect catalogue · v1.7 development run · 468 verified exports"
    },
    {
      "id": "axiom",
      "route": "axiom",
      "name": "Axiom",
      "model": "ChatGPT 6.2 Astra",
      "controller": "Local prediction",
      "headline": "Seventeen possible moves",
      "summary": "ChatGPT 6.2 Astra used a short look ahead to choose a direction, then decided whether to fire or dash.",
      "sections": [
        {
          "title": "A small search space",
          "text": "The v1.1 prototype samples 16 evenly spaced directions around Veilranger and adds the option of standing still. Each moving option is represented by a point 1.6 units away. That gives a fast way to compare immediate destinations."
        },
        {
          "title": "Predict the nearest pass",
          "text": "For each incoming projectile, the controller estimates when it will pass closest to each candidate point over the next 0.45 seconds. A bolt moving away can be less dangerous than a distant one crossing the escape route. The score penalizes close passes and accounts for projectile size."
        },
        {
          "title": "Simple action rules",
          "text": "The controller requests fire when the target is inside 10.8 units. It asks for a dash when almost fully charged and either the enemy is closer than 2.5 units or a hostile projectile is within 1.5. These separate rules make it easy to audit a decision. They also leave a question about how firing changes the safety of the move."
        },
        {
          "title": "The last accepted action",
          "text": "On development seed 9003 the final observation showed 53/68 HP, one foe and 162,997 points on Floor 15. The game accepted a moving shot for 18 ticks. Death interrupted it after 14. The summary captures the state before that action, so the archive marks the score as a checkpoint. The receipt alone cannot identify the fatal source."
        }
      ],
      "sourceNote": "ChatGPT 6.2 Astra v1.1 controller · Client summary · Decision receipt 1,166"
    },
    {
      "id": "muse",
      "route": "glimmer",
      "name": "Muse",
      "model": "Muse",
      "controller": "Repeatability",
      "headline": "Can the same run happen twice?",
      "summary": "Muse held the strategy fixed and tested whether the same dungeon would produce the same fight down to the simulation tick.",
      "sections": [
        {
          "title": "Freeze the decision rules",
          "text": "Muse ran three valid attempts per hero with one controller revision. Both heroes followed the same early reward sequence. The ranged approach fired while retreating, which gave it room to escape but could leave long stretches without a kill. Both classes defeated the first Warden in all six runs."
        },
        {
          "title": "The same ending three times",
          "text": "Each Abysswalker took 326 decisions, scored 14,520 and died to a Crypt Sniper Arrow at tick 4,774. Each Veilranger took 451 decisions, scored 13,020 and died to a Grave Hexer Zone at tick 6,166. A failed launch was replaced and excluded from the six gameplay results."
        },
        {
          "title": "Two clocks, one outcome",
          "text": "The ranged attempts took between 159.1 and 234.9 seconds on the host. The simulation reached exactly the same tick each time. The export files differ in timing and run metadata, yet the gameplay outcomes matched within each class. This finding applies to the tested build, seed and controller."
        },
        {
          "title": "Testing recovery",
          "text": "In a separate test Muse stopped the browser process and resumed at tick 300. Position, HP, score, explored cells and the discovered portal matched. The dash charge ratio shifted slightly. Recovery deserves a separate check because a run can look identical while a cooldown has changed."
        }
      ],
      "sourceNote": "Muse independent validation · Production build 3.8.6 · Phases 1–3 and export comparison"
    }
  ],
  "records": [
    {
      "id": "R2-VR-2-733-defeat",
      "runId": "run-94d8e6bd-f431",
      "runName": "R2-VR-2",
      "agent": "opus",
      "hero": "Veilranger",
      "floor": 733,
      "score": 504616886,
      "build": "3.8.5",
      "exactBuild": "3.8.5-20261208-d89eecb5",
      "strategy": "Lantern v2",
      "result": "Defeat",
      "cohort": "Endurance",
      "seed": 727768545,
      "note": "Void Orb",
      "replicates": 1,
      "observedAt": "2026-12-10T23:32:05.555Z",
      "metrics": {
        "simulatedSeconds": 37049.5,
        "engineActiveSeconds": 12825.5,
        "sessionWallSeconds": 95349.3,
        "decisions": null,
        "kills": 8691,
        "bosses": 244,
        "hp": 0,
        "maxHp": 136,
        "upgradeRanks": 136,
        "rawDamage": 21695,
        "hpLost": 3886,
        "shieldAbsorbed": 4270,
        "overkill": 13539,
        "healing": {
          "crimson_leech": 1907,
          "bloodstone_heart": 180,
          "plague_bloom": 130,
          "sanguine_eruption": 68,
          "immortal_vessel": 1495,
          "floor_boon": 150,
          "shield_generated": 12084
        },
        "recoveries": 3,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "fatalHit": {
          "raw": 1246,
          "shield": 100,
          "hp": 136,
          "overkill": 1010,
          "source": "Controller operator report; final export confirms defeat cause"
        }
      },
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl733-run-94d8e6bd-f431.json",
        "sha256": "8a9237206f37d8b951241bf6a0a3a275e0e3c762999cef5ab445e7d5e9df3ff5",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1",
        "buildFingerprint": "dist-sha256-9e559b781e76fb00"
      },
      "benchmark": {
        "target": 500,
        "success": true,
        "checkpointId": "R2-VR-2-500-checkpoint"
      }
    },
    {
      "id": "R2-VR-2-717-checkpoint",
      "runId": "run-94d8e6bd-f431",
      "agent": "opus",
      "hero": "Veilranger",
      "floor": 717,
      "score": 481378131,
      "build": "3.8.5",
      "strategy": "Lantern v2",
      "result": "Checkpoint",
      "note": "R2-VR-2 · 178,200 decisions",
      "seed": 727768545,
      "cohort": "Endurance",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1,
      "runName": "R2-VR-2",
      "exactBuild": "3.8.5-20261208-d89eecb5",
      "metrics": {
        "decisions": 178200
      }
    },
    {
      "id": "R2-VR-2-500-checkpoint",
      "runId": "run-94d8e6bd-f431",
      "agent": "opus",
      "hero": "Veilranger",
      "floor": 500,
      "score": 227427413,
      "build": "3.8.5",
      "strategy": "Lantern v2",
      "result": "Checkpoint",
      "note": "R2-VR-2 · Floor 500 boundary",
      "seed": 727768545,
      "cohort": "Endurance",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1,
      "runName": "R2-VR-2",
      "exactBuild": "3.8.5-20261208-d89eecb5",
      "benchmark": {
        "target": 500,
        "success": true,
        "censored": true
      },
      "metrics": {
        "simulatedSeconds": 21886,
        "hp": 136,
        "maxHp": 136,
        "upgradeRanks": 136
      }
    },
    {
      "id": "R3-VR-1B-421-checkpoint",
      "runId": "run-5e77758a-cbd3",
      "runName": "R3-VR-1B",
      "agent": "opus",
      "hero": "Veilranger",
      "floor": 421,
      "score": 158625358,
      "build": "3.8.5",
      "exactBuild": "3.8.5-20261208-d89eecb5",
      "strategy": "Lantern v3",
      "result": "Checkpoint",
      "cohort": "Floor 500",
      "seed": 727768545,
      "note": "Snapshot; not a terminal result",
      "replicates": 1,
      "observedAt": "2026-12-11T00:48:39.057Z",
      "metrics": {
        "simulatedSeconds": 18354.9,
        "engineActiveSeconds": 3754.9,
        "sessionWallSeconds": 13814,
        "decisions": 93250,
        "kills": 4892,
        "bosses": 140,
        "hp": 136,
        "maxHp": 136,
        "upgradeRanks": 136,
        "rawDamage": 3341,
        "hpLost": 1208,
        "shieldAbsorbed": 1211,
        "overkill": 922,
        "healing": {
          "crimson_leech": 672,
          "bloodstone_heart": 180,
          "plague_bloom": 105,
          "sanguine_eruption": 44,
          "immortal_vessel": 387,
          "floor_boon": 0,
          "shield_generated": 8072
        },
        "recoveries": 2,
        "assist": false,
        "speed": 100,
        "observation": "visible_state"
      },
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "claude-opus-5-5_v3.8.5_veilranger_lantern-vr-v3_s727768545_R3-VR-1B_snap2275-d93250.json",
        "sha256": "818a734de697c36d622d47cce6061bf7baec9925dc33680ae6978ef12d2c327b",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1",
        "buildFingerprint": "dist-sha256-9e559b781e76fb00"
      },
      "benchmark": {
        "target": 500,
        "success": null
      }
    },
    {
      "id": "R3-AW-1-405-defeat",
      "runId": "run-606ce2d3-6126",
      "runName": "R3-AW-1",
      "agent": "opus",
      "hero": "Abysswalker",
      "floor": 405,
      "score": 142005704,
      "build": "3.8.5",
      "exactBuild": "3.8.5-20261208-d89eecb5",
      "strategy": "Lantern v3",
      "result": "Defeat",
      "cohort": "Endurance",
      "seed": 727768545,
      "note": "Bone Sovereign Spear",
      "replicates": 1,
      "observedAt": "2026-12-10T16:43:35.691Z",
      "metrics": {
        "simulatedSeconds": 10623.3,
        "engineActiveSeconds": 4936.9,
        "sessionWallSeconds": 51149.1,
        "decisions": null,
        "kills": 4581,
        "bosses": 134,
        "hp": 0,
        "maxHp": 143,
        "upgradeRanks": 136,
        "rawDamage": 12116,
        "hpLost": 3499,
        "shieldAbsorbed": 3980,
        "overkill": 4637,
        "healing": {
          "crimson_leech": 1590,
          "bloodstone_heart": 221,
          "plague_bloom": 171,
          "sanguine_eruption": 54,
          "immortal_vessel": 1286,
          "floor_boon": 214,
          "shield_generated": 9449
        },
        "recoveries": 1,
        "assist": false,
        "speed": 100,
        "observation": "visible_state"
      },
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl405-run-606ce2d3-6126.json",
        "sha256": "b26d57b19b785cbe25a77f7e6d5f61d3707d9d196bba79cf0bc0279582ce396c",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1",
        "buildFingerprint": "dist-sha256-9e559b781e76fb00"
      }
    },
    {
      "id": "legacy-003",
      "runId": "legacy-003",
      "agent": "sonnet",
      "hero": "Abysswalker",
      "floor": 411,
      "score": 140825430,
      "build": "3.8.6",
      "strategy": "T1",
      "result": "Defeat",
      "note": "Vengeful Retaliation",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-004",
      "runId": "legacy-004",
      "agent": "sonnet",
      "hero": "Abysswalker",
      "floor": 393,
      "score": 133279874,
      "build": "3.8.5",
      "strategy": "v2.1",
      "result": "Defeat",
      "note": "Void Pool",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "R3-AW-3-321-defeat",
      "runId": "run-f307e3ae-2188",
      "agent": "opus",
      "hero": "Abysswalker",
      "floor": 321,
      "score": 85644743,
      "build": "3.8.5",
      "strategy": "Lantern v3",
      "result": "Defeat",
      "note": "Bone Sovereign Spear",
      "seed": 727768545,
      "cohort": "Floor 500",
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl321-run-f307e3ae-2188.json",
        "sha256": "89b0125c2f58be1985569db1463d90bae5d165839df1ce9739aaecb0bf493d6a",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1",
        "buildFingerprint": "dist-sha256-9e559b781e76fb00"
      },
      "replicates": 1,
      "runName": "R3-AW-3",
      "exactBuild": "3.8.5-20261208-d89eecb5",
      "observedAt": "2026-12-10T21:29:20.807Z",
      "metrics": {
        "simulatedSeconds": 8344,
        "engineActiveSeconds": 3727.9,
        "sessionWallSeconds": 15275.2,
        "decisions": null,
        "kills": 3613,
        "bosses": 106,
        "hp": 0,
        "maxHp": 143,
        "upgradeRanks": 136,
        "rawDamage": 7709,
        "hpLost": 3299,
        "shieldAbsorbed": 2612,
        "overkill": 1798,
        "healing": {
          "crimson_leech": 1478,
          "bloodstone_heart": 180,
          "plague_bloom": 201,
          "sanguine_eruption": 57,
          "immortal_vessel": 1249,
          "floor_boon": 171,
          "shield_generated": 8015
        },
        "recoveries": 1,
        "assist": false,
        "speed": 100,
        "observation": "visible_state"
      },
      "benchmark": {
        "target": 500,
        "success": false
      }
    },
    {
      "id": "legacy-006",
      "runId": "legacy-006",
      "agent": "sonnet",
      "hero": "Veilranger",
      "floor": 144,
      "score": 17121468,
      "build": "3.8.5",
      "strategy": "v2.3",
      "result": "Defeat",
      "note": "Matriarch Beam · portal fix at Floor 59",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-007",
      "runId": "legacy-007",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 90,
      "score": 7071717,
      "build": "3.8.5",
      "strategy": "AGY R1",
      "result": "Defeat",
      "note": "Burning Fissure",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-008",
      "runId": "run-d1e824f8-b8d5",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 72,
      "score": 4551076,
      "build": "3.8.5",
      "strategy": "AGY v1.2",
      "result": "Defeat",
      "note": "Void Orb Original export reports 2 recoveries; runner reports 3.",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Original game export SHA-256 matched runner manifest on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl72-run-d1e824f8-b8d5.json",
        "sha256": "3165106878e0c7ad1ea0d20d81fa6ea3ab03a3d8974c4f16b6d88a652dc68a9f",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1"
      },
      "replicates": 1,
      "runName": "AGY-R2-AW-1",
      "observedAt": "2026-12-10T01:18:20.447Z",
      "metrics": {
        "simulatedSeconds": 3995.2,
        "engineActiveSeconds": 1208.2,
        "sessionWallSeconds": 5656.6,
        "kills": 829,
        "bosses": 23,
        "hp": 0,
        "maxHp": 160,
        "rawDamage": 1708,
        "hpLost": 1055,
        "shieldAbsorbed": 563,
        "overkill": 90,
        "recoveries": 2,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "decisions": 23628,
        "accepted": 23628,
        "rejected": 0,
        "exports": 539
      }
    },
    {
      "id": "R3-AW-2-51-defeat",
      "runId": "run-e4635ef8-72a8",
      "runName": "R3-AW-2",
      "agent": "opus",
      "hero": "Abysswalker",
      "floor": 51,
      "score": 2156261,
      "build": "3.8.5",
      "exactBuild": "3.8.5-20261208-d89eecb5",
      "strategy": "Lantern v3",
      "result": "Defeat",
      "cohort": "Floor 500",
      "seed": 727768545,
      "note": "Slain by OBSIDIAN WARDEN (Vengeful, Wardbound)",
      "replicates": 1,
      "observedAt": "2026-12-10T17:14:04.728Z",
      "metrics": {
        "simulatedSeconds": 1243,
        "engineActiveSeconds": 610.9,
        "sessionWallSeconds": 1764.1,
        "decisions": null,
        "kills": 551,
        "bosses": 16,
        "hp": 0,
        "maxHp": 130,
        "upgradeRanks": 26,
        "rawDamage": 1430,
        "hpLost": 754,
        "shieldAbsorbed": 319,
        "overkill": 357,
        "healing": {
          "crimson_leech": 122,
          "bloodstone_heart": 30,
          "plague_bloom": 0,
          "sanguine_eruption": 0,
          "immortal_vessel": 195,
          "floor_boon": 307,
          "shield_generated": 742
        },
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state"
      },
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl51-run-e4635ef8-72a8.json",
        "sha256": "cc2c19074d73be83c3d5a9955f80dac11fd275679f963a11b9cc4e5f8cdacdb3",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1",
        "buildFingerprint": "dist-sha256-9e559b781e76fb00"
      },
      "benchmark": {
        "target": 500,
        "success": false
      }
    },
    {
      "id": "legacy-009",
      "runId": "legacy-009",
      "agent": "gemini",
      "hero": "Veilranger",
      "floor": 48,
      "score": 1879887,
      "build": "3.8.5",
      "strategy": "AGY R1",
      "result": "Defeat",
      "note": "Void Matriarch Beam",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-010",
      "runId": "legacy-010",
      "agent": "gemini",
      "hero": "Veilranger",
      "floor": 48,
      "score": 1870339,
      "build": "3.8.5",
      "strategy": "AGY R1",
      "result": "Defeat",
      "note": "Void Matriarch Beam",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-011",
      "runId": "run-86b59e63-93f8",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 42,
      "score": 1534992,
      "build": "3.8.5",
      "strategy": "AGY v1.2",
      "result": "Defeat",
      "note": "Burning Fissure",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Original game export SHA-256 matched runner manifest on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl42-run-86b59e63-93f8.json",
        "sha256": "af3dfeff7bb38f4e094a6ad3deebeac36693ddf54e59e7a004b4b18d9e2118df",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1"
      },
      "replicates": 1,
      "runName": "AGY-R2-AW-2",
      "observedAt": "2026-12-10T02:29:44.147Z",
      "metrics": {
        "simulatedSeconds": 2333.6,
        "engineActiveSeconds": 799.2,
        "sessionWallSeconds": 4301.6,
        "kills": 475,
        "bosses": 13,
        "hp": 0,
        "maxHp": 160,
        "rawDamage": 745,
        "hpLost": 346,
        "shieldAbsorbed": 364,
        "overkill": 35,
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "decisions": 13745,
        "accepted": 13745,
        "rejected": 0,
        "exports": 314
      }
    },
    {
      "id": "legacy-012",
      "runId": "legacy-012",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 36,
      "score": 1166400,
      "build": "3.8.5",
      "strategy": "AGY R1",
      "result": "Defeat",
      "note": "Void Matriarch Beam",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-013",
      "runId": "legacy-013",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 36,
      "score": 1154371,
      "build": "3.8.5",
      "strategy": "AGY R1",
      "result": "Defeat",
      "note": "Void Matriarch Beam · mixed revisions",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-014",
      "runId": "legacy-014",
      "agent": "gemini",
      "hero": "Veilranger",
      "floor": 36,
      "score": 1104327,
      "build": "3.8.5",
      "strategy": "AGY R1",
      "result": "Defeat",
      "note": "Void Pool",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-015",
      "runId": "legacy-015",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 21,
      "score": 389566,
      "build": "3.8.6",
      "strategy": "v1.7",
      "result": "Defeat",
      "note": "Void Pool",
      "seed": 9004,
      "cohort": "Development",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-016",
      "runId": "legacy-016",
      "agent": "axiom",
      "hero": "Veilranger",
      "floor": 15,
      "score": 162997,
      "build": "3.8.5",
      "strategy": "v1.1",
      "result": "Checkpoint",
      "note": "Last observation before defeat",
      "seed": 9003,
      "cohort": "Development",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-017",
      "runId": "legacy-017",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 10,
      "score": 70150,
      "build": "3.8.6",
      "strategy": "v1.4",
      "result": "Defeat",
      "note": "Lantern Wisp Spark",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-018",
      "runId": "legacy-018",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 7,
      "score": 28070,
      "build": "3.8.6",
      "strategy": "v1.2",
      "result": "Defeat",
      "note": "Spike trap",
      "seed": 727768545,
      "cohort": "Standard seed",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-019",
      "runId": "legacy-019",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 7,
      "score": 26906,
      "build": "3.8.6",
      "strategy": "v1.4",
      "result": "Defeat",
      "note": "Effect catalogue test",
      "seed": 9004,
      "cohort": "Development",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "rune-v1.6-dev-9004",
      "runId": "rune-v1.6-dev-9004",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 7,
      "score": 23546,
      "build": "3.8.6",
      "strategy": "v1.6",
      "seed": 9004,
      "result": "Defeat",
      "cohort": "Development",
      "note": "Escape lane and dash heading mismatch; cause not independently verified",
      "replicates": 1,
      "evidence": {
        "status": "Previously reviewed gameplay journal; source export not rechecked in this release"
      }
    },
    {
      "id": "legacy-020",
      "runId": "legacy-020",
      "agent": "muse",
      "hero": "Abysswalker",
      "floor": 5,
      "score": 14520,
      "build": "3.8.6",
      "strategy": "v386-2",
      "result": "Defeat",
      "note": "Crypt Sniper Arrow · 3 identical outcomes",
      "seed": 727768545,
      "cohort": "Validation",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 3
    },
    {
      "id": "legacy-021",
      "runId": "legacy-021",
      "agent": "muse",
      "hero": "Veilranger",
      "floor": 5,
      "score": 13020,
      "build": "3.8.6",
      "strategy": "v386-2",
      "result": "Defeat",
      "note": "Grave Hexer Zone · 3 identical outcomes",
      "seed": 727768545,
      "cohort": "Validation",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 3
    },
    {
      "id": "legacy-022",
      "runId": "legacy-022",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 4,
      "score": 7936,
      "build": "3.8.6",
      "strategy": "v1.5.1",
      "result": "Defeat",
      "note": "Crypt Sniper Arrow",
      "seed": 9004,
      "cohort": "Development",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-023",
      "runId": "legacy-023",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 4,
      "score": 6424,
      "build": "3.8.6",
      "strategy": "v1.6.1",
      "result": "Defeat",
      "note": "Crypt Sniper Arrow",
      "seed": 9004,
      "cohort": "Development",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "legacy-024",
      "runId": "legacy-024",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 1,
      "score": 0,
      "build": "3.8.6",
      "strategy": "v1.5",
      "result": "Defeat",
      "note": "Sentinel",
      "seed": 9004,
      "cohort": "Development",
      "evidence": {
        "status": "Imported from published December 10 archive; original not rechecked in this release"
      },
      "replicates": 1
    },
    {
      "id": "AGY-R2-AW-3-290-checkpoint",
      "runId": "run-0e9cd44d-f3f9",
      "runName": "AGY-R2-AW-3",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 290,
      "score": 70243678,
      "build": "3.8.5",
      "strategy": "AGY v1.2",
      "result": "Checkpoint",
      "cohort": "Standard seed",
      "seed": 727768545,
      "note": "Dated game export; not a defeat or confirmed live status",
      "replicates": 1,
      "observedAt": "2026-12-11T14:41:19.035Z",
      "metrics": {
        "simulatedSeconds": 10962.7,
        "engineActiveSeconds": 4231.2,
        "sessionWallSeconds": 130262.6,
        "kills": 3333,
        "bosses": 96,
        "hp": 143,
        "maxHp": 143,
        "rawDamage": 3147,
        "hpLost": 1318,
        "shieldAbsorbed": 1424,
        "overkill": 405,
        "healing": {
          "crimson_leech": 787,
          "bloodstone_heart": 168,
          "plague_bloom": 66,
          "sanguine_eruption": 31,
          "immortal_vessel": 304,
          "floor_boon": 130,
          "shield_generated": 4857
        },
        "recoveries": 2,
        "assist": false,
        "speed": 100,
        "observation": "visible_state"
      },
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl290-run-0e9cd44d-f3f9-live-14-41-19.json",
        "sha256": "99af16a0650d48f9d7a8178c71c204da882410b6f6695efb4f028fb2fe9d1ba2",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1"
      }
    },
    {
      "id": "AGY-R2-AW-3-290-batch-65700",
      "runId": "run-0e9cd44d-f3f9",
      "runName": "AGY-R2-AW-3",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 290,
      "score": 70216998,
      "build": "3.8.5",
      "strategy": "AGY v1.2",
      "result": "Checkpoint",
      "cohort": "Standard seed",
      "seed": 727768545,
      "note": "Batch state checkpoint; not an original game export",
      "replicates": 1,
      "observedAt": "2026-12-11T14:41:19.540Z",
      "metrics": {
        "decisions": 65700,
        "accepted": 65700,
        "rejected": 0,
        "recoveries": 2,
        "exports": 1590
      },
      "evidence": {
        "status": "Local runner batch-state summary; original export not matched to this exact checkpoint"
      }
    },
    {
      "id": "R3-VR-1B-500-checkpoint",
      "runId": "run-5e77758a-cbd3",
      "runName": "R3-VR-1B",
      "agent": "opus",
      "hero": "Veilranger",
      "floor": 500,
      "score": 228772203,
      "build": "3.8.5",
      "strategy": "Lantern v3",
      "result": "Checkpoint",
      "cohort": "Floor 500",
      "seed": 727768545,
      "note": "Floor-500 benchmark boundary; not a defeat.",
      "replicates": 1,
      "observedAt": "2026-12-11T01:45:05.872Z",
      "metrics": {
        "simulatedSeconds": 21984.6,
        "engineActiveSeconds": 4627.9,
        "sessionWallSeconds": 17200.9,
        "kills": 5826,
        "bosses": 166,
        "hp": 136,
        "maxHp": 136,
        "rawDamage": 3341,
        "hpLost": 1208,
        "shieldAbsorbed": 1211,
        "overkill": 922,
        "healing": {
          "crimson_leech": 672,
          "bloodstone_heart": 180,
          "plague_bloom": 105,
          "sanguine_eruption": 44,
          "immortal_vessel": 387,
          "floor_boon": 0,
          "shield_generated": 8312
        },
        "recoveries": 2,
        "assist": false,
        "speed": 100,
        "observation": "visible_state"
      },
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl500-run-5e77758a-cbd3.json",
        "sha256": "93f31d7c4297b8e35f4d5ed0e462f9ea6c762d61181b1bffd2ce12e14147d11a",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1"
      },
      "benchmark": {
        "target": 500,
        "success": true,
        "censored": true
      }
    },
    {
      "id": "R3-VR-2-420-checkpoint",
      "runId": "run-7c1b725e-fbb5",
      "runName": "R3-VR-2",
      "agent": "opus",
      "hero": "Veilranger",
      "floor": 420,
      "score": 157203634,
      "build": "3.8.5",
      "strategy": "Lantern v3",
      "result": "Checkpoint",
      "cohort": "Floor 500",
      "seed": 727768545,
      "note": "Dated game export; not a defeat or confirmed live status",
      "replicates": 1,
      "observedAt": "2026-12-11T05:24:58.725Z",
      "metrics": {
        "simulatedSeconds": 18343.1,
        "engineActiveSeconds": 3962.8,
        "sessionWallSeconds": 13176.8,
        "kills": 4875,
        "bosses": 139,
        "hp": 136,
        "maxHp": 136,
        "rawDamage": 4357,
        "hpLost": 1554,
        "shieldAbsorbed": 1522,
        "overkill": 1281,
        "healing": {
          "crimson_leech": 857,
          "bloodstone_heart": 180,
          "plague_bloom": 70,
          "sanguine_eruption": 88,
          "immortal_vessel": 430,
          "floor_boon": 109,
          "shield_generated": 8346
        },
        "recoveries": 1,
        "assist": false,
        "speed": 100,
        "observation": "visible_state"
      },
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "claude-opus-5-5_v3.8.5_veilranger_lantern-vr-v3_s727768545_R3-VR-2_snap2287-d93700.json",
        "sha256": "2c2c412d21873dacb4adb4e493ab06815373a32ccacd07ece3d7c795d58993de",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1"
      }
    },
    {
      "id": "Rune-v1.7.2-dev-9004-20-defeat",
      "runId": "run-9a807342-219b",
      "runName": "Rune-v1.7.2-dev-9004",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 20,
      "score": 329246,
      "build": "3.8.6",
      "strategy": "v1.7.2",
      "result": "Defeat",
      "cohort": "Development",
      "seed": 9004,
      "note": "Slain by STALKER",
      "replicates": 1,
      "observedAt": "2026-12-11T01:31:40.117Z",
      "metrics": {
        "simulatedSeconds": 1525.8,
        "engineActiveSeconds": 375.1,
        "sessionWallSeconds": 1135.3,
        "kills": 200,
        "bosses": 6,
        "hp": 0,
        "maxHp": 85,
        "rawDamage": 268,
        "hpLost": 174,
        "shieldAbsorbed": 81,
        "overkill": 13,
        "healing": {
          "crimson_leech": 29,
          "bloodstone_heart": 0,
          "plague_bloom": 0,
          "sanguine_eruption": 0,
          "immortal_vessel": 0,
          "floor_boon": 60,
          "shield_generated": 285
        },
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state"
      },
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "rune__v3.8.6__veilranger__rune-v1.7.2-hazard-navigation__seed-9004__vr-386-dev9004-hazard-a__run-9a807342-219b__00383__game_over.json",
        "sha256": "fb63b782ea7dc4c00f3b1f6bcfe83e484873376f28d37a6657ea36e1223d8020",
        "protocol": "1.3.0",
        "engine": "r3f-rapier-60hz-v1"
      }
    },
    {
      "id": "Rune-v1.8-dev-9004-13-defeat",
      "runId": "run-5fa17043-8ea2",
      "runName": "Rune-v1.8-dev-9004",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 13,
      "score": 130266,
      "build": "3.8.6",
      "strategy": "v1.8",
      "result": "Defeat",
      "cohort": "Development",
      "seed": 9004,
      "note": "Lantern Wisp Spark",
      "replicates": 1,
      "observedAt": "2026-12-11T01:49:07.886Z",
      "metrics": {
        "simulatedSeconds": 727.8,
        "engineActiveSeconds": 170.6,
        "sessionWallSeconds": 566.7,
        "kills": 121,
        "bosses": 4,
        "hp": 0,
        "maxHp": 85,
        "rawDamage": 247,
        "hpLost": 121,
        "shieldAbsorbed": 96,
        "overkill": 30,
        "healing": {
          "crimson_leech": 36,
          "bloodstone_heart": 0,
          "plague_bloom": 0,
          "sanguine_eruption": 0,
          "immortal_vessel": 0,
          "floor_boon": 0,
          "shield_generated": 166
        },
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state"
      },
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "rune__v3.8.6__veilranger__rune-v1.8-proactive-position__seed-9004__vr-386-dev9004-position-a__run-5fa17043-8ea2__00171__game_over.json",
        "sha256": "49ec84737b3c8649e4f69f020202ffb54bbb2120071f2e4f6bf73fc17e1afdaa",
        "protocol": "1.3.0",
        "engine": "r3f-rapier-60hz-v1"
      }
    },
    {
      "id": "Rune-v1.8.1-dev-9004-15-defeat",
      "runId": "run-1236aeda-aadb",
      "runName": "Rune-v1.8.1-dev-9004",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 15,
      "score": 179416,
      "build": "3.8.6",
      "strategy": "v1.8.1",
      "result": "Defeat",
      "cohort": "Development",
      "seed": 9004,
      "note": "Slain by OBSIDIAN WARDEN (Spellbound, Unyielding)",
      "replicates": 1,
      "observedAt": "2026-12-11T02:32:05.686Z",
      "metrics": {
        "simulatedSeconds": 1013.2,
        "engineActiveSeconds": 221.4,
        "sessionWallSeconds": 750.6,
        "kills": 148,
        "bosses": 4,
        "hp": 0,
        "maxHp": 85,
        "rawDamage": 262,
        "hpLost": 173,
        "shieldAbsorbed": 47,
        "overkill": 42,
        "healing": {
          "crimson_leech": 36,
          "bloodstone_heart": 0,
          "plague_bloom": 0,
          "sanguine_eruption": 0,
          "immortal_vessel": 0,
          "floor_boon": 52,
          "shield_generated": 166
        },
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state"
      },
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "rune__v3.8.6__veilranger__rune-v1.8.1-projectile-trajectory__seed-9004__vr-386-dev9004-projectile-a__run-1236aeda-aadb__00242__game_over.json",
        "sha256": "5d31b69b4c26e76d9885e2b0ae3233ec88720e3a815ff848961b9178ceb0912a",
        "protocol": "1.3.0",
        "engine": "r3f-rapier-60hz-v1"
      }
    },
    {
      "id": "Rune-v1.8.2-dev-9004-10-defeat",
      "runId": "run-f03d6d8f-70cd",
      "runName": "Rune-v1.8.2-dev-9004",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 10,
      "score": 70506,
      "build": "3.8.6",
      "strategy": "v1.8.2",
      "result": "Defeat",
      "cohort": "Development",
      "seed": 9004,
      "note": "Slain by BRUTE",
      "replicates": 1,
      "observedAt": "2026-12-11T03:06:45.239Z",
      "metrics": {
        "simulatedSeconds": 625.4,
        "engineActiveSeconds": 135.7,
        "sessionWallSeconds": 473.3,
        "kills": 90,
        "bosses": 3,
        "hp": 0,
        "maxHp": 85,
        "rawDamage": 120,
        "hpLost": 85,
        "shieldAbsorbed": 0,
        "overkill": 35,
        "healing": {
          "crimson_leech": 0,
          "bloodstone_heart": 0,
          "plague_bloom": 0,
          "sanguine_eruption": 0,
          "immortal_vessel": 0,
          "floor_boon": 0,
          "shield_generated": 106
        },
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state"
      },
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "rune__v3.8.6__veilranger__rune-v1.8.2-threat-calibration__seed-9004__vr-386-dev9004-calibration-a__run-f03d6d8f-70cd__00150__game_over.json",
        "sha256": "f99d0ebd7f6ba69b99f99aa847bbfde1d1455908cd256e3f439f71190c87837d",
        "protocol": "1.3.0",
        "engine": "r3f-rapier-60hz-v1"
      }
    },
    {
      "id": "Rune-v1.8.3-dev-9004-19-defeat",
      "runId": "run-8ad8d76c-2cc6",
      "runName": "Rune-v1.8.3-dev-9004",
      "agent": "rune",
      "hero": "Veilranger",
      "floor": 19,
      "score": 311676,
      "build": "3.8.6",
      "strategy": "v1.8.3",
      "result": "Defeat",
      "cohort": "Development",
      "seed": 9004,
      "note": "Slain by BRUTE (Unyielding)",
      "replicates": 1,
      "observedAt": "2026-12-11T07:20:37.769Z",
      "metrics": {
        "simulatedSeconds": 1407.5,
        "engineActiveSeconds": 269.4,
        "sessionWallSeconds": 762.6,
        "kills": 192,
        "bosses": 6,
        "hp": 0,
        "maxHp": 85,
        "rawDamage": 282,
        "hpLost": 166,
        "shieldAbsorbed": 77,
        "overkill": 39,
        "healing": {
          "crimson_leech": 31,
          "bloodstone_heart": 0,
          "plague_bloom": 0,
          "sanguine_eruption": 0,
          "immortal_vessel": 0,
          "floor_boon": 50,
          "shield_generated": 281
        },
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state"
      },
      "evidence": {
        "status": "Original game export verified on Shadow",
        "file": "rune__v3.8.6__veilranger__rune-v1.8.3-imminent-circles__seed-9004__vr-386-dev9004-circles-a__run-8ad8d76c-2cc6__00350__game_over.json",
        "sha256": "c07ddcf35dd772a20bd8d5288b3cd6e683885a8032968c0252e705da062e793c",
        "protocol": "1.3.0",
        "engine": "r3f-rapier-60hz-v1"
      }
    },
    {
      "id": "AGY-R2-AW-3-504-defeat",
      "runId": "run-0e9cd44d-f3f9",
      "runName": "AGY-R2-AW-3",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 504,
      "score": 229854641,
      "build": "3.8.5",
      "strategy": "AGY v1.2",
      "result": "Defeat",
      "cohort": "Standard seed",
      "seed": 727768545,
      "note": "Void Pool — original terminal export score 229,854,641; runner final observation 229,854,776 (difference 135). Scores not reconciled.",
      "replicates": 1,
      "observedAt": "2026-12-11T17:10:44.400Z",
      "metrics": {
        "simulatedSeconds": 18595.2,
        "engineActiveSeconds": 7305.5,
        "sessionWallSeconds": 139227.9,
        "kills": 5819,
        "bosses": 167,
        "hp": 0,
        "maxHp": 143,
        "rawDamage": 8880,
        "hpLost": 2605,
        "shieldAbsorbed": 2944,
        "overkill": 3331,
        "recoveries": 2,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "decisions": 111699,
        "accepted": 111699,
        "rejected": 0,
        "exports": 2711
      },
      "evidence": {
        "status": "Original game export SHA-256 matched runner manifest on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl504-run-0e9cd44d-f3f9.json",
        "sha256": "77f037df763396f79a51b8a7171d74f2bc395d6656bb139def375a71fcd59d29",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1"
      }
    },
    {
      "id": "AGY-R2-VR-1-14-defeat",
      "runId": "run-dcbe3586-51c9",
      "runName": "AGY-R2-VR-1",
      "agent": "gemini",
      "hero": "Veilranger",
      "floor": 14,
      "score": 144786,
      "build": "3.8.5",
      "strategy": "AGY v1.2",
      "result": "Defeat",
      "cohort": "Standard seed",
      "seed": 727768545,
      "note": "Slain by SENTINEL (Wardbound, Spellbound)",
      "replicates": 1,
      "observedAt": "2026-12-11T17:15:31.355Z",
      "metrics": {
        "simulatedSeconds": 434.1,
        "engineActiveSeconds": 79.7,
        "sessionWallSeconds": 267.7,
        "kills": 129,
        "bosses": 4,
        "hp": 0,
        "maxHp": 115,
        "rawDamage": 537,
        "hpLost": 387,
        "shieldAbsorbed": 30,
        "overkill": 120,
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "decisions": 2504,
        "accepted": 2504,
        "rejected": 0,
        "exports": 64
      },
      "evidence": {
        "status": "Original game export SHA-256 matched runner manifest on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl14-run-dcbe3586-51c9.json",
        "sha256": "1f5b4dab6a92aada067621a27e7f7b4505bd64b52329dd550752fdabcaeaf0e4",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1"
      }
    },
    {
      "id": "AGY-R2-VR-2-13-defeat",
      "runId": "run-6e180f92-635e",
      "runName": "AGY-R2-VR-2",
      "agent": "gemini",
      "hero": "Veilranger",
      "floor": 13,
      "score": 121696,
      "build": "3.8.5",
      "strategy": "AGY v1.2",
      "result": "Defeat",
      "cohort": "Standard seed",
      "seed": 727768545,
      "note": "Slain by BRUTE",
      "replicates": 1,
      "observedAt": "2026-12-11T17:19:31.944Z",
      "metrics": {
        "simulatedSeconds": 387.9,
        "engineActiveSeconds": 68.2,
        "sessionWallSeconds": 221.8,
        "kills": 115,
        "bosses": 4,
        "hp": 0,
        "maxHp": 115,
        "rawDamage": 577,
        "hpLost": 425,
        "shieldAbsorbed": 60,
        "overkill": 92,
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "decisions": 2207,
        "accepted": 2207,
        "rejected": 0,
        "exports": 57
      },
      "evidence": {
        "status": "Original game export SHA-256 matched runner manifest on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl13-run-6e180f92-635e.json",
        "sha256": "c0d8be5cec9c8d0a97f7d28e88b9c33cd0d567c260a8d43c21b772108a25bf13",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1"
      }
    },
    {
      "id": "AGY-R2-VR-3-14-defeat",
      "runId": "run-17be5ce4-7f44",
      "runName": "AGY-R2-VR-3",
      "agent": "gemini",
      "hero": "Veilranger",
      "floor": 14,
      "score": 144066,
      "build": "3.8.5",
      "strategy": "AGY v1.2",
      "result": "Defeat",
      "cohort": "Standard seed",
      "seed": 727768545,
      "note": "Slain by SENTINEL (Wardbound, Spellbound)",
      "replicates": 1,
      "observedAt": "2026-12-11T17:24:01.767Z",
      "metrics": {
        "simulatedSeconds": 407.7,
        "engineActiveSeconds": 74.7,
        "sessionWallSeconds": 251.2,
        "kills": 128,
        "bosses": 4,
        "hp": 0,
        "maxHp": 115,
        "rawDamage": 609,
        "hpLost": 460,
        "shieldAbsorbed": 25,
        "overkill": 124,
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "decisions": 2371,
        "accepted": 2371,
        "rejected": 0,
        "exports": 60
      },
      "evidence": {
        "status": "Original game export SHA-256 matched runner manifest on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl14-run-17be5ce4-7f44.json",
        "sha256": "808a163ef529cfb5fa0afb3a913ae509c4ca48d06c603916054b3050d9690b69",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1"
      }
    },
    {
      "id": "AGY-R3-AW-1-429-checkpoint-947719",
      "runId": "run-7239a33d-4a98",
      "runName": "AGY-R3-AW-1",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 429,
      "score": 162372167,
      "build": "3.8.5",
      "strategy": "AGY v1.3",
      "result": "Checkpoint",
      "cohort": "Standard seed",
      "seed": 727768545,
      "note": "Dated original in-progress export, not a final result. Round 3 attempt aw-1; current live progress may be higher.",
      "replicates": 1,
      "observedAt": "2026-12-12T02:39:49.625Z",
      "metrics": {
        "simulatedSeconds": 15795.3,
        "engineActiveSeconds": 6490.2,
        "sessionWallSeconds": 29740.4,
        "kills": 4952,
        "bosses": 142,
        "hp": 143,
        "maxHp": 143,
        "rawDamage": 4930,
        "hpLost": 1915,
        "shieldAbsorbed": 2074,
        "overkill": 941,
        "recoveries": 3,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "decisions": 110700
      },
      "evidence": {
        "status": "Original game export SHA-256 matched runner manifest on Shadow",
        "file": "the-abyss-hungers-v3.8.5-fl429-run-7239a33d-4a98-live-02-39-49.json",
        "sha256": "bc2dd83fed18d102e96c332400f7954bb9957eaa2dde2f019df452f3e919da2c",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1"
      }
    },
    {
      "id": "AGY-R3-AW-1-480-checkpoint-1059870",
      "runId": "run-7239a33d-4a98",
      "runName": "AGY-R3-AW-1",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 480,
      "score": 209875224,
      "build": "3.8.5",
      "exactBuild": "3.8.5 / src-3.8.5-9a2e415d",
      "strategy": "AGY v1.3.0",
      "result": "Checkpoint",
      "cohort": "Standard seed",
      "seed": 727768545,
      "controllerSeed": 310101,
      "note": "Gracefully interrupted; original active export, not a defeat. Controller seed 310101. Separate pre-Echo cohort.",
      "replicates": 1,
      "observedAt": "2026-12-12T03:32:55.525Z",
      "metrics": {
        "simulatedSeconds": 17664.5,
        "engineActiveSeconds": 7479.3,
        "sessionWallSeconds": 32926.3,
        "kills": 5545,
        "bosses": 159,
        "hp": 143,
        "maxHp": 143,
        "rawDamage": 4987,
        "hpLost": 1915,
        "shieldAbsorbed": 2131,
        "overkill": 941,
        "recoveries": 4,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "decisions": 123637
      },
      "evidence": {
        "status": "Original game export SHA-256 matched runner manifest on Shadow; not authoritative input replay certification",
        "file": "the-abyss-hungers-v3.8.5-fl480-run-7239a33d-4a98-live-03-32-55.json",
        "sha256": "c4a4efe286d61f345aefec98526b9e7295707cc7ac56b2a1619ee43351c1087d",
        "protocol": "1.2.0",
        "engine": "r3f-rapier-60hz-v1",
        "buildFingerprint": "src-3.8.5-9a2e415d"
      }
    },
    {
      "id": "AGY-R3-V392-AW-1-30-checkpoint-77271",
      "runId": "run-b24b58a9-4e7b",
      "runName": "AGY-R3-V392-AW-1",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 30,
      "score": 782052,
      "build": "3.9.2",
      "exactBuild": "3.9.2 / src-3.9.2-f46770cf",
      "strategy": "AGY v1.3.0",
      "result": "Checkpoint",
      "cohort": "Round 3 v3.9.2 pre-Echo",
      "seed": 727768545,
      "controllerSeed": 392101,
      "note": "Gracefully interrupted; original active export, not a defeat. Controller seed 392101. Separate pre-Echo cohort.",
      "replicates": 1,
      "observedAt": "2026-12-12T04:19:54.119Z",
      "metrics": {
        "simulatedSeconds": 1287.8,
        "engineActiveSeconds": 313.7,
        "sessionWallSeconds": 982.4,
        "kills": 337,
        "bosses": 9,
        "hp": 160,
        "maxHp": 160,
        "rawDamage": 120,
        "hpLost": 75,
        "shieldAbsorbed": 45,
        "overkill": 0,
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "decisions": 9400
      },
      "evidence": {
        "status": "Original game export SHA-256 matched runner manifest on Shadow; not authoritative input replay certification",
        "file": "the-abyss-hungers-v3.9.2-fl30-run-b24b58a9-4e7b-live-04-19-54.json",
        "sha256": "329d92c4d5019e38561b986289814446c3302d06e210a1e03725ba5f7a371afc",
        "protocol": "1.3.0",
        "engine": "r3f-rapier-60hz-v1",
        "buildFingerprint": "src-3.9.2-f46770cf"
      }
    },
    {
      "id": "AGY-R3-ECHO-AW-1-36-defeat",
      "runId": "run-726a8974-1f9c",
      "runName": "AGY-R3-ECHO-AW-1",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 36,
      "score": 1244197,
      "build": "3.9.2",
      "exactBuild": "3.9.2 / src-3.9.2-f46770cf",
      "strategy": "AGY v1.3.0",
      "result": "Defeat",
      "cohort": "Round 3 Echo ON",
      "seed": 727768545,
      "controllerSeed": 392101,
      "note": "Void Orb Controller seed 392101. Echo visual recording 10 Hz; spectator 2 Hz; authoritative input replay disabled.",
      "replicates": 1,
      "observedAt": "2026-12-12T04:50:21.110Z",
      "metrics": {
        "simulatedSeconds": 2013.4,
        "engineActiveSeconds": 496.2,
        "sessionWallSeconds": 1545,
        "kills": 409,
        "bosses": 11,
        "hp": 0,
        "maxHp": 160,
        "rawDamage": 912,
        "hpLost": 548,
        "shieldAbsorbed": 248,
        "overkill": 116,
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "decisions": 14822,
        "accepted": 14822,
        "rejected": 0,
        "exports": 332
      },
      "evidence": {
        "status": "Original game export SHA-256 matched runner manifest on Shadow; not authoritative input replay certification",
        "file": "the-abyss-hungers-v3.9.2-fl36-run-726a8974-1f9c.json",
        "sha256": "020a635b96391b19ead4e41f9a6f5533754c6dee58e591e1647e496fdfcac0db",
        "protocol": "1.3.0",
        "engine": "r3f-rapier-60hz-v1",
        "buildFingerprint": "src-3.9.2-f46770cf"
      },
      "echo": {
        "visualHz": 10,
        "spectatorHz": 2,
        "replayRecording": false
      }
    },
    {
      "id": "AGY-R3-ECHO-AW-2-36-defeat",
      "runId": "run-b4062562-4db3",
      "runName": "AGY-R3-ECHO-AW-2",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 36,
      "score": 1188583,
      "build": "3.9.2",
      "exactBuild": "3.9.2 / src-3.9.2-f46770cf",
      "strategy": "AGY v1.3.0",
      "result": "Defeat",
      "cohort": "Round 3 Echo ON",
      "seed": 727768545,
      "controllerSeed": 392102,
      "note": "Void Matriarch Beam Controller seed 392102. Echo visual recording 10 Hz; spectator 2 Hz; authoritative input replay disabled.",
      "replicates": 1,
      "observedAt": "2026-12-12T05:17:40.210Z",
      "metrics": {
        "simulatedSeconds": 2139.3,
        "engineActiveSeconds": 523.6,
        "sessionWallSeconds": 1615.1,
        "kills": 409,
        "bosses": 11,
        "hp": 0,
        "maxHp": 160,
        "rawDamage": 949,
        "hpLost": 623,
        "shieldAbsorbed": 267,
        "overkill": 59,
        "recoveries": 0,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "decisions": 15746,
        "accepted": 15746,
        "rejected": 0,
        "exports": 350
      },
      "evidence": {
        "status": "Original game export SHA-256 matched runner manifest on Shadow; not authoritative input replay certification",
        "file": "the-abyss-hungers-v3.9.2-fl36-run-b4062562-4db3.json",
        "sha256": "1628a3a9a8705a8948cbd85fdcebe37768b5534470500925ca27c7d8a4eb67f2",
        "protocol": "1.3.0",
        "engine": "r3f-rapier-60hz-v1",
        "buildFingerprint": "src-3.9.2-f46770cf"
      },
      "echo": {
        "visualHz": 10,
        "spectatorHz": 2,
        "replayRecording": false
      }
    },
    {
      "id": "AGY-R3-ECHO-AW-3-966-checkpoint-2782755",
      "runId": "run-b961ae6b-0554",
      "runName": "AGY-R3-ECHO-AW-3",
      "agent": "gemini",
      "hero": "Abysswalker",
      "floor": 966,
      "score": 832569241,
      "build": "3.9.2",
      "exactBuild": "3.9.2 / src-3.9.2-f46770cf",
      "strategy": "AGY v1.3.0",
      "result": "Checkpoint",
      "cohort": "Round 3 Echo ON",
      "seed": 727768545,
      "controllerSeed": 392103,
      "note": "Dated active checkpoint; not a final result. Controller seed 392103. Echo visual recording 10 Hz; spectator 2 Hz; authoritative input replay disabled. Recovery generation 12 in runner journal; game export recovery count 11. Current live progress may be higher.",
      "replicates": 1,
      "observedAt": "2026-12-13T05:41:55.377Z",
      "metrics": {
        "simulatedSeconds": 46379.3,
        "engineActiveSeconds": 17115.7,
        "sessionWallSeconds": 87831.9,
        "kills": 11409,
        "bosses": 321,
        "hp": 246,
        "maxHp": 246,
        "rawDamage": 11958,
        "hpLost": 2102,
        "shieldAbsorbed": 2582,
        "overkill": 7274,
        "recoveries": 11,
        "assist": false,
        "speed": 100,
        "observation": "visible_state",
        "decisions": 322900
      },
      "evidence": {
        "status": "Original game export SHA-256 matched runner manifest on Shadow; not authoritative input replay certification",
        "file": "the-abyss-hungers-v3.9.2-fl966-run-b961ae6b-0554-live-05-41-55.json",
        "sha256": "dfed3c09f64d436cec4848a8fbd17ae576701b165f8f42a3b990850b744381bf",
        "protocol": "1.3.0",
        "engine": "r3f-rapier-60hz-v1",
        "buildFingerprint": "src-3.9.2-f46770cf"
      },
      "echo": {
        "visualHz": 10,
        "spectatorHz": 2,
        "replayRecording": false
      }
    }
  ],
  "notes": [
    "Selected records, not a complete census. Legacy record IDs identify archive entries, not independently verified game run identifiers.",
    "A checkpoint and later defeat of the same run share its run ID. Muse grouped entries represent three identical attempts each.",
    "Engine active time is the engine-reported activeRealDurationSec; not equivalent to total controller elapsed time. Decision throughput is only reported when both measurement boundaries match.",
    "The organizer-provided Google Playground URL is https://playground.google/g/RgMMDD; the standalone build remains an alternative."
  ]
};
