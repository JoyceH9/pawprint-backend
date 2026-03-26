from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.dependencies import get_current_user
from app.models.product import Product, ProductReview
from app.models.user import User
from app.schemas.product import (
    ProductCreate,
    ProductListItem,
    ProductResponse,
    ProductUpdate,
    ReviewCreate,
    ReviewResponse,
    ReviewUpdate,
)

router = APIRouter()


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _mask_email(email: str) -> str:
    """Return first few chars of email with *** suffix, e.g. 'abc***'."""
    at_idx = email.find("@")
    if at_idx == -1:
        return email[:3] + "***"
    local = email[:at_idx]
    domain = email[at_idx:]
    visible = local[:3] if len(local) >= 3 else local
    return visible + "***" + domain


def _to_product_response(product: Product) -> ProductResponse:
    data = ProductResponse.model_validate(product)
    return data


def _to_review_response(review: ProductReview, user_email: str) -> ReviewResponse:
    data = ReviewResponse.model_validate(review)
    data.user_email = _mask_email(user_email)
    return data


async def _get_product_or_404(product_id: int, db: AsyncSession) -> Product:
    result = await db.execute(select(Product).where(Product.id == product_id))
    product = result.scalar_one_or_none()
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found.")
    return product


async def _recalc_product_stats(product_id: int, db: AsyncSession) -> None:
    """Recalculate avg_rating and review_count for a product."""
    agg_result = await db.execute(
        select(func.avg(ProductReview.rating), func.count(ProductReview.id)).where(
            ProductReview.product_id == product_id
        )
    )
    avg_val, count_val = agg_result.one()
    product_result = await db.execute(select(Product).where(Product.id == product_id))
    product = product_result.scalar_one_or_none()
    if product:
        product.avg_rating = round(float(avg_val), 2) if avg_val is not None else 0.0
        product.review_count = count_val or 0


# ---------------------------------------------------------------------------
# Meta endpoints (must come BEFORE /{product_id} to avoid route conflicts)
# ---------------------------------------------------------------------------

@router.get("/meta/brands", response_model=list[str])
async def get_brands(
    category: str | None = Query(None),
    db: AsyncSession = Depends(get_db),
):
    """Return all distinct brand names, optionally filtered by category."""
    stmt = select(Product.brand).distinct().order_by(Product.brand)
    if category:
        stmt = stmt.where(Product.category == category)
    result = await db.execute(stmt)
    return [row[0] for row in result.all()]


@router.get("/meta/tags", response_model=list[str])
async def get_tags(
    category: str | None = Query(None),
    tag_type: str = Query(..., pattern="^(function|ingredient)$"),
    db: AsyncSession = Depends(get_db),
):
    """Return all distinct tags of the requested type."""
    if tag_type == "function":
        col = Product.function_tags
    else:
        col = Product.ingredient_tags

    stmt = select(col).where(col.isnot(None))
    if category:
        stmt = stmt.where(Product.category == category)
    result = await db.execute(stmt)

    tag_set: set[str] = set()
    for (tags_str,) in result.all():
        if tags_str:
            for tag in tags_str.split(","):
                tag = tag.strip()
                if tag:
                    tag_set.add(tag)
    return sorted(tag_set)


# ---------------------------------------------------------------------------
# Product CRUD
# ---------------------------------------------------------------------------

@router.get("", response_model=list[ProductListItem])
async def list_products(
    category: str | None = Query(None),
    brand: str | None = Query(None),
    function_tag: str | None = Query(None),
    ingredient_tag: str | None = Query(None),
    q: str | None = Query(None),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
):
    """List products with optional filters and pagination."""
    stmt = select(Product)
    if category:
        stmt = stmt.where(Product.category == category)
    if brand:
        stmt = stmt.where(Product.brand == brand)
    if function_tag:
        stmt = stmt.where(Product.function_tags.like(f"%{function_tag}%"))
    if ingredient_tag:
        stmt = stmt.where(Product.ingredient_tags.like(f"%{ingredient_tag}%"))
    if q:
        pattern = f"%{q}%"
        stmt = stmt.where(
            Product.name.ilike(pattern)
            | Product.brand.ilike(pattern)
            | Product.description.ilike(pattern)
        )
    stmt = stmt.offset((page - 1) * page_size).limit(page_size)
    result = await db.execute(stmt)
    products = result.scalars().all()
    return [ProductListItem.model_validate(p) for p in products]


@router.post("", response_model=ProductResponse, status_code=status.HTTP_201_CREATED)
async def create_product(
    product_in: ProductCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Create a new product (requires authentication)."""
    product = Product(**product_in.model_dump())
    db.add(product)
    await db.flush()
    await db.refresh(product)
    return _to_product_response(product)


@router.get("/{product_id}", response_model=ProductResponse)
async def get_product(
    product_id: int,
    db: AsyncSession = Depends(get_db),
):
    """Get a single product with full nutritional details."""
    product = await _get_product_or_404(product_id, db)
    return _to_product_response(product)


@router.put("/{product_id}", response_model=ProductResponse)
async def update_product(
    product_id: int,
    product_in: ProductUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Update a product (requires authentication)."""
    product = await _get_product_or_404(product_id, db)
    update_data = product_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(product, field, value)
    await db.flush()
    await db.refresh(product)
    return _to_product_response(product)


@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_product(
    product_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete a product (requires authentication)."""
    product = await _get_product_or_404(product_id, db)
    await db.delete(product)


# ---------------------------------------------------------------------------
# Review CRUD
# ---------------------------------------------------------------------------

@router.get("/{product_id}/reviews", response_model=list[ReviewResponse])
async def list_reviews(
    product_id: int,
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
):
    """List reviews for a product."""
    await _get_product_or_404(product_id, db)
    stmt = (
        select(ProductReview, User.email)
        .join(User, User.id == ProductReview.user_id)
        .where(ProductReview.product_id == product_id)
        .offset((page - 1) * page_size)
        .limit(page_size)
    )
    result = await db.execute(stmt)
    rows = result.all()
    return [_to_review_response(review, email) for review, email in rows]


@router.post(
    "/{product_id}/reviews",
    response_model=ReviewResponse,
    status_code=status.HTTP_201_CREATED,
)
async def create_review(
    product_id: int,
    review_in: ReviewCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Create a review for a product. Each user can only review a product once."""
    await _get_product_or_404(product_id, db)

    # Check for existing review
    existing = await db.execute(
        select(ProductReview).where(
            ProductReview.product_id == product_id,
            ProductReview.user_id == current_user.id,
        )
    )
    if existing.scalar_one_or_none() is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You have already reviewed this product.",
        )

    review = ProductReview(
        product_id=product_id,
        user_id=current_user.id,
        **review_in.model_dump(),
    )
    db.add(review)
    await db.flush()

    # Update product stats
    await _recalc_product_stats(product_id, db)
    await db.flush()
    await db.refresh(review)
    return _to_review_response(review, current_user.email)


@router.put("/{product_id}/reviews/{review_id}", response_model=ReviewResponse)
async def update_review(
    product_id: int,
    review_id: int,
    review_in: ReviewUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Update a review (only the author can edit)."""
    await _get_product_or_404(product_id, db)

    result = await db.execute(
        select(ProductReview).where(
            ProductReview.id == review_id,
            ProductReview.product_id == product_id,
        )
    )
    review = result.scalar_one_or_none()
    if review is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Review not found.")
    if review.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only edit your own reviews.",
        )

    update_data = review_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(review, field, value)
    await db.flush()

    # Recalculate avg_rating
    await _recalc_product_stats(product_id, db)
    await db.flush()
    await db.refresh(review)
    return _to_review_response(review, current_user.email)


@router.delete("/{product_id}/reviews/{review_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_review(
    product_id: int,
    review_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    """Delete a review (only the author can delete)."""
    await _get_product_or_404(product_id, db)

    result = await db.execute(
        select(ProductReview).where(
            ProductReview.id == review_id,
            ProductReview.product_id == product_id,
        )
    )
    review = result.scalar_one_or_none()
    if review is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Review not found.")
    if review.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You can only delete your own reviews.",
        )

    await db.delete(review)
    await db.flush()

    # Recalculate stats after deletion
    await _recalc_product_stats(product_id, db)
