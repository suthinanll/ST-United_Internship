# TaskFlow – Week 5: Backend API

TaskFlow now has its own backend: a REST API with a SQL database and user accounts.
It replaces the temporary json-server from Week 4. Every user sees only their own projects and tasks.

**Server:** Node.js, Express, Sequelize (ORM), SQLite, JWT, Zod, Swagger
**Client:** the Week 4 React app, plus Sign in, Register and Sign out

## Run it

Needs Node.js 22.12 or newer. SQLite is a single file, so there is no database to install.

**First time only**

1. Install the packages:
   ```bash
   cd week-05-backend-api
   npm install
   npm run setup
   ```
2. Copy `server/.env.example` to `server/.env`.
3. Set `JWT_SECRET` in `server/.env` to a long random value. This prints one:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
4. Add the sample data:
   ```bash
   npm run db:reset
   ```

**Every time**

```bash
npm start
```

| Address | What it is |
|---|---|
| http://localhost:5173 | The website |
| http://localhost:4000/api-docs | API docs (Swagger), where you can try every request |
| http://localhost:4000/openapi.json | The same docs as a file. Postman can import it |

Sign in with the sample account (`DEMO_EMAIL` and `DEMO_PASSWORD` in `server/.env`), or create your own.

> `npm run db:reset` deletes **everything** in the database, including accounts, before it adds the sample data.

## API

All addresses start with `/api`. Everything except register and login needs the header `Authorization: Bearer <token>`.

| Method | Address | What it does |
|---|---|---|
| POST | `/auth/register` | Create an account |
| POST | `/auth/login` | Sign in and get a token (valid for 1 day) |
| GET | `/auth/me` | The signed-in user |
| GET, POST | `/projects` | List or create projects |
| GET, PATCH, DELETE | `/projects/:id` | Read, change or delete a project (and its tasks) |
| GET, POST | `/tasks` | List or create tasks. `?projectId=1` lists one project |
| GET, PATCH, DELETE | `/tasks/:id` | Read, change or delete a task |

| Status | Meaning |
|---|---|
| 200, 201, 204 | OK, created, deleted |
| 400 | A value is missing or not valid |
| 401 | Not signed in, or wrong email or password |
| 404 | Not found, or it belongs to another user |
| 409 | The email already has an account |

## Database

```mermaid
erDiagram
    USER ||--o{ PROJECT : owns
    PROJECT ||--o{ TASK : contains
    USER {
        int id PK
        string name
        string email UK
        string passwordHash
    }
    PROJECT {
        int id PK
        string name
        string description
        int userId FK
    }
    TASK {
        int id PK
        string title
        string description
        string status
        string priority
        date dueDate
        int projectId FK
    }
```

## ไฟล์แต่ละไฟล์ทำอะไร

**`server/src/`**

| ไฟล์ | หน้าที่ |
|---|---|
| `index.js` | จุดเริ่มต้น สร้างตารางที่ยังไม่มี แล้วเปิดเซิร์ฟเวอร์ |
| `app.js` | รวมทุกส่วนของ API เข้าด้วยกัน |
| `config.js` | อ่านค่าตั้งค่าจาก `.env` |
| `db.js` | ตาราง User, Project, Task และความสัมพันธ์ระหว่างตาราง |
| `schemas.js` | กฎตรวจข้อมูลที่ส่งเข้ามา เช่น ห้ามเว้นว่าง |
| `middleware.js` | ตรวจ token ตรวจข้อมูล และจัดการ error |
| `routes/auth.js` | สมัครสมาชิก ล็อกอิน และข้อมูลผู้ใช้ |
| `routes/projects.js`, `routes/tasks.js` | เพิ่ม อ่าน แก้ไข ลบ |
| `openapi.js` | ข้อมูลสำหรับหน้า Swagger |
| `seed.js` | ล้างฐานข้อมูล แล้วใส่ข้อมูลตัวอย่าง |

**`client/src/`** (เฉพาะส่วนที่ต่างจาก Week 4)

| ไฟล์ | หน้าที่ |
|---|---|
| `context/AuthContext.jsx` | จำว่าใครล็อกอินอยู่ ให้ทุกหน้าใช้ได้ |
| `components/RouteGuards.jsx` | ถ้ายังไม่ล็อกอิน จะพาไปหน้า Sign in |
| `components/AuthForm.jsx` | ฟอร์มที่หน้า Sign in และ Register ใช้ร่วมกัน |
| `pages/RegisterPage.jsx` | หน้าสมัครสมาชิก |
| `services/authService.js` | คำสั่ง API ของการล็อกอิน |
| `services/apiClient.js` | แนบ token ไปกับทุกคำสั่ง |

## How it stays safe

- Passwords are stored only as bcrypt hashes.
- `server/.env` and the database file are ignored by Git.
- The server checks every value and who owns the data, even if the website already did.
- The token is kept in the browser's localStorage. That is simple and fine for learning; a public website should use an httpOnly cookie, and limit how often someone can try to sign in.

## Checklist

- [ ] Register, sign out, and sign in again
- [ ] A wrong password shows "Email or password is incorrect."
- [ ] Opening `/projects` while signed out goes to Sign in, then back to Projects
- [ ] A new account starts empty and cannot see the sample account's projects
- [ ] Add, edit and delete projects and tasks; they are still there after restarting the server
- [ ] In Swagger: log in, press Authorize, then try `GET /projects`
- [ ] Stop the server: "Cannot connect to the server." with "Try again"
