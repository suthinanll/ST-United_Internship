# TaskFlow – Project Summary

TaskFlow is a web app for managing projects and tasks on a Kanban board (To Do, In Progress, Done).
I built it step by step as the mini project of my Intern Plan, Weeks 4 to 7, with help from AI tools.

| | |
|---|---|
| **Intern** | Suthinan Lamlong, IT Intern, ST United |
| **Period** | 14/12/2026 – 08/01/2027 (Weeks 4–7) |
| **Repository** | https://github.com/suthinanll/ST-United_Internship |

## Progress

| Week | Topic | Output | Status |
|:---:|---|---|:---:|
| 4 | React frontend | Website with Home, Projects and Board pages | ✅ Done |
| 5 | Backend API | REST API, SQL database, sign-in, Swagger docs | ✅ Done |
| 6 | Manual testing | Test plan, 58 test cases, bug reports | Prepared, testing not started |
| 7 | Automated testing | Unit, API (Postman) and browser (Playwright) tests | Tests written, all passing |

## Try it with the test account

The app runs on your own computer (it is not online). A test account with sample projects and tasks is created by the seed script.

| | |
|---|---|
| **Email** | `demo@taskflow.test` |
| **Password** | The `DEMO_PASSWORD` value in `week-05-backend-api/server/.env.example` |

This account is for local testing only and holds sample data, not real data.

1. In `week-05-backend-api`, run `npm install` and then `npm run setup`.
2. Copy `server/.env.example` to `server/.env` and set `JWT_SECRET` (see the Week 5 README).
3. Run `npm run db:reset` to create the test account and sample data. It deletes everything in the database first, including other accounts.
4. Run `npm start`, open http://localhost:5173 and sign in with the test account.

You can also try the API in Swagger at http://localhost:4000/api-docs.

## Features

- **Accounts:** register, sign in, sign out. Each user sees only their own data.
- **Home:** totals, tasks due soon (late ones marked "Overdue"), and progress of each project
- **Projects:** add, edit, delete and search. Deleting a project also deletes its tasks.
- **Board:** three columns. Each task has a title, description, status, priority and due date, and opens in a details window.
- **Errors:** clear messages for missing fields, wrong addresses and a server that is offline, with a "Try again" button
- **Mobile:** on a phone-sized screen the columns stack and the menu becomes a hamburger menu

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React 19, Vite, React Router, Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express 5, Sequelize (ORM), SQLite |
| Security | bcrypt password hashing, JWT tokens, Zod input checks |
| API docs | Swagger (OpenAPI) |
| Testing | Vitest, Postman/Newman, Playwright |

## How it works

The app has three parts. Each part talks only to the next one.

```mermaid
flowchart LR
    A["Frontend<br/>React website<br/>localhost:5173"] -- "HTTP request (JSON) + token" --> B["Backend<br/>Express API<br/>localhost:4000/api"]
    B -- "Sequelize (ORM) turns code into SQL" --> C[("Database<br/>SQLite file<br/>server/data/taskflow.db")]
    C -- rows --> B
    B -- "JSON response" --> A
```

The website never reads the database directly. Every request goes through the API, which checks who is signed in, whether the data is valid, and who owns the data.

### Frontend (`week-05-backend-api/client`)

- Every page talks to the server through a single function, `request()` in `src/services/apiClient.js`.
- The API address comes from `client/.env` (`VITE_API_URL`).
- After sign-in, the token is saved in the browser (`localStorage`) and sent with every request in the `Authorization: Bearer <token>` header.
- The function handles responses in one place: on success it returns the data, on `401` it clears the token and goes back to the Sign in page, and on `400` it shows the error under the field that is wrong.

### Backend (`week-05-backend-api/server`)

Each request passes through these steps in order:

1. **CORS** accepts requests only from the website's address.
2. **express.json()** reads the JSON body.
3. **requireAuth** checks the JWT token and finds the signed-in user. This applies to every route except `/api/auth`.
4. **Zod** checks the data that was sent. Bad data gets a `400` response.
5. **Routes** (`auth`, `projects`, `tasks`) do the work and ask the database for data.
6. **Error handler** turns every error into the same response format (`400`, `401`, `404`, `409`).

### Database (SQLite)

- SQLite stores everything in one file. Sequelize defines the tables (User, Project, Task) and their links.
- Deleting a project also deletes its tasks (`onDelete: CASCADE`).
- Every query includes the signed-in user's `userId`. If user B asks for user A's project, the API answers `404`, as if it did not exist. The Postman "Security" tests check this.

### Example: signing in and opening the projects page

```mermaid
sequenceDiagram
    actor U as User
    participant F as Frontend (React)
    participant B as Backend (Express)
    participant D as Database (SQLite)
    U->>F: Enter email and password
    F->>B: POST /api/auth/login
    B->>D: Find the user by email
    D-->>B: User row with password hash
    B->>B: Compare the password with bcrypt, create a JWT (1 day)
    B-->>F: 200 { token, user }
    F->>F: Save the token in localStorage
    F->>B: GET /api/projects + Bearer token
    B->>B: requireAuth checks the token
    B->>D: SELECT projects WHERE userId = signed-in user
    D-->>B: Project rows
    B-->>F: 200 [projects]
    F-->>U: Show the project cards
```

Changing a task's status works the same way: the website sends `PATCH /api/tasks/:id` with `{ "status": "done" }`, the API checks the value and that the task belongs to the user, updates the row, and sends the updated task back so the board can refresh.

### From Week 4 to Week 5

In Week 4 the website used json-server, a temporary API with no sign-in and no data checks. In Week 5 it switched to the real Express API and database. The pages hardly changed, because all requests already went through `apiClient.js`.

## Database

![TaskFlow database diagram](images/taskflow-er-diagram.png)

- One **user** has many **projects**, and one **project** has many **tasks**.
- `userId` and `projectId` are foreign keys that link the tables.
- Passwords are stored only as hashes (`passwordHash`), never as plain text.

## API

All addresses start with `/api`. Everything except register and login needs a sign-in token.

| Method | Address | What it does |
|---|---|---|
| POST | `/auth/register` | Create an account |
| POST | `/auth/login` | Sign in and get a token (valid for 1 day) |
| GET | `/auth/me` | The signed-in user |
| GET, POST | `/projects` | List or create projects |
| GET, PATCH, DELETE | `/projects/:id` | Read, change or delete a project and its tasks |
| GET, POST | `/tasks` | List or create tasks |
| GET, PATCH, DELETE | `/tasks/:id` | Read, change or delete a task |

## Testing

| Level | Tool | Result |
|---|---|---|
| Manual | Test plan and `test-cases.xlsx` | 58 test cases written, to be run in Week 6 |
| Unit | Vitest | 23 / 23 passed |
| API | Postman (run with Newman) | 24 requests, 40 / 40 checks passed |
| Browser (end-to-end) | Playwright | 22 / 22 passed |

The automated tests cover 52 of the 58 test cases. The other 6 are checked by hand.

**Bugs found and fixed while building**

| ID | Bug | Fix |
|---|---|---|
| BUG-001 | Changing a task's status also changed its title and description | Each database column now gets its own settings |
| BUG-002 | After signing out, the next user landed on the previous user's page | Signing out now always goes to the Sign in page |

## What I learned

- How a frontend, an API and a database work together
- How to keep each user's data private with tokens and ownership checks
- How to design test cases with techniques such as boundary values and decision tables
- How to automate tests so a change can be checked in minutes

## Next steps

- Week 6: run the 58 manual test cases and report the results in Jira
- Week 7: review and extend the automated tests
- Week 8: frontend features such as drag and drop, and cross-testing with a teammate

## Folders

| Folder | Contents |
|---|---|
| `week-04-react/` | Week 4 website with a temporary API (json-server) |
| `week-05-backend-api/` | Full app: website and API |
| `week-06-testing-fundamentals/` | Test plan, test cases and bug reports |
| `week-07-api-automation-testing/` | Automated tests |
