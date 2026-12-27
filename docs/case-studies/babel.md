# Babel · When can a coding agent say the tests passed?

A developer asks a coding agent to run `npm test`. A log row shows exit code zero. Did the test process actually run?

[Explore Babel](https://babel-origin-site.vercel.app/) · [Repository](https://github.com/gthgomez/Babel) · [Portfolio](../../README.md)

## The engineering decision

A local coding assistant exposes terminal and desktop workflows for reviewing changes and command results. Execution, verification and reporting now tie task completion to host evidence.

The completion gate searches backward for the most recent matching `run_command` or `test_run`. An explicit verifier execution flag can establish execution. The alternative requires an authoritative command with both execution and completion recorded.

A simulated result, a pre-dispatch no-op or an explicit incomplete process disqualifies the row even with a zero exit code.

[Trace the implementation](https://github.com/gthgomez/Babel/blob/9bca273007c9cc2a4235a233c9fff31fee652a0c/babel-cli/src/agent/completionGatePolicy.ts#L31)

## Read the regression test

Start with the fixture’s `test_run` row containing `npm test` and exit code zero. It lacks execution evidence, so the expected result is false.

Add `processExecuted` and `processCompleted` as true. The check now expects true. Mark that same run as simulated and it expects false again.

[Inspect the test fixture](https://github.com/gthgomez/Babel/blob/9bca273007c9cc2a4235a233c9fff31fee652a0c/babel-cli/src/agent/completionGatePolicy.test.ts#L33) · [Find the key assertion](https://github.com/gthgomez/Babel/blob/9bca273007c9cc2a4235a233c9fff31fee652a0c/babel-cli/src/agent/completionGatePolicy.test.ts#L41)

## Tradeoffs and limits

Strict evidence can leave a correct patch unverified when the host did not capture enough information. That is useful feedback about what to rerun.

A recorded test run establishes only what that command checked. Untested requirements can still fail.

## My role

I set the direction for how the runtime should distinguish attempted work from checked work. I used AI coding agents for implementation and test work.

Reviewed against [revision 9bca2730](https://github.com/gthgomez/Babel/commit/9bca273007c9cc2a4235a233c9fff31fee652a0c) on December 26, 2026. This walkthrough describes source and test expectations. It does not report a fresh test run.
