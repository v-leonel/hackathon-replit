---
name: Follow politicians (local persistence)
description: How "follow your favorite politicians" is persisted in PromessaTracker, and why localStorage instead of accounts.
---

# Follow politicians persistence

Following is persisted client-side in `localStorage` under the key
`promessa-tracker:followed-politicians` (JSON array of politician id strings).

**Why:** PromessaTracker has no auth/user-accounts system; it's a public
read-only transparency dashboard. The task allowed "user accounts OR local
persistence", so localStorage was chosen to avoid building auth.

**How to apply:** The store is a module-level cache + `useSyncExternalStore`
hook (`src/hooks/use-followed-politicians.ts`) so all mounted components stay in
sync within a tab, and a `storage` event listener syncs across tabs. If a real
account system is ever added, migrate this store to a server-backed source while
keeping the same hook interface (`isFollowing`, `follow`, `unfollow`,
`toggleFollow`, `followedIds`).
