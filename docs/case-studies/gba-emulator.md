# GBA Emulator · Can a restored sound channel keep time?

An emulator may process the same stretch of guest time in one call or hundreds of small calls. A save taken partway through a tone needs to preserve the remaining fraction of its cycle.

[Inspect the desktop test render](https://github.com/gthgomez/GBA_Emulator#see-the-desktop-host-render) · [Repository](https://github.com/gthgomez/GBA_Emulator) · [Portfolio](../../README.md)

## The engineering decision

The portable C++17 core supplies emulation state to a desktop host. The public render uses a synthetic test pattern. The audio, video and cartridge update includes regression coverage for guest-generated sound across save and restore.

Triggering a sound channel sets a countdown to its next edge from the frequency register. The wave channel also restarts its phase. Different channels maintain different internal state. For instance, a noise trigger initializes envelope timing and volume.

The restore test explicitly challenges a zero divider on an active channel. Loading that invalid snapshot should fail.

[Trace the implementation](https://github.com/gthgomez/GBA_Emulator/blob/535f32218bc2bfc902c35b367a85841e79fbc6bd/src/core/apu.cpp#L266)

## Read the regression test

Configure a square tone with 272 CPU cycles per step and tick 207 cycles. Restore this mid-step snapshot into another audio unit. One unit advances seven sequencer intervals in a single call.

Advance the other unit in chunks of 137 cycles plus the remainder. The test compares state hashes and checks square and noise volumes of 11 and 3. It also tries corrupted register data.

[Inspect the test fixture](https://github.com/gthgomez/GBA_Emulator/blob/535f32218bc2bfc902c35b367a85841e79fbc6bd/tests/apu_test.cpp#L101) · [Find the key assertion](https://github.com/gthgomez/GBA_Emulator/blob/535f32218bc2bfc902c35b367a85841e79fbc6bd/tests/apu_test.cpp#L116)

## Tradeoffs and limits

Preserving partial progress makes snapshots more complex. Resetting the oscillator on every restore could change the sound even when both runs cover equal elapsed time.

Matching state hashes in one fixture cannot establish hardware accuracy or Android readiness. The repository’s dated status table still flags timing and edge-case gaps.

## My role

I set the direction for the core timing model and the criteria for judging conformance. I used AI coding agents for implementation and test work.

Reviewed against [revision 535f3221](https://github.com/gthgomez/GBA_Emulator/commit/535f32218bc2bfc902c35b367a85841e79fbc6bd) on December 26, 2026. This walkthrough describes source and test expectations. It does not report a fresh test run.
