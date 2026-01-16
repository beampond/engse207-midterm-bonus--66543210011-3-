// frontend/js/api.js

class StudentAPI {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    async getAllStudents() {
        const res = await fetch(`${this.baseURL}`);
        if (!res.ok) throw new Error('Failed to fetch students');
        return res.json();
    }

    async createStudent(data) {
        const res = await fetch(`${this.baseURL}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('Create failed');
        return res.json();
    }

    async updateStudent(id, data) {
        const res = await fetch(`${this.baseURL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('Update failed');
        return res.json();
    }

    async updateGPA(id, gpa) {
        const res = await fetch(`${this.baseURL}/${id}/gpa`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ gpa })
        });
        if (!res.ok) throw new Error('Update GPA failed');
        return res.json();
    }

    async updateStatus(id, status) {
        const res = await fetch(`${this.baseURL}/${id}/status`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });
        if (!res.ok) throw new Error('Update status failed');
        return res.json();
    }

    async deleteStudent(id) {
        const res = await fetch(`${this.baseURL}/${id}`, {
            method: 'DELETE'
        });
        if (!res.ok) throw new Error('Delete failed');
        return res.json();
    }
}

/* 🔥 สำคัญที่สุด */
/* ถ้ายังไม่รัน VM ใช้ localhost ไปก่อนเพื่อส่ง */
window.api = new StudentAPI('http://localhost:3000/api/students');
