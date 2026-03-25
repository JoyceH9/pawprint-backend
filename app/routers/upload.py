from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from pydantic import BaseModel

from app.dependencies import get_current_user
from app.models.user import User
from app.services.image import save_image, validate_image

router = APIRouter()


class ImageUploadResponse(BaseModel):
    url: str


@router.post("/image", response_model=ImageUploadResponse, status_code=status.HTTP_201_CREATED)
async def upload_image(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
):
    """
    Upload an image file (JPEG / PNG / WebP).
    - Max size: 10 MB
    - Auto-resized to max 1200px wide at 85% JPEG quality.
    Returns the URL path to access the stored image.
    """
    file_bytes = await file.read()
    content_type = file.content_type or ""

    try:
        validate_image(file_bytes, content_type)
    except ValueError as e:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail=str(e))

    try:
        url = save_image(file_bytes, content_type)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to process image: {str(e)}",
        )

    return ImageUploadResponse(url=url)
