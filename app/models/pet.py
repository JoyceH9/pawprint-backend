from datetime import date, datetime, timezone, timedelta

from sqlalchemy import Date, DateTime, Float, ForeignKey, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base

# 北京时间 (UTC+8)
BEIJING_TZ = timezone(timedelta(hours=8))


class Pet(Base):
    __tablename__ = "pets"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    owner_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    species: Mapped[str] = mapped_column(String(20), nullable=False)  # dog/cat/other
    breed: Mapped[str | None] = mapped_column(String(100), nullable=True)
    birth_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    weight: Mapped[float | None] = mapped_column(Float, nullable=True)
    weight_unit: Mapped[str] = mapped_column(String(10), default="kg", nullable=False)
    gender: Mapped[str] = mapped_column(String(20), nullable=False)  # male/female/unknown
    bio: Mapped[str | None] = mapped_column(String(1000), nullable=True)
    avatar_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    health_status: Mapped[str] = mapped_column(String(50), default="Good", nullable=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(BEIJING_TZ), nullable=False
    )

    # Relationships
    vaccinations: Mapped[list] = relationship(
        "Vaccination", back_populates="pet", cascade="all, delete-orphan"
    )
    dewormings: Mapped[list] = relationship(
        "Deworming", back_populates="pet", cascade="all, delete-orphan"
    )
    vet_visits: Mapped[list] = relationship(
        "VetVisit", back_populates="pet", cascade="all, delete-orphan"
    )
    daily_logs: Mapped[list] = relationship(
        "DailyLog", back_populates="pet", cascade="all, delete-orphan"
    )
    reminders: Mapped[list] = relationship(
        "Reminder", back_populates="pet", cascade="all, delete-orphan"
    )
