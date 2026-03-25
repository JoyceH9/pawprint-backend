from datetime import date

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.database import get_db
from app.dependencies import get_current_user
from app.models.daily_log import Activity, DailyLog
from app.models.pet import Pet
from app.models.user import User
from app.schemas.daily_log import (
    ActivityCreate,
    ActivityResponse,
    DailyLogCreate,
    DailyLogResponse,
)

router = APIRouter()


async def _check_pet_ownership(pet_id: int, owner: User, db: AsyncSession) -> Pet:
    result = await db.execute(select(Pet).where(Pet.id == pet_id))
    pet = result.scalar_one_or_none()
    if pet is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Pet not found.")
    if pet.owner_id != owner.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You do not have permission to access this pet.",
        )
    return pet


@router.get("/{pet_id}/logs", response_model=list[DailyLogResponse])
async def list_daily_logs(
    pet_id: int,
    log_date: date | None = None,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """
    List daily logs for a pet. Optionally filter by date (?date=YYYY-MM-DD).
    Each log includes its activities.
    """
    await _check_pet_ownership(pet_id, current_user, db)

    stmt = (
        select(DailyLog)
        .where(DailyLog.pet_id == pet_id)
        .options(selectinload(DailyLog.activities))
        .order_by(DailyLog.log_date.desc())
    )
    if log_date:
        stmt = stmt.where(DailyLog.log_date == log_date)

    result = await db.execute(stmt)
    return result.scalars().all()


@router.post("/{pet_id}/logs", response_model=DailyLogResponse, status_code=status.HTTP_201_CREATED)
async def create_daily_log(
    pet_id: int,
    log_in: DailyLogCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Create a daily log entry for a pet."""
    await _check_pet_ownership(pet_id, current_user, db)

    log = DailyLog(**log_in.model_dump(), pet_id=pet_id)
    db.add(log)
    await db.flush()

    # Reload with activities relationship
    result = await db.execute(
        select(DailyLog)
        .where(DailyLog.id == log.id)
        .options(selectinload(DailyLog.activities))
    )
    return result.scalar_one()


@router.post(
    "/{pet_id}/logs/{log_id}/activities",
    response_model=ActivityResponse,
    status_code=status.HTTP_201_CREATED,
)
async def add_activity(
    pet_id: int,
    log_id: int,
    activity_in: ActivityCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Add an activity to a daily log."""
    await _check_pet_ownership(pet_id, current_user, db)

    result = await db.execute(
        select(DailyLog).where(DailyLog.id == log_id, DailyLog.pet_id == pet_id)
    )
    log = result.scalar_one_or_none()
    if not log:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Daily log not found.")

    activity = Activity(**activity_in.model_dump(), daily_log_id=log_id)
    db.add(activity)
    await db.flush()
    await db.refresh(activity)
    return activity


@router.delete(
    "/{pet_id}/logs/{log_id}/activities/{activity_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_activity(
    pet_id: int,
    log_id: int,
    activity_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete an activity from a daily log."""
    await _check_pet_ownership(pet_id, current_user, db)

    # Verify the log belongs to this pet
    result = await db.execute(
        select(DailyLog).where(DailyLog.id == log_id, DailyLog.pet_id == pet_id)
    )
    if not result.scalar_one_or_none():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Daily log not found.")

    result = await db.execute(
        select(Activity).where(Activity.id == activity_id, Activity.daily_log_id == log_id)
    )
    activity = result.scalar_one_or_none()
    if not activity:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Activity not found.")

    await db.delete(activity)
