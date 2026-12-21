# TaskFlow – Week 7: API and Automated Testing

Automated tests for the app in [`../week-05-backend-api`](../week-05-backend-api).
Test names start with the test case ID from [Week 6](../week-06-testing-fundamentals), for example `TASK-07`.

| Type | Tool | What it checks | Size |
|---|---|---|---|
| Unit | Vitest | Single functions and value limits | 23 tests |
| API | Postman, Newman | Requests, status codes and access rights | 24 requests, 40 checks |
| End-to-end | Playwright | The main user flows in Google Chrome | 22 tests |

52 of the 58 test cases are covered. The other six stay manual: AUTH-11, TASK-02, TASK-09, UI-02, UI-03 and UI-05.

## Run it

Needs Node.js 22.12 or newer, Google Chrome, and the packages of Week 5 (`npm run setup` there).

```bash
cd week-07-api-automation-testing
npm install
npm test
```

| Command | What it does |
|---|---|
| `npm test` | All tests |
| `npm run test:unit` | Unit tests |
| `npm run test:api` | The Postman collection, without opening Postman |
| `npm run test:e2e` | Browser tests, in a visible Chrome window, one step every half second |
| `$env:HEADLESS=1; npm run test:e2e` | Browser tests, hidden and at full speed (PowerShell) |
| `npx playwright test --ui` | Browser tests, step by step on screen |
| `npm run report` | The report of the last browser tests |

The tests start their own server (port 4100), website (port 5174) and database, so **your own data is not touched** and the app can stay open.

## Use it in Postman
1. Start the app: `npm start` in `week-05-backend-api`.
2. In Postman, press **Import** and choose `postman/TaskFlow.postman_collection.json`.
3. Open the collection and press **Run**. Run it from top to bottom, because later requests use values from earlier ones.

In Postman the requests go to your own app on port 4000. Each run leaves two test accounts (`...@postman.test`) in its database; `npm run db:reset` removes them, together with everything else.

## ไฟล์แต่ละไฟล์ทำอะไร

| ไฟล์ | หน้าที่ |
|---|---|
| `unit/tasks.test.js` | เทสการนับงาน ความคืบหน้า และวันที่ |
| `unit/schemas.test.js` | เทสกฎตรวจข้อมูล เช่น ความยาวสูงสุด |
| `postman/TaskFlow.postman_collection.json` | คำสั่ง API ทั้งหมดพร้อมตัวตรวจผล |
| `scripts/run-postman.js` | เปิดเซิร์ฟเวอร์ทดสอบ รัน collection แล้วปิดให้ |
| `e2e/auth.spec.js` | เทสสมัครสมาชิกและล็อกอิน |
| `e2e/projects.spec.js` | เทสหน้า Home และ Projects |
| `e2e/tasks.spec.js` | เทสหน้าบอร์ด และกรณีเซิร์ฟเวอร์มีปัญหา |
| `e2e/helpers.js` | ฟังก์ชันที่ไฟล์เทสใช้ร่วมกัน เช่น สร้างบัญชี |
| `test-env.js` | พอร์ต ฐานข้อมูล และบัญชีสำหรับเทส |
| `vitest.config.js`, `playwright.config.js` | ตั้งค่าเครื่องมือเทส |

## แบบฝึกหัด
ลองเขียนเองเพื่อให้อธิบายได้ว่าเทสทำงานอย่างไร

1. **Unit:** เทสว่า `getUpcomingTasks` คืนรายการว่าง เมื่อทุกงานเป็น Done
2. **Postman:** เพิ่มคำสั่งสร้างงานโดยไม่ส่ง `projectId` แล้วตรวจว่าได้ 400
3. **Playwright:** เขียน AUTH-11 (ล็อกอินโดยไม่กรอกอะไร) โดยดูตัวอย่างจาก AUTH-02
4. **ดูเทสตอนไม่ผ่าน:** เปลี่ยนข้อความที่คาดไว้ในเทสหนึ่งข้อให้ผิด รันใหม่ อ่าน error แล้วแก้กลับ

## Checklist
- [ ] `npm test` passes
- [ ] The collection runs in Postman
- [ ] I can explain the difference between unit, API and end-to-end tests
- [ ] I wrote at least one test of each type
