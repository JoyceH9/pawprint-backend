from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ReminderCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200)
    reminder_type: str = Field(..., pattern="^(vet|feeding|medication|grooming|other)$")
    frequency: str = Field(..., pattern="^(once|daily|weekly|monthly)$")
    next_due_datetime: datetime
    location: str | None = None
    notes: str | None = None
    is_enabled: bool = True


class ReminderUpdate(BaseModel):
    title: str | None = Field(None, min_length=1, max_length=200)
    reminder_type: str | None = Field(None, pattern="^(vet|feeding|medication|grooming|other)$")
    frequency: str | None = Field(None, pattern="^(once|daily|weekly|monthly)$")
    next_due_datetime: datetime | None = None
    location: str | None = None
    notes: str | None = None
    is_enabled: bool | None = None


class ReminderResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    pet_id: int
    title: str
    reminder_type: str
    frequency: str
    next_due_datetime: datetime
    location: str | None = None
    notes: str | None = None
    is_enabled: bool
    created_at: datetime
