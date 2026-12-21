# TaskFlow – Bug Reports

| ID | Title | Severity | Priority | Status |
|---|---|:---:|:---:|:---:|
| [BUG-001](#bug-001) | Changing a task's status also changes its title and description | Critical | High | Fixed |
| [BUG-002](#bug-002) | The next user lands on the previous user's page after signing in | Low | Medium | Fixed |

**Severity** is how bad the problem is: Critical (data lost or wrong, app unusable), High (main feature broken), Medium (works, but not as it should), Low (small or cosmetic).
**Priority** is how soon it should be fixed.
**Status:** Open → In Progress → Fixed → Closed (after a retest), or Rejected.

---

## BUG-001
**Changing a task's status also changes its title and description**

| | |
|---|---|
| **Found** | 20/12/2026, API check while building Week 5 |
| **Severity / Priority** | Critical / High |
| **Test case** | TASK-07 |
| **Status** | Fixed before the first commit |

**Steps**
1. Create a task with the title "T" and no description.
2. Send `PATCH /api/tasks/1` with `{ "status": "Done" }`.

**Expected:** only the status changes. The title is still "T".
**Actual:** the title and the description both became "Medium", the default priority.

**Cause:** several database columns shared one settings object in `server/src/db.js`. Sequelize writes into that object, so the columns got mixed up.
**Fix:** every column now gets its own object.
**Retest:** passed. Covered by the unit, Postman and Playwright tests named TASK-07.

---

## BUG-002
**The next user lands on the previous user's page after signing in**

| | |
|---|---|
| **Found** | 20/12/2026, browser check while building Week 5 |
| **Severity / Priority** | Low / Medium |
| **Test case** | AUTH-15 |
| **Status** | Fixed before the first commit |

**Steps**
1. Sign in as user A and open Projects.
2. Press Sign out.
3. Sign in as user B.

**Expected:** Home opens.
**Actual:** Projects opens, because the app remembered the last page of user A. No data of user A was shown.

**Cause:** the "return to this page" address was kept after signing out.
**Fix:** signing out now loads a fresh page, so nothing is remembered.
**Retest:** passed. Covered by the Playwright test named AUTH-15.

---

## Template for a new bug

Copy this part, and add a row to the table at the top.

```markdown
## BUG-003
**Short title: what goes wrong, and where**

| | |
|---|---|
| **Found** | DD/MM/YYYY, how it was found |
| **Severity / Priority** |  /  |
| **Test case** |  |
| **Status** | Open |

**Steps**
1.
2.

**Expected:**
**Actual:**
**Screenshot:**
```
