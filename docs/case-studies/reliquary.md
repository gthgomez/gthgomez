# Reliquary · Losing a battle should cost the player only once

A player loses a battle, reads the recovery cost and chooses where to wake. What happens if another tap reaches the game after that choice?

[Play the prototype](https://reliquary-dusky.vercel.app/) · [Repository](https://github.com/gthgomez/reliquary) · [Portfolio](../../README.md)

## The engineering decision

The browser RPG combines creature battles, exploration and character animation with local saves. The first-boss repair covers recovery choices and preserves the existing save format.

The battle session computes recovery information from the draft’s gold when defeat occurs. The explicit wake action applies recovery to the draft, with a separate argument for the shrine route.

The test distinguishes whether the player rested at Thornkeep and whether the encounter is wild. It checks that unsupported shrine requests have no effect.

[Trace the implementation](https://github.com/gthgomez/reliquary/blob/bed7b67cea88a16b6dd184c98ed4f521a95fd059/src/game/systems/battle-session.ts#L819) · [Related decision](https://github.com/gthgomez/reliquary/blob/bed7b67cea88a16b6dd184c98ed4f521a95fd059/src/game/systems/battle-session.ts#L1730)

## Read the regression test

Start the deterministic fixture with 100 crowns and a weakened party. Defeat displays a loss of 15, yet the balance remains 100 while the player chooses.

Resolve the choice and request shrine recovery again. The saved balance must be 85. The test also inspects the saved destination, restored health and magic, cleared status and absence of an unearned trial reward.

[Inspect the test fixture](https://github.com/gthgomez/reliquary/blob/bed7b67cea88a16b6dd184c98ed4f521a95fd059/src/game/journey-recovery.test.ts#L28) · [Find the key assertion](https://github.com/gthgomez/reliquary/blob/bed7b67cea88a16b6dd184c98ed4f521a95fd059/src/game/journey-recovery.test.ts#L59)

## Tradeoffs and limits

Separating the quoted consequence from its application adds a decision state. It gives the player time to understand the cost and provides a precise point to check repeat input.

The fixture uses in-memory storage and deterministic combat. It does not exercise a physical touchscreen, browser eviction or every route through the game.

## My role

I set the direction for the boundary between game simulation and what the player sees. I used AI coding agents for implementation and test work.

Reviewed against [revision bed7b67c](https://github.com/gthgomez/reliquary/commit/bed7b67cea88a16b6dd184c98ed4f521a95fd059) on December 26, 2026. This walkthrough describes source and test expectations. It does not report a fresh test run.
