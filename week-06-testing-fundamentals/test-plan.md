# TaskFlow – Test Plan

| | |
|---|---|
| **Product** | TaskFlow (`week-05-backend-api/`): React website, Express API, SQLite |
| **Test period** | Manual tests 28/12/2026 – 01/01/2027, automated tests 04/01 – 08/01/2027 |
| **Tester** | IT Intern, ST United |

## 1. Goal
Find out whether people can safely manage their own projects and tasks, and whether mistakes are handled with clear messages.

## 2. Scope

| Tested | Not tested |
|---|---|
| Register, sign in, sign out | Many users at the same time (load testing) |
| Projects: add, edit, delete, search | Browsers other than Google Chrome |
| Tasks: add, edit, delete, change status, details | Real phones (only a phone-sized window) |
| Home: totals, due soon, progress | A full security test |
| Each user sees only their own data | Features planned for Week 8, such as drag and drop |
| Phone-sized screen, error messages | |

## 3. How we test

| Level | What it checks | Tool | Week |
|---|---|---|:---:|
| Manual | Everything a user sees and does | Browser and `test-cases.xlsx` | 6 |
| Unit | Single functions, such as progress and value limits | Vitest | 7 |
| API | Requests, status codes and access rights | Postman | 7 |
| End-to-end | The main user flows in a real browser | Playwright | 7 |

**Design techniques:** equivalence partitioning, boundary value analysis, decision table, state transition and error guessing. Each test case names the one it uses.

## 4. Environment
- Windows 11, Google Chrome, Node.js 22
- Website http://localhost:5173, API http://localhost:4000
- Sample data: run `npm run db:reset` in `week-05-backend-api` before the first test. **It deletes everything in the database.**
- Use made-up emails and passwords only.

## 5. Start and finish

**Start when** the app opens, the sample data is loaded and the test cases are reviewed.

**Finish when**
- every test case was run, or is Blocked with a reason
- all High priority cases pass
- no Critical or High bug is open

**Pause when** nobody can sign in, or the app does not open.

## 6. Risks

| Risk | What we do about it |
|---|---|
| One user sees another user's data | High priority cases SEC-01 to SEC-05, run again after every change to the API |
| A fix breaks something else | Run the automated tests after every change |
| Tests change the data that other tests need | Reset the sample data before a full test run |
| The developer and the tester are the same person | Ask a teammate to review the cases and try the app |

## 7. Deliverables
- `test-plan.md`: this plan
- `test-cases.xlsx`: test cases and results
- `bug-reports.md`: bugs found
