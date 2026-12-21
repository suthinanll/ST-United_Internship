# TaskFlow – Week 6: Testing Fundamentals

Manual testing of TaskFlow: a test plan, 58 test cases and bug reports.
The app that is tested is in [`../week-05-backend-api`](../week-05-backend-api).

| File | What it is |
|---|---|
| [`test-plan.md`](test-plan.md) | What is tested, how, and when testing is finished |
| `test-cases.xlsx` | 58 test cases, with a summary that counts the results |
| [`bug-reports.md`](bug-reports.md) | Two bugs found while building the app, and a template for new ones |
| `jira-import.csv` | The tasks and bugs, ready to import into Jira |

> The results in `test-cases.xlsx` are still **Not Run**. They are filled in during Week 6.

## วิธีทำงานสัปดาห์นี้

| วัน | สิ่งที่ทำ |
|---|---|
| จันทร์ | อ่านแนวคิดด้านล่างและ `test-plan.md` แล้วปรับแผนให้เป็นของตัวเอง |
| อังคาร | เทสโมดูล Accounts และ Security |
| พุธ | เทสโมดูล Projects และ Tasks |
| พฤหัสบดี | เทสโมดูล Home และ Interface แล้วเขียน bug report |
| ศุกร์ | เทสซ้ำหลังแก้บั๊ก สรุปผล และนำเสนอ |

**ขั้นตอนการเทส**
1. เปิดแอปตาม README ของ Week 5 แล้วรัน `npm run db:reset` หนึ่งครั้ง (ลบข้อมูลทั้งหมดในฐานข้อมูล)
2. เปิด `test-cases.xlsx` แท็บ Test Cases แล้วทำตามช่อง Steps
3. กรอกเฉพาะช่องสีเหลือง ตัวเลขในแท็บ Summary จะเปลี่ยนเอง
4. ถ้าผลไม่ตรงกับ Expected result ให้เลือก Fail และเขียนบั๊กใน `bug-reports.md`

## แนวคิดที่ควรรู้

| คำ | ความหมาย | ตัวอย่างใน TaskFlow |
|---|---|---|
| Equivalence partitioning | แบ่งข้อมูลเป็นกลุ่ม แล้วเลือกเทสกลุ่มละตัว | อีเมลถูกรูปแบบ กับผิดรูปแบบ |
| Boundary value analysis | เทสที่ขอบของเงื่อนไข เพราะมักผิดตรงนั้น | รหัสผ่าน 7 กับ 8 ตัว |
| Decision table | เทสทุกคู่ของเงื่อนไข | อีเมลถูก/ผิด คู่กับรหัสผ่านถูก/ผิด |
| State transition | เทสการเปลี่ยนสถานะ | To Do ไป Done |
| Error guessing | เดาจากประสบการณ์ว่าอะไรน่าจะพัง | ชื่อที่มีแต่ช่องว่าง |
| Severity กับ Priority | ร้ายแรงแค่ไหน กับต้องแก้เร็วแค่ไหน | คำผิดบนหน้าแรก: ไม่ร้ายแรง แต่ควรแก้เร็ว |
| Retest กับ Regression | เทสจุดที่แก้แล้วซ้ำ กับเทสส่วนอื่นว่าไม่พังตาม | แก้ BUG-001 แล้วรัน TASK-07 และเทสงานข้ออื่น |

## ใช้กับ Jira
1. สร้างบัญชีและโปรเจกต์ใน Jira ด้วยตัวเอง หรือใช้โปรเจกต์ที่พี่เลี้ยงให้
2. ค้นหาเมนู import จากไฟล์ CSV แล้วเลือก `jira-import.csv`
3. จับคู่คอลัมน์ Summary, Issue Type, Priority, Labels และ Description
4. ย้ายการ์ดตามงานจริง: To Do → In Progress → Done

บางโปรเจกต์ให้เฉพาะผู้ดูแล import ได้ ถ้าไม่เห็นเมนู ให้ถามพี่เลี้ยงหรือสร้างการ์ดเอง

## Checklist
- [ ] Test plan reviewed
- [ ] All 58 cases have a result
- [ ] Every Fail has a bug report
- [ ] Fixed bugs were tested again
- [ ] Results summarised for Friday
