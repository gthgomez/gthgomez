## I build developer tools and backend systems

I’m Jonathan Gomez Aguilar, a computer science student at Southern New Hampshire University. I’m interested in how software can show the reasoning behind a decision, from a coding agent’s test report to a household’s spending plan.

[LinkedIn](https://linkedin.com/in/gthgomez) · [Try a purchase forecast](https://montecarlo-ledger.vercel.app/) · [Play Reliquary](https://reliquary-dusky.vercel.app/)

### [Babel](https://github.com/gthgomez/Babel) · AI developer tools

What if a coding agent reports a passing test that never ran? Babel checks local execution records before it accepts a result. In the linked example, even an exit code of zero can leave the task unverified.

TypeScript · Node.js · Electron

[See the verification logic](docs/case-studies/babel.md) · [Get Babel](https://babel-origin-site.vercel.app/)

### [Monte Carlo Ledger](https://github.com/gthgomez/MonteCarlo-Ledger) · Cash-flow forecasting

Can I buy something today, or should I wait until payday? Change the purchase amount or delay a paycheck in the sample workspace. Watch which bill pushes the projected balance to its lowest point.

[![An $80 sample purchase leaves a low of $1,434.10 today versus $1,514.10 after pay clears](site/media/ledger.jpg)](https://montecarlo-ledger.vercel.app/)

Python · FastAPI · SQLite · TypeScript

[Try the sample](https://montecarlo-ledger.vercel.app/) · [How the comparison works](docs/case-studies/monte-carlo-ledger.md)

### [Prismatix](https://github.com/gthgomez/Prismatix) · AI infrastructure

Explore how a request gets routed between models. The interactive preview replays recorded examples with synthetic costs. The accounting walkthrough shows why rounding each charge too early can make real usage disappear.

TypeScript · Deno · PostgreSQL

[Replay a routing decision](https://prismatix-app.vercel.app/demo) · [Trace the cost calculation](docs/case-studies/prismatix.md)

### More engineering work

- **[GBA Emulator](https://github.com/gthgomez/GBA_Emulator)** · A C++17 emulator. [Inspect the audio timing test](docs/case-studies/gba-emulator.md) and the limits of current hardware testing.
- **[Reliquary](https://github.com/gthgomez/reliquary)** · A playable browser RPG. [Explore Elderhall](https://reliquary-dusky.vercel.app/) or [see how duplicate recovery charges are prevented](docs/case-studies/reliquary.md).
- **[ProofPath](https://github.com/gthgomez/ProofPath)** · An offline learning app. [See what triggers a seven-day Python review](docs/case-studies/proofpath.md). Source is public under proprietary terms.

### How I work

I define requirements, guide architecture and review changes. I use AI coding agents extensively for implementation and tests. Each walkthrough links to the code and a regression test so you can check the reasoning yourself.

[Engineering approach](docs/how-i-build.md) · [Public repositories](https://github.com/gthgomez?tab=repositories) · [Image sources](site/media/SOURCES.md)
