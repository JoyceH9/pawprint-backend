from datetime import date, datetime, time

from pydantic import BaseModel, ConfigDict, Field


# ─── Activity ──────────────────────────────────────────────────────────────────

class ActivityCreate(BaseModel):
    time_of_day: time
    activity_type: str = Field(..., pattern="^(meal|exercise|health|grooming|play|sleep|training|other)$")
    title: str = Field(..., min_length=1, max_length=200)
    details: str | None = None
    tag: str | None = None


class ActivityResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    daily_log_id: int
    time_of_day: time
    activity_type: str
    title: str
    details: str | None = None
    tag: str | None = None
    created_at: datetime


# ─── DailyLog ──────────────────────────────────────────────────────────────────

class DailyLogCreate(BaseModel):
    log_date: date
    hydration_pct: int = Field(default=0, ge=0, le=100)
    activity_pct: int = Field(default=0, ge=0, le=100)
    notes: str | None = None
    photo_url: str | None = None


class DailyLogUpdate(BaseModel):
    hydration_pct: int | None = Field(None, ge=0, le=100)
    activity_pct: int | None = Field(None, ge=0, le=100)
    notes: str | None = None
    photo_url: str | None = None


class DailyLogResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    pet_id: int
    log_date: date
    hydration_pct: int
    activity_pct: int
    notes: str | None = None
    photo_url: str | None = None
    created_at: datetime
    activities: list[ActivityResponse] | None = None
