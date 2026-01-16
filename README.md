# 🎁 ENGSE207 Software Architecture – MIDTERM BONUS EXAM
## Client–Server Architecture (Version 2)

---

## 👤 ข้อมูลนักศึกษา
- **ชื่อ-นามสกุล:** นาย ณัฏธพงษ์ เรือนเทศ
- **รหัสนักศึกษา:** 66543210011-3
- **หมู่เรียน:** sec 2
---

## 🎯 วัตถุประสงค์ของงาน

งานนี้เป็นการ Refactor ระบบ **Student Management System**  
จากเดิมที่เป็น **Layered Architecture**  
ให้เป็น **Client–Server Architecture** ตามโจทย์ Bonus Exam

วัตถุประสงค์หลัก:
1. แยก Frontend และ Backend ออกจากกันอย่างชัดเจน
2. สร้าง Backend ในรูปแบบ RESTful API
3. ให้ Frontend ติดต่อ Backend ผ่าน HTTP (JSON)
4. รองรับการ Deploy Backend บน Virtual Machine (VM)

---

## 🏗 สถาปัตยกรรมระบบ

### Before: Layered Architecture
- Frontend และ Backend อยู่ในโปรเจกต์เดียวกัน
- UI เรียกใช้งาน Service และ Database โดยตรง
- ไม่เหมาะกับการ Deploy หรือ Scale

### After: Client–Server Architecture
- **Backend (Server):**
  - Node.js + Express
  - ทำหน้าที่ให้บริการ REST API
  - รันบน Virtual Machine
- **Frontend (Client):**
  - HTML, CSS, JavaScript
  - เรียก API ผ่าน HTTP
  - รันบน Local Machine

---

## 📁 โครงสร้างโปรเจกต์

midterm-bonus-<student-id>/
├── backend/ # Server (VM)
│ ├── server.js
│ ├── package.json
│ └── src/
│ └── presentation/
│ └── middlewares/
│ └── cors.js
│
├── frontend/ # Client (Local)
│ ├── index.html
│ ├── css/
│ │ └── style.css
│ └── js/
│ ├── api.js
│ └── app.js
│
└── README.md

yaml
คัดลอกโค้ด

---

## ⚙️ Backend (Server)

Backend ถูกพัฒนาโดยใช้ **Node.js และ Express**  
ทำหน้าที่เป็น REST API สำหรับจัดการข้อมูลนักศึกษา

### คุณสมบัติ
- CRUD นักศึกษา
- Update GPA
- Update Status
- ใช้ JSON เป็นรูปแบบข้อมูล
- มี CORS Middleware เพื่อรองรับ Client จากต่าง Origin

### การรัน Backend
```bash
cd backend
npm install
node server.js
Backend จะรันที่:

arduino
คัดลอกโค้ด
http://localhost:3000
🌐 Frontend (Client)
Frontend พัฒนาโดยใช้ HTML, CSS และ JavaScript (Vanilla JS)
ทำหน้าที่เป็น Client สำหรับเรียกใช้งาน REST API จาก Backend

การรัน Frontend
bash
คัดลอกโค้ด
cd frontend
python3 -m http.server 8000
เข้าใช้งานผ่าน Browser:

arduino
คัดลอกโค้ด
http://localhost:8000
🔗 การสื่อสารระหว่าง Client–Server
Frontend เรียก API ผ่าน fetch

ใช้ HTTP Methods:

GET

POST

PUT

PATCH

DELETE

ส่งข้อมูลในรูปแบบ JSON

Backend ตอบกลับเป็น JSON

🚀 การ Deploy บน Virtual Machine
ในระบบจริง:

Backend สามารถนำไปรันบน Virtual Machine

Frontend จะเชื่อมต่อ Backend ผ่าน IP Address ของ VM

ต้องเปิด CORS เพื่อให้ Client เชื่อมต่อได้

ตัวอย่าง:

nginx
คัดลอกโค้ด
Frontend (Local) → http://<VM-IP>:3000/api/students
📝 สรุป
โปรเจกต์นี้แสดงให้เห็นการ Refactor ระบบจาก
Layered Architecture → Client–Server Architecture

โดยมีการ:

แยก Frontend และ Backend ชัดเจน

ใช้ REST API เป็นตัวกลาง

รองรับการ Deploy บน VM

เข้าใจหลักการ Client–Server ตามที่เรียนในรายวิชา ENGSE207