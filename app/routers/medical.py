from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.medical import Deworming, Vaccination, VetVisit
from app.models.pet import Pet
from app.models.user import User
from app.schemas.medical import (
    DewormingCreate,
    DewormingResponse,
    VaccinationCreate,
    VaccinationResponse,
    VetVisitCreate,
    VetVisitResponse,
    VetVisitUpdate,
)

router = APIRouter()


# ─── Helpers ──────────────────────────────────────────────────────────────────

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


# ─── Vaccinations ─────────────────────────────────────────────────────────────

@router.get("/{pet_id}/medical/vaccinations", response_model=list[VaccinationResponse])
async def list_vaccinations(
    pet_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _check_pet_ownership(pet_id, current_user, db)
    result = await db.execute(
        select(Vaccination).where(Vaccination.pet_id == pet_id)
    )
    return result.scalars().all()


@router.post(
    "/{pet_id}/medical/vaccinations",
    response_model=VaccinationResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_vaccination(
    pet_id: int,
    vacc_in: VaccinationCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _check_pet_ownership(pet_id, current_user, db)
    vacc = Vaccination(**vacc_in.model_dump(), pet_id=pet_id)
    db.add(vacc)
    await db.flush()
    await db.refresh(vacc)
    return vacc


@router.delete(
    "/{pet_id}/medical/vaccinations/{vacc_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_vaccination(
    pet_id: int,
    vacc_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _check_pet_ownership(pet_id, current_user, db)
    result = await db.execute(
        select(Vaccination).where(Vaccination.id == vacc_id, Vaccination.pet_id == pet_id)
    )
    vacc = result.scalar_one_or_none()
    if not vacc:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vaccination not found.")
    await db.delete(vacc)


# ─── Dewormings ───────────────────────────────────────────────────────────────

@router.get("/{pet_id}/medical/dewormings", response_model=list[DewormingResponse])
async def list_dewormings(
    pet_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _check_pet_ownership(pet_id, current_user, db)
    result = await db.execute(
        select(Deworming).where(Deworming.pet_id == pet_id)
    )
    return result.scalars().all()


@router.post(
    "/{pet_id}/medical/dewormings",
    response_model=DewormingResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_deworming(
    pet_id: int,
    dew_in: DewormingCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _check_pet_ownership(pet_id, current_user, db)
    dew = Deworming(**dew_in.model_dump(), pet_id=pet_id)
    db.add(dew)
    await db.flush()
    await db.refresh(dew)
    return dew


@router.delete(
    "/{pet_id}/medical/dewormings/{dew_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_deworming(
    pet_id: int,
    dew_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _check_pet_ownership(pet_id, current_user, db)
    result = await db.execute(
        select(Deworming).where(Deworming.id == dew_id, Deworming.pet_id == pet_id)
    )
    dew = result.scalar_one_or_none()
    if not dew:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Deworming record not found.")
    await db.delete(dew)


# ─── Vet Visits ───────────────────────────────────────────────────────────────

@router.get("/{pet_id}/medical/vet-visits", response_model=list[VetVisitResponse])
async def list_vet_visits(
    pet_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _check_pet_ownership(pet_id, current_user, db)
    result = await db.execute(
        select(VetVisit).where(VetVisit.pet_id == pet_id)
    )
    return result.scalars().all()


@router.post(
    "/{pet_id}/medical/vet-visits",
    response_model=VetVisitResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_vet_visit(
    pet_id: int,
    visit_in: VetVisitCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _check_pet_ownership(pet_id, current_user, db)
    visit = VetVisit(**visit_in.model_dump(), pet_id=pet_id)
    db.add(visit)
    await db.flush()
    await db.refresh(visit)
    return visit


@router.get("/{pet_id}/medical/vet-visits/{visit_id}", response_model=VetVisitResponse)
async def get_vet_visit(
    pet_id: int,
    visit_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _check_pet_ownership(pet_id, current_user, db)
    result = await db.execute(
        select(VetVisit).where(VetVisit.id == visit_id, VetVisit.pet_id == pet_id)
    )
    visit = result.scalar_one_or_none()
    if not visit:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vet visit not found.")
    return visit


@router.put("/{pet_id}/medical/vet-visits/{visit_id}", response_model=VetVisitResponse)
async def update_vet_visit(
    pet_id: int,
    visit_id: int,
    visit_in: VetVisitUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _check_pet_ownership(pet_id, current_user, db)
    result = await db.execute(
        select(VetVisit).where(VetVisit.id == visit_id, VetVisit.pet_id == pet_id)
    )
    visit = result.scalar_one_or_none()
    if not visit:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vet visit not found.")
    for field, value in visit_in.model_dump(exclude_unset=True).items():
        setattr(visit, field, value)
    await db.flush()
    await db.refresh(visit)
    return visit


@router.delete(
    "/{pet_id}/medical/vet-visits/{visit_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
async def delete_vet_visit(
    pet_id: int,
    visit_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await _check_pet_ownership(pet_id, current_user, db)
    result = await db.execute(
        select(VetVisit).where(VetVisit.id == visit_id, VetVisit.pet_id == pet_id)
    )
    visit = result.scalar_one_or_none()
    if not visit:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Vet visit not found.")
    await db.delete(visit)
