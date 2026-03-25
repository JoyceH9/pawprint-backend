from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field


class PetCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    species: str = Field(..., pattern="^(dog|cat|other)$")
    breed: str | None = None
    birth_date: date | None = None
    weight: float | None = None
    weight_unit: str = "kg"
    gender: str = Field(..., pattern="^(male|female|unknown)$")
    bio: str | None = None
    avatar_url: str | None = None
    health_status: str = "Good"


class PetUpdate(BaseModel):
    name: str | None = Field(None, min_length=1, max_length=100)
    species: str | None = Field(None, pattern="^(dog|cat|other)$")
    breed: str | None = None
    birth_date: date | None = None
    weight: float | None = None
    weight_unit: str | None = None
    gender: str | None = Field(None, pattern="^(male|female|unknown)$")
    bio: str | None = None
    avatar_url: str | None = None
    health_status: str | None = None


class PetResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    owner_id: int
    name: str
    species: str
    breed: str | None = None
    birth_date: date | None = None
    weight: float | None = None
    weight_unit: str
    gender: str
    bio: str | None = None
    avatar_url: str | None = None
    health_status: str
    created_at: datetime
