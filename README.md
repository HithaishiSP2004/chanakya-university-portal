# 🎓 Chanakya University — Inquiry Portal

A full-stack university inquiry portal built with **Django REST Framework** (backend) and **React + Vite** (frontend).

Prospective students and parents can explore courses, faculty, hostel facilities, and transport routes — and register their inquiry details through an auto-appearing popup form.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + Vite, Lucide-React icons, CSS (glassmorphism) |
| **Backend** | Django 4.2, Django REST Framework |
| **Database** | PostgreSQL |
| **CORS** | django-cors-headers |

---

## ✨ Features

- **Inquiry Popup** — auto-appears 1.5 s after page load; collects student name, email, phone, course interest & consent; saves to PostgreSQL
- **Courses Page** — all UG/PG programs with live search and department filter chips
- **Faculty Directory** — select a course → faculty members load dynamically from the API
- **Hostel Facilities** — room-type filter (Single / Double / Triple) with colour-coded availability bars
- **Transport Routes** — bus number, route name, seat-dot visualisation
- **Live Stats** — landing page counts (courses, faculty, hostel rooms, bus routes) pulled directly from the database
- **Campus Hero** — full-width campus photograph with dark gradient overlay and animated zoom
- **Responsive Design** — glassmorphic header with mobile burger menu

---

## 📁 Project Structure

```
chanakya_university/          ← Django project root
├── manage.py
├── chanakya_university/
│   ├── settings.py           ← CORS + ALLOWED_HOSTS
│   ├── urls.py               ← includes /api/stats/
│   └── stats_views.py        ← live stats API
├── university/               ← Department, Course, Faculty
├── facilities/               ← Hostel, Transport
├── registrations/            ← InquiryRegistration
└── chanakya-react/           ← React (Vite) frontend
    └── src/
        ├── App.jsx
        ├── components/
        │   ├── Header.jsx
        │   ├── Footer.jsx
        │   └── RegistrationPopup.jsx
        └── pages/
            ├── HomePage.jsx
            ├── CoursesPage.jsx
            ├── FacultyPage.jsx
            ├── HostelPage.jsx
            └── TransportPage.jsx
```

---

## ⚙️ Setup & Run

### Prerequisites
- Python 3.10+
- Node.js 18+
- PostgreSQL

---

### 1. Clone the repository

```bash
git clone https://github.com/HithaishiSP2004/chanakya-university-portal.git
cd chanakya-university-portal
```

### 2. Backend — Django

```bash
# Create and activate virtual environment
python3 -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate

# Install dependencies
pip install django djangorestframework django-cors-headers psycopg2-binary

# Configure database
# Edit chanakya_university/settings.py → DATABASES section:
#   NAME: chanakya_db  |  USER: chanakya_user  |  PASSWORD: your_password

# Run migrations
python manage.py migrate

# Start server
python manage.py runserver
```

Django runs at **http://localhost:8000**

Verify APIs:
```
GET http://localhost:8000/api/courses/
GET http://localhost:8000/api/hostel/
GET http://localhost:8000/api/transport/
GET http://localhost:8000/api/faculty/1/
GET http://localhost:8000/api/stats/
POST http://localhost:8000/api/register/
```

---

### 3. Frontend — React

```bash
cd chanakya-react
npm install
npm run dev
```

React runs at **http://localhost:5173**

> The Vite proxy automatically forwards all `/api/*` requests to Django at port 8000 — no CORS issues.

---

## 🔌 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/register/` | Save inquiry registration |
| `GET` | `/api/courses/` | List all courses (nested department) |
| `GET` | `/api/faculty/<course_id>/` | Faculty by course |
| `GET` | `/api/hostel/` | Hostel blocks & availability |
| `GET` | `/api/transport/` | Bus routes & seat counts |
| `GET` | `/api/stats/` | Live counts for landing page stats |

---

## 🗄️ Database Models

| Model | Fields |
|-------|--------|
| `Department` | name, hod_name |
| `Course` | name, specialization, department (FK) |
| `Faculty` | name, designation, course (FK), department (FK) |
| `Hostel` | room_type, total_rooms, available_rooms, course (FK) |
| `Transport` | bus_number, route_name, available_seats |
| `InquiryRegistration` | student_name, email, phone, course_interested (FK), consent, registered_at |

---

## 👩‍💻 Author

**Hithaishi S P** — Reg No: 25PG00215 — MCA, Chanakya University

---

## 📝 Assignment Context

- **Assignment 1** — Django REST Framework + PostgreSQL + HTML/JS frontend
- **Assignment 2** — Migrated to React (Vite) SPA using the same Django APIs
