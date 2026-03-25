# PawPrint Backend

A production-ready REST API for the **PawPrint** pet management application, built with FastAPI and SQLAlchemy 2.0 (async).

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | FastAPI 0.111 |
| ORM | SQLAlchemy 2.0 (async) |
| Database | MySQL via aiomysql |
| Auth | JWT (python-jose) + bcrypt (passlib) |
| Migrations | Alembic |
| Image Processing | Pillow |
| File Upload | python-multipart |

---

## Project Structure

```
pawprint_backend/
├── app/
│   ├── main.py          # FastAPI entry point
│   ├── config.py        # Settings (env-driven)
│   ├── database.py      # Async engine + session
│   ├── dependencies.py  # get_current_user
│   ├── models/          # SQLAlchemy models
│   ├── schemas/         # Pydantic v2 schemas
│   ├── routers/         # API route handlers
│   └── services/        # Business logic (auth, image)
├── uploads/             # Stored images
├── alembic/             # DB migrations
├── requirements.txt
├── .env.example
└── alembic.ini
```

---

## Quick Start

### 1. Clone & Install

```bash
cd pawprint_backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your database credentials and a strong SECRET_KEY
```

### 3. Create Database

```sql
CREATE DATABASE pawprint CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 4. Run Migrations

```bash
alembic revision --autogenerate -m "initial schema"
alembic upgrade head
```

### 5. Start the Server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Visit **http://localhost:8000/docs** for the interactive Swagger UI.

---

## API Overview

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login (returns JWT) |

### Pets
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/pets` | List user's pets |
| POST | `/pets` | Create pet |
| GET | `/pets/{id}` | Get pet |
| PUT | `/pets/{id}` | Update pet |
| DELETE | `/pets/{id}` | Delete pet |

### Medical Records
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | `/pets/{id}/medical/vaccinations` | Vaccinations |
| DELETE | `/pets/{id}/medical/vaccinations/{id}` | Delete vaccination |
| GET/POST | `/pets/{id}/medical/dewormings` | Dewormings |
| DELETE | `/pets/{id}/medical/dewormings/{id}` | Delete deworming |
| GET/POST | `/pets/{id}/medical/vet-visits` | Vet visits |
| GET/PUT/DELETE | `/pets/{id}/medical/vet-visits/{id}` | Single vet visit |

### Daily Logs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/pets/{id}/logs?date=YYYY-MM-DD` | List logs (optionally filtered) |
| POST | `/pets/{id}/logs` | Create log |
| POST | `/pets/{id}/logs/{log_id}/activities` | Add activity |
| DELETE | `/pets/{id}/logs/{log_id}/activities/{act_id}` | Delete activity |

### Reminders
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | `/pets/{id}/reminders` | List/Create |
| PUT/DELETE | `/pets/{id}/reminders/{id}` | Update/Delete |
| PATCH | `/pets/{id}/reminders/{id}/toggle` | Toggle enabled |

### Upload
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/upload/image` | Upload image (JPEG/PNG/WebP, ≤10MB) |

---

## Authentication

All endpoints (except `/auth/*`) require a **Bearer token** in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

---

## Image Upload

- **Accepted formats:** JPEG, PNG, WebP
- **Max size:** 10 MB
- **Auto-processing:** Resized to ≤1200px wide, saved as JPEG at 85% quality
- **Access:** Uploaded files served at `/uploads/<filename>`

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | `mysql+aiomysql://root:password@localhost:3306/pawprint` | MySQL connection URL |
| `SECRET_KEY` | `your-secret-key-change-in-production` | JWT signing secret |
| `ALGORITHM` | `HS256` | JWT algorithm |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `10080` (7 days) | Token TTL |
| `UPLOAD_DIR` | `uploads` | Directory for uploaded images |
| `MAX_IMAGE_SIZE` | `10485760` (10 MB) | Max upload size in bytes |
