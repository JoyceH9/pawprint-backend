from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.pet import Pet
from app.models.reminder import Reminder
from app.models.user import User
from app.schemas.reminder import ReminderCreate, ReminderResponse, ReminderUpdate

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


async def _get_reminder_or_404(reminder_id: int, pet_id: int, db: AsyncSession) -> Reminder:
    result = await db.execute(
        select(Reminder).where(Reminder.id == reminder_id, Reminder.pet_id == pet_id)
    )
    reminder = result.scalar_one_or_none()
    if not reminder:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Reminder not found.")
    return reminder


@router.get("/{pet_id}/reminders", response_model=list[ReminderResponse])
async def list_reminders(
    pet_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """List all reminders for a pet."""
    await _check_pet_ownership(pet_id, current_user, db)
    result = await db.execute(
        select(Reminder).where(Reminder.pet_id == pet_id).order_by(Reminder.next_due_datetime)
    )
    return result.scalars().all()


@router.post(
    "/{pet_id}/reminders",
    response_model=ReminderResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_reminder(
    pet_id: int,
    reminder_in: ReminderCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Create a new reminder for a pet."""
    await _check_pet_ownership(pet_id, current_user, db)
    reminder = Reminder(**reminder_in.model_dump(), pet_id=pet_id)
    db.add(reminder)
    await db.flush()
    await db.refresh(reminder)
    return reminder


@router.put("/{pet_id}/reminders/{reminder_id}", response_model=ReminderResponse)
async def update_reminder(
    pet_id: int,
    reminder_id: int,
    reminder_in: ReminderUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Update a reminder."""
    await _check_pet_ownership(pet_id, current_user, db)
    reminder = await _get_reminder_or_404(reminder_id, pet_id, db)
    for field, value in reminder_in.model_dump(exclude_unset=True).items():
        setattr(reminder, field, value)
    await db.flush()
    await db.refresh(reminder)
    return reminder


@router.delete("/{pet_id}/reminders/{reminder_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_reminder(
    pet_id: int,
    reminder_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete a reminder."""
    await _check_pet_ownership(pet_id, current_user, db)
    reminder = await _get_reminder_or_404(reminder_id, pet_id, db)
    await db.delete(reminder)


@router.patch("/{pet_id}/reminders/{reminder_id}/toggle", response_model=ReminderResponse)
async def toggle_reminder(
    pet_id: int,
    reminder_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Toggle a reminder's is_enabled status."""
    await _check_pet_ownership(pet_id, current_user, db)
    reminder = await _get_reminder_or_404(reminder_id, pet_id, db)
    reminder.is_enabled = not reminder.is_enabled
    await db.flush()
    await db.refresh(reminder)
    return reminder
