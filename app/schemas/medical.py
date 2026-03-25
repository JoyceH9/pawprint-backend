from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


# ─── Vaccination ───────────────────────────────────────────────────────────────

class VaccinationCreate(BaseModel):
    vaccine_name: str = Field(..., min_length=1, max_length=200)
    administered_date: date
    next_due_date: date | None = None
    clinic: str | None = None
    notes: str | None = None


class VaccinationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    pet_id: int
    vaccine_name: str
    administered_date: date
    next_due_date: date | None = None
    clinic: str | None = None
    notes: str | None = None
    created_at: datetime


# ─── Deworming ─────────────────────────────────────────────────────────────────

class DewormingCreate(BaseModel):
    medication: str = Field(..., min_length=1, max_length=200)
    administered_date: date
    weight_at_time: float | None = None
    notes: str | None = None


class DewormingResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    pet_id: int
    medication: str
    administered_date: date
    weight_at_time: float | None = None
    notes: str | None = None
    created_at: datetime


# ─── VetVisit ──────────────────────────────────────────────────────────────────

class VetVisitCreate(BaseModel):
    visit_type: str = Field(..., min_length=1, max_length=100)
    visit_date: date
    doctor_name: str | None = None
    clinic: str | None = None
    diagnosis: str | None = None
    treatment: str | None = None
    notes: str | None = None
    status: str = Field(..., pattern="^(completed|scheduled|cancelled)$")


class VetVisitUpdate(BaseModel):
    visit_type: str | None = Field(None, min_length=1, max_length=100)
    visit_date: date | None = None
    doctor_name: str | None = None
    clinic: str | None = None
    diagnosis: str | None = None
    treatment: str | None = None
    notes: str | None = None
    status: str | None = Field(None, pattern="^(completed|scheduled|cancelled)$")


class VetVisitResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    pet_id: int
    visit_type: str
    visit_date: date
    doctor_name: str | None = None
    clinic: str | None = None
    diagnosis: str | None = None
    treatment: str | None = None
    notes: str | None = None
    status: str
    created_at: datetime
