# TaskFlow – Week 4: React frontend

A Kanban task manager. This week covers the frontend only, with json-server as a temporary API.
The Express and SQL backend comes in Week 5.

**Tech:** React (JavaScript), Vite, React Router, Tailwind CSS, shadcn/ui, json-server

## Run it

Needs Node.js 22.12 or newer.

```bash
cd week-04-react
npm install
npm start
```

Then open http://localhost:5173. `npm start` runs both servers; press `Ctrl+C` to stop them.

| Command | What it does |
|---|---|
| `npm start` | React app (port 5173) and API (port 3001) together |
| `npm run dev` | React app only |
| `npm run api` | Temporary API only |
| `npm run db:reset` | Puts the sample data back (3 projects × 5 tasks) |
| `npm run build` | Production build |
| `npm run lint` | Code check |

## Folder structure

```
week-04-react/
├── .env                     API address
├── db.json                  data used by json-server (changes as you use the app)
├── db.seed.json             clean copy of the sample data
├── components.json          shadcn/ui settings
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── pages/               HomePage, ProjectsPage, BoardPage, LoginPage, NotFoundPage
    ├── components/          our own components
    │   └── ui/              shadcn/ui components
    ├── hooks/useApi.js
    ├── services/            all API calls
    └── lib/tasks.js
```

## ไฟล์แต่ละไฟล์ทำอะไร

| ไฟล์ | หน้าที่ |
|---|---|
| `main.jsx` | จุดเริ่มต้นของแอป เปิดใช้ React Router |
| `App.jsx` | กำหนดว่า URL ไหนแสดงหน้าไหน |
| `index.css` | สี ฟอนต์ และไล่เฉดสีหลักของเว็บ |
| `pages/HomePage.jsx` | ตัวเลขสรุป งานใกล้ถึงกำหนด และความคืบหน้าของโปรเจกต์ |
| `pages/ProjectsPage.jsx` | รายการโปรเจกต์ ค้นหา เพิ่ม แก้ไข ลบ |
| `pages/BoardPage.jsx` | หน้าบอร์ด โหลดข้อมูลและจัดการงานทั้งหมดของโปรเจกต์ |
| `pages/LoginPage.jsx` | หน้าล็อกอิน ตรวจเฉพาะช่องว่าง |
| `pages/NotFoundPage.jsx` | หน้า 404 |
| `components/Navbar.jsx` | เมนูด้านบน และ hamburger บนมือถือ |
| `components/ProjectList.jsx` | การ์ดโปรเจกต์ทั้งหมด |
| `components/ProjectForm.jsx` | ฟอร์มเพิ่มและแก้ไขโปรเจกต์ |
| `components/ProjectSummary.jsx` | แผงซ้ายของหน้าบอร์ด |
| `components/KanbanBoard.jsx` | 3 คอลัมน์ To Do, In Progress, Done |
| `components/TaskCard.jsx` | การ์ดงาน สีขอบตามความสำคัญ และ dropdown สถานะ |
| `components/PriorityBadge.jsx` | ป้ายความสำคัญ Low, Medium, High |
| `components/TaskDetails.jsx` | หน้าต่างรายละเอียดงานแบบเต็ม เปิดโดยกดชื่องาน |
| `components/TaskForm.jsx` | ฟอร์มเพิ่มและแก้ไขงาน |
| `components/Modal.jsx` | หน้าต่าง modal พร้อมปุ่ม Cancel/Save ที่ฟอร์มใช้ร่วมกัน |
| `components/ConfirmDialog.jsx` | ถามยืนยันก่อนลบ |
| `components/FormField.jsx` | ป้ายชื่อช่องกรอก และข้อความ error สีแดง |
| `components/OptionSelect.jsx` | dropdown สำหรับสถานะและความสำคัญ |
| `components/ProgressBar.jsx` | แถบความคืบหน้า |
| `components/PageStates.jsx` | หน้ากำลังโหลด, error, ว่างเปล่า และไม่พบข้อมูล |
| `hooks/useApi.js` | โหลดข้อมูล พร้อมสถานะ loading และ error |
| `services/apiClient.js` | เรียก `fetch` และแปลง error เป็นข้อความที่อ่านเข้าใจ |
| `services/projectService.js`, `taskService.js` | คำสั่ง API ของ project และ task |
| `lib/tasks.js` | นับงาน คำนวณความคืบหน้า และจัดรูปแบบวันที่ |

## Checklist

- [ ] Home shows 3 projects and 15 tasks (after `npm run db:reset`)
- [ ] Home lists unfinished tasks by due date, with late ones marked "Overdue"
- [ ] Add, edit and delete a project; deleting it also deletes its tasks
- [ ] Search finds a project by name; a wrong name shows "No projects match your search"
- [ ] Add, edit and delete a task; delete asks first
- [ ] Clicking a task's title opens its details, with Edit and Delete
- [ ] Changing a task's status moves its card and updates the progress
- [ ] Saving without a name or title shows red text under the field
- [ ] Stop the API: "Cannot connect to the server." with "Try again"
- [ ] `/projects/wrong-id` shows "Project not found"; `/abc` shows "Page not found"
- [ ] `/login` checks for empty fields
- [ ] On a phone-sized screen the columns stack and the menu becomes a hamburger
