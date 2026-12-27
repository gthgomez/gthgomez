# Prismatix · Counting a background expense exactly once

A memory job can cost a fraction of a cent without producing a chat message. How can two spending reports agree without inflating the message count?

[Explore the prerecorded routing preview](https://prismatix-app.vercel.app/demo) · [Repository](https://github.com/gthgomez/Prismatix) · [Portfolio](../../README.md)

## The engineering decision

A multi-provider AI workspace routes requests and keeps usage controls on the server. The spending reports share a SQL source for settled memory charges alongside the original chat rows.

The source selects one user’s cost logs, then adds settled `memory-extract` calls from that user’s memory executions. An existing user-scoped log keyed to the execution takes precedence. The anti-join prevents that execution from entering through both routes.

The function marks the extra rows as non-messages and limits direct execution to the service role among the application roles.

[Trace the implementation](https://github.com/gthgomez/Prismatix/blob/807ec867f5b073e6e512f409c778fc3b4d0aaf40/supabase/migrations/20261226190230_include_settled_memory.sql#L4)

## Read the regression test

Read the mixed-account fixture. Its expected daily total is 0.600325, made up of 0.300325 settled, 0.2 pending and 0.1 legacy estimate. The message count stays at three.

Look at the separate memory-only account. It owes 0.04 in the fixture, with zero messages. The unused account stays at zero. Both checks would expose several forms of cross-account leakage.

[Inspect the test fixture](https://github.com/gthgomez/Prismatix/blob/807ec867f5b073e6e512f409c778fc3b4d0aaf40/tests/integration/memory_spend_test.sql#L45) · [Find the key assertion](https://github.com/gthgomez/Prismatix/blob/807ec867f5b073e6e512f409c778fc3b4d0aaf40/tests/integration/memory_spend_test.sql#L58)

## Tradeoffs and limits

A shared query keeps the reports aligned. It also makes the execution key and status vocabulary part of the accounting contract.

The SQL fixture describes expected behavior. The public routing preview uses synthetic costs and makes no live provider calls. Neither establishes production billing accuracy.

## My role

I set the direction for the separation of routing, spending limits and usage reporting. I used AI coding agents for implementation and test work.

Reviewed against [revision 807ec867](https://github.com/gthgomez/Prismatix/commit/807ec867f5b073e6e512f409c778fc3b4d0aaf40) on December 26, 2026. This walkthrough describes source and test expectations. It does not report a fresh test run.
