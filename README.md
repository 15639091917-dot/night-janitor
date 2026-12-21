# Night Janitor

An Omega agent crew that takes the docs-drift night shift, built for the
WeMakeDevs **Night Shift** hackathon (Dec 17–23, 2026).

Every team has a repo where the docs quietly stop matching the code.
Night Janitor watches it overnight so nobody has to.

## The crew

| Agent | Job |
|---|---|
| **Scout** | Scans the target repo each cycle: exported functions vs documented API, TODO/FIXME markers |
| **Fixer** | Regenerates `target/docs/api.md` when docs drift from code (generated docs only — never touches code) |
| **Verifier** | Runs each check as an Omega **governed command** (`defineHarness` from `@future-agi/omega-sdk`), so every verification leaves a receipt |
| **Reporter** | Keeps `runs/morning-report.md` current: what was done, what was fixed, honest notes |

## Crash safety (pull-the-plug)

Progress is checkpointed to `state.json` after every cycle. Kill the process
mid-shift, start it again, and it skips finished cycles and carries on from
the last saved step — finished work is never repeated. The Omega harness
state (memory event log, promotion ledger) also persists under `.omega/`.

## Run it

Requires Node.js >= 22.18.

```sh
npm install
npm start            # cycles every 300s until stopped
```

Demo / test mode:

```sh
CYCLE_SECONDS=2 MAX_CYCLES=3 npm start
npm test
```

The timestamped run log lands in `runs/night-shift.log`; the handover note
in `runs/morning-report.md`.

## Tools used

- **Tirion** (Sonar's coding agent, free beta) with a free local model via
  Ollama — used to build and review this project; session notes in
  `docs/tirion-session.md`.
- **Omega** (`@future-agi/omega-core`, `@future-agi/omega-sdk`,
  `@future-agi/omega-memory`) — the crew runs on its durable harness;
  verification steps are governed commands with receipts.
- **SonarQube Cloud** — quality gate on the main branch (link in the
  hackathon submission).
- Muse (Anthropic) also assisted with scaffolding and review, per the
  hackathon rule to list other AI tools used.
