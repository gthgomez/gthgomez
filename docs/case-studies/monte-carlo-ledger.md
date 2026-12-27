# Monte Carlo Ledger · Two plans finish at $300. Only one protects the reserve.

A household has $450, a $320 utility bill and a $250 paycheck arriving three days late. Can it spend $80 and keep $100 in reserve?

[Try the sample household](https://montecarlo-ledger.vercel.app/) · [Repository](https://github.com/gthgomez/MonteCarlo-Ledger) · [Portfolio](../../README.md)

## The engineering decision

A local-first SQLite ledger supports a Python API and a browser workspace. The comparison here runs in the web client. Home puts a side-by-side purchase decision ahead of the broader planning tools.

The preview builds two schedules with the same pay delay, changing only where the purchase enters the sequence. The browser computes the margin in cents by subtracting the reserve from each path’s lowest balance. An in-memory preview leaves the original household untouched.

If both margins are negative, the verdict can flag both options as short. A payday that falls on the comparison date can require confirmation.

[Trace the implementation](https://github.com/gthgomez/MonteCarlo-Ledger/blob/942e9612eaa8d559b9f3399b5858d7e3e6b801da/web/src/lib/purchase-preview.ts#L6) · [Related decision](https://github.com/gthgomez/MonteCarlo-Ledger/blob/942e9612eaa8d559b9f3399b5858d7e3e6b801da/web/src/lib/purchase-preview.ts#L37)

## Read the regression test

Buy today and the balances are $370, $50 and $300. The utility bill puts the household $50 below its reserve. Wait for pay and the balances are $130, $380 and $300. The smallest cushion is now $30.

Add a $45 books payment before payday. Waiting now leaves only $85 before the deposit, a $15 shortfall. The test also checks that the earlier preview retained its original low.

[Inspect the test fixture](https://github.com/gthgomez/MonteCarlo-Ledger/blob/942e9612eaa8d559b9f3399b5858d7e3e6b801da/web/src/lib/__tests__/purchase-preview.test.ts#L23) · [Find the key assertion](https://github.com/gthgomez/MonteCarlo-Ledger/blob/942e9612eaa8d559b9f3399b5858d7e3e6b801da/web/src/lib/__tests__/purchase-preview.test.ts#L45)

## Tradeoffs and limits

Reporting the low point makes timing risk visible. A single ending balance hides it, while comparing different payday assumptions would obscure the effect of waiting.

This is a deterministic test household. It does not estimate the probability of a delayed paycheck or predict an individual’s expenses.

## My role

I set the direction for integer-cent accounting and the distinction between a schedule and a risk estimate. I used AI coding agents for implementation and test work.

Reviewed against [revision 942e9612](https://github.com/gthgomez/MonteCarlo-Ledger/commit/942e9612eaa8d559b9f3399b5858d7e3e6b801da) on December 26, 2026. This walkthrough describes source and test expectations. It does not report a fresh test run.
