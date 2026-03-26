from datetime import datetime, timezone, timedelta

from sqlalchemy import DateTime, Float, ForeignKey, Integer, String, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database import Base

# 北京时间 (UTC+8)
BEIJING_TZ = timezone(timedelta(hours=8))


class Product(Base):
    __tablename__ = "products"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(200), nullable=False)
    brand: Mapped[str] = mapped_column(String(100), nullable=False)
    category: Mapped[str] = mapped_column(String(20), nullable=False)  # 'cat_food' | 'cat_treats'
    image_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    description: Mapped[str | None] = mapped_column(String(2000), nullable=True)
    weight_spec: Mapped[str | None] = mapped_column(String(50), nullable=True)
    price_range: Mapped[str | None] = mapped_column(String(50), nullable=True)

    # 成分分析
    ingredients_raw: Mapped[str | None] = mapped_column(String(5000), nullable=True)
    protein_percent: Mapped[float | None] = mapped_column(Float, nullable=True)
    fat_percent: Mapped[float | None] = mapped_column(Float, nullable=True)
    fiber_percent: Mapped[float | None] = mapped_column(Float, nullable=True)
    moisture_percent: Mapped[float | None] = mapped_column(Float, nullable=True)
    ash_percent: Mapped[float | None] = mapped_column(Float, nullable=True)

    # 标签（逗号分隔存储）
    function_tags: Mapped[str | None] = mapped_column(String(500), nullable=True)
    ingredient_tags: Mapped[str | None] = mapped_column(String(500), nullable=True)

    # 统计（冗余字段，提升查询性能）
    avg_rating: Mapped[float] = mapped_column(Float, default=0.0, nullable=False)
    review_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(BEIJING_TZ), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=lambda: datetime.now(BEIJING_TZ),
        onupdate=lambda: datetime.now(BEIJING_TZ),
        nullable=False,
    )

    # Relationships
    reviews: Mapped[list["ProductReview"]] = relationship(
        "ProductReview", back_populates="product", cascade="all, delete-orphan"
    )

    @property
    def function_tags_list(self) -> list[str]:
        if not self.function_tags:
            return []
        return [t.strip() for t in self.function_tags.split(",") if t.strip()]

    @property
    def ingredient_tags_list(self) -> list[str]:
        if not self.ingredient_tags:
            return []
        return [t.strip() for t in self.ingredient_tags.split(",") if t.strip()]


class ProductReview(Base):
    __tablename__ = "product_reviews"

    __table_args__ = (
        UniqueConstraint("product_id", "user_id", name="uq_product_user_review"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    product_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("products.id", ondelete="CASCADE"), nullable=False, index=True
    )
    user_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    rating: Mapped[int] = mapped_column(Integer, nullable=False)  # 1-5
    title: Mapped[str | None] = mapped_column(String(200), nullable=True)
    content: Mapped[str | None] = mapped_column(String(2000), nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime, default=lambda: datetime.now(BEIJING_TZ), nullable=False
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=lambda: datetime.now(BEIJING_TZ),
        onupdate=lambda: datetime.now(BEIJING_TZ),
        nullable=False,
    )

    # Relationships
    product: Mapped["Product"] = relationship("Product", back_populates="reviews")
    user: Mapped["User"] = relationship("User")
