from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


# ---------------------------------------------------------------------------
# Product schemas
# ---------------------------------------------------------------------------

class ProductCreate(BaseModel):
    name: str = Field(..., max_length=200)
    brand: str = Field(..., max_length=100)
    category: str = Field(..., pattern="^(cat_food|cat_treats)$")
    image_url: str | None = Field(None, max_length=500)
    description: str | None = Field(None, max_length=2000)
    weight_spec: str | None = Field(None, max_length=50)
    price_range: str | None = Field(None, max_length=50)

    # 成分分析
    ingredients_raw: str | None = Field(None, max_length=5000)
    protein_percent: float | None = None
    fat_percent: float | None = None
    fiber_percent: float | None = None
    moisture_percent: float | None = None
    ash_percent: float | None = None

    # 标签（逗号分隔字符串）
    function_tags: str | None = Field(None, max_length=500)
    ingredient_tags: str | None = Field(None, max_length=500)


class ProductUpdate(BaseModel):
    name: str | None = Field(None, max_length=200)
    brand: str | None = Field(None, max_length=100)
    category: str | None = Field(None, pattern="^(cat_food|cat_treats)$")
    image_url: str | None = Field(None, max_length=500)
    description: str | None = Field(None, max_length=2000)
    weight_spec: str | None = Field(None, max_length=50)
    price_range: str | None = Field(None, max_length=50)

    # 成分分析
    ingredients_raw: str | None = Field(None, max_length=5000)
    protein_percent: float | None = None
    fat_percent: float | None = None
    fiber_percent: float | None = None
    moisture_percent: float | None = None
    ash_percent: float | None = None

    # 标签
    function_tags: str | None = Field(None, max_length=500)
    ingredient_tags: str | None = Field(None, max_length=500)


class ProductResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    brand: str
    category: str
    image_url: str | None = None
    description: str | None = None
    weight_spec: str | None = None
    price_range: str | None = None

    # 成分分析
    ingredients_raw: str | None = None
    protein_percent: float | None = None
    fat_percent: float | None = None
    fiber_percent: float | None = None
    moisture_percent: float | None = None
    ash_percent: float | None = None

    # 标签（返回 list[str]）
    function_tags_list: list[str] = Field(default_factory=list)
    ingredient_tags_list: list[str] = Field(default_factory=list)

    avg_rating: float
    review_count: int
    created_at: datetime
    updated_at: datetime


class ProductListItem(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    brand: str
    category: str
    image_url: str | None = None
    avg_rating: float
    review_count: int
    function_tags_list: list[str] = Field(default_factory=list)
    ingredient_tags_list: list[str] = Field(default_factory=list)


# ---------------------------------------------------------------------------
# Review schemas
# ---------------------------------------------------------------------------

class ReviewCreate(BaseModel):
    rating: int = Field(..., ge=1, le=5)
    title: str | None = Field(None, max_length=200)
    content: str | None = Field(None, max_length=2000)


class ReviewUpdate(BaseModel):
    rating: int | None = Field(None, ge=1, le=5)
    title: str | None = Field(None, max_length=200)
    content: str | None = Field(None, max_length=2000)


class ReviewResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    product_id: int
    user_id: int
    rating: int
    title: str | None = None
    content: str | None = None
    user_email: str = ""
    created_at: datetime
    updated_at: datetime
