# Fusion Cloud article 1 (access model): LinkedIn post

**Status:** draft 1, 2026-11-26. From Connor's profile, posted with the matching carousel as a document post. No first-person stories (Connor, 2026-11-26).

---

In Oracle Fusion Cloud, a user's access can change with no access request at all.

Role mappings give roles automatically when a worker's assignment matches, and take them away when it stops matching. Transfer someone from purchasing to payables, and their roles follow the HR data.

That's one of several things a Fusion role list doesn't show:

1. Roles inherit duty roles, which hold the privileges. Real access is the whole tree.
2. There are no View or Edit levels. A user holds a privilege or doesn't, and the action is in its name.
3. Data access decides which records. A data access set made automatically for a ledger grants full read and write.
4. Most companies run on copies of Oracle's ORA_ roles, so role names won't match Oracle's.

I wrote up how it fits together and what to pull when you test it. Link in the first comment.

#OracleFusion #SOX #ITAudit

---

**First comment:** How Oracle Fusion Cloud access works, and where a role review misses it: [article link]
