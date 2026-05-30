# Chanakya University – Assignment 2 Run Instructions

> **Read this on your Kali Linux machine where the PostgreSQL database lives.**

---

## What Was Built

| Layer | What's New |
|-------|-----------|
| **React Frontend** | Full Vite+React app in `chanakya-react/` |
| **Django Backend** | Added `corsheaders`, updated serializers to return nested objects, `select_related` optimisations, `ALLOWED_HOSTS` fixed |

---

## Step 1 — Install the new Django dependency (django-cors-headers)

```bash
cd /path/to/chanakya_university   # your project root with manage.py

# Activate your venv first
source venv/bin/activate

pip install django-cors-headers
```

---

## Step 2 — Start the Django backend

```bash
# Still in the project root with venv active
python manage.py runserver
```

Django will start at **http://localhost:8000**

Verify APIs work:
```
http://localhost:8000/api/courses/
http://localhost:8000/api/hostel/
http://localhost:8000/api/transport/
http://localhost:8000/api/faculty/1/
```

---

## Step 3 — Install Node dependencies for React

Open a **second terminal**:

```bash
cd /path/to/chanakya_university/chanakya-react

npm install
```

---

## Step 4 — Start the React dev server

```bash
# Still inside chanakya-react/
npm run dev
```

React will start at **http://localhost:5173**

> The Vite proxy forwards all `/api/*` calls to Django at port 8000 — no CORS issues.

---

## What You'll See

| Feature | Behaviour |
|---------|-----------|
| **Registration Popup** | Auto-appears 1.5s after first visit. Fetches courses from API, validates form, POSTs to `/api/register/`. Shows success screen. |
| **Courses Page** | Lists all courses with department filter chips + search |
| **Faculty Page** | Select a course → faculty loads dynamically from `/api/faculty/<id>/` |
| **Hostel Page** | Room-type filter, availability progress bars, stats summary |
| **Transport Page** | Seat-dot visualisation, colour-coded seat availability, search |
| **Header** | Fixed, glassmorphism, responsive with burger menu |
| **Footer** | Links navigate between pages |

---

## Project File Structure

```
chanakya_university/           ← Django project root
├── manage.py
├── chanakya_university/
│   ├── settings.py            ← CORS + ALLOWED_HOSTS updated
│   └── urls.py
├── university/
│   ├── serializers.py         ← Nested department objects
│   └── views.py               ← select_related added
├── facilities/
│   ├── serializers.py         ← Nested course objects in Hostel
│   └── views.py               ← select_related added
├── registrations/             ← Unchanged (already CSRF-exempt)
└── chanakya-react/            ← NEW React frontend
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        ├── components/
        │   ├── Header.jsx / .css
        │   ├── Footer.jsx / .css
        │   └── RegistrationPopup.jsx / .css
        └── pages/
            ├── HomePage.jsx / .css
            ├── CoursesPage.jsx
            ├── FacultyPage.jsx
            ├── HostelPage.jsx
            ├── TransportPage.jsx
            └── PageStyles.css
```

---

## APIs Used by React

| Method | Endpoint | Used By |
|--------|----------|---------|
| GET | `/api/courses/` | Courses page, Registration popup dropdown |
| GET | `/api/faculty/<course_id>/` | Faculty page (dynamic on course select) |
| GET | `/api/hostel/` | Hostel page |
| GET | `/api/transport/` | Transport page |
| POST | `/api/register/` | Registration popup form submission |

---

## Zip for Submission

```bash
cd /path/to/chanakya_university
zip -r chanakya_assignment2.zip . \
  --exclude "*/venv/*" \
  --exclude "*/__pycache__/*" \
  --exclude "*/node_modules/*" \
  --exclude "*/.git/*"
```
