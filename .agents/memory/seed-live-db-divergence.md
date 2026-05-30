---
name: Seed vs live DB divergence
description: The on-disk seed file does not match the live PromessaTracker database; how to seed safely.
---

The canonical `scripts/seed.ts` on disk seeds politicians Lula/Marina/Tarcísio,
but the **live database** contains the original four municipal/state politicians
with integer string ids: `1` Ana Ribeiro (Prefeita), `2` Carlos Mendes
(Governador), `3` Juliana Castro (Senadora), `4` Roberto Almeida (Deputado).

**Why:** merges from divergent branches changed `seed.ts` without re-seeding the
live DB (post-merge only runs `drizzle-kit push`, never re-seeds). So the file
and the DB drifted.

**How to apply:** before seeding child rows (e.g. projects) that reference a
`politicianId`, query the live DB for the actual ids — do NOT trust the names/ids
in `seed.ts`. Keep new seeders idempotent and standalone (delete-then-insert on
only their own table) so they don't wipe live data, and reference the live ids
(`1`–`4`). `scripts/seed-projects.ts` follows this pattern. Run a standalone
seeder with: `pnpm --filter @workspace/scripts exec tsx ./<file>.ts` (file-relative
imports resolve `../lib/db/...` correctly regardless of cwd).
