# ProofPath · When should a learner get a follow-up exercise?

A learner can import previous work, place out of a lesson or rerun a revised exercise. Which event should start a seven-day review clock?

[Watch the lesson workflow](https://github.com/gthgomez/ProofPath#see-it-in-action) · [Repository](https://github.com/gthgomez/ProofPath) · [Portfolio](../../README.md)

## The engineering decision

ProofPath is an offline-first learning application. The repository is public for inspection and retains proprietary licensing. The Python teaching update adds independent practice, revised grading and delayed review.

The review scheduler considers successful local Python check runs for the specified lesson against the current exercise revision. It can also use a matching, locally verified proof artifact. The earliest qualifying timestamp wins, so another attempt cannot keep postponing practice.

An imported run or superseded check can remain part of the learner’s history without opening a new review window.

[Trace the implementation](https://github.com/gthgomez/ProofPath/blob/05cb9cf4b01e024337cc881c536f0d2199bb8133/src/domain/python-review.ts#L7)

## Read the regression test

The fixture fixes a boundary condition from `> 30` to `>= 30` and records a successful check on December 29 at 09:05 UTC. The expected review falls on January 5 at the same time.

Change the check identifiers from version 3 to version 2. The historical completion stays visible but no longer counts as current local evidence. A later repeat also leaves the first due date intact.

[Inspect the test fixture](https://github.com/gthgomez/ProofPath/blob/05cb9cf4b01e024337cc881c536f0d2199bb8133/tests/python-review.test.ts#L23) · [Find the key assertion](https://github.com/gthgomez/ProofPath/blob/05cb9cf4b01e024337cc881c536f0d2199bb8133/tests/python-review.test.ts#L30)

## Tradeoffs and limits

This approach preserves earlier effort while preventing stale results from silently acquiring a stronger meaning. Fixed seven-day scheduling is simple to explain but makes no allowance for individual learning pace.

A local pass schedules another opportunity to practice. It cannot establish long-term retention, independent authorship or job readiness.

## My role

I set the direction for the offline evidence model and what counts as a current assessment. I used AI coding agents for implementation and test work.

Reviewed against [revision 05cb9cf4](https://github.com/gthgomez/ProofPath/commit/05cb9cf4b01e024337cc881c536f0d2199bb8133) on December 26, 2026. This walkthrough describes source and test expectations. It does not report a fresh test run.
