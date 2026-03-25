import io
import uuid
from pathlib import Path

from PIL import Image

from app.config import settings

ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/png", "image/webp"}
MAX_WIDTH = 1200
JPEG_QUALITY = 85


def _ensure_upload_dir() -> Path:
    upload_dir = Path(settings.UPLOAD_DIR)
    upload_dir.mkdir(parents=True, exist_ok=True)
    return upload_dir


def save_image(file_bytes: bytes, content_type: str) -> str:
    """
    Save an uploaded image, compressing it to max 1200px wide at 85% quality.
    Returns the relative URL path (e.g. "/uploads/uuid.jpg").
    """
    upload_dir = _ensure_upload_dir()

    # Determine output extension
    ext_map = {
        "image/jpeg": ".jpg",
        "image/png": ".jpg",   # Convert PNG to JPEG for uniform storage
        "image/webp": ".jpg",
    }
    ext = ext_map.get(content_type, ".jpg")

    # Open with Pillow
    img = Image.open(io.BytesIO(file_bytes))

    # Convert to RGB (handles RGBA PNG, palette images, etc.)
    if img.mode not in ("RGB", "L"):
        img = img.convert("RGB")

    # Resize if wider than MAX_WIDTH
    if img.width > MAX_WIDTH:
        ratio = MAX_WIDTH / img.width
        new_height = int(img.height * ratio)
        img = img.resize((MAX_WIDTH, new_height), Image.LANCZOS)

    # Save to disk
    filename = f"{uuid.uuid4().hex}{ext}"
    file_path = upload_dir / filename
    img.save(str(file_path), format="JPEG", quality=JPEG_QUALITY, optimize=True)

    return f"/uploads/{filename}"


def validate_image(file_bytes: bytes, content_type: str) -> None:
    """
    Validate image size and content type.
    Raises ValueError on failure.
    """
    if content_type not in ALLOWED_CONTENT_TYPES:
        raise ValueError(
            f"Unsupported image type '{content_type}'. "
            f"Allowed: {', '.join(ALLOWED_CONTENT_TYPES)}"
        )
    if len(file_bytes) > settings.MAX_IMAGE_SIZE:
        max_mb = settings.MAX_IMAGE_SIZE / (1024 * 1024)
        raise ValueError(f"File size exceeds the maximum allowed size of {max_mb:.0f} MB.")
