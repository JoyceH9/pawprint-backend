import logging

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.user import User
from app.schemas.user import RegisterResponse, Token, UserCreate, UserResponse
from app.services.auth import create_access_token, hash_password, verify_password

logger = logging.getLogger(__name__)
router = APIRouter()


@router.post("/register", response_model=RegisterResponse, status_code=status.HTTP_201_CREATED)
async def register(user_in: UserCreate, db: AsyncSession = Depends(get_db)):
    """Register a new user. Returns user info and access token."""
    # Check username uniqueness
    result = await db.execute(select(User).where(User.username == user_in.username))
    if result.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Username already taken.",
        )

    # Check email uniqueness
    result = await db.execute(select(User).where(User.email == user_in.email))
    if result.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered.",
        )

    user = User(
        username=user_in.username,
        email=user_in.email,
        hashed_password=hash_password(user_in.password),
    )
    db.add(user)
    await db.flush()
    await db.refresh(user)

    token = create_access_token({"sub": str(user.id)})
    return RegisterResponse(
        user=UserResponse.model_validate(user),
        access_token=token,
    )


@router.post("/login", response_model=Token)
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: AsyncSession = Depends(get_db),
):
    """Login with email (username field) and password. Returns JWT token."""
    # 调试日志：打印接收到的表单数据
    logger.info(f"=== 登录调试开始 ===")
    logger.info(f"接收到的 username (实际是email): '{form_data.username}'")
    logger.info(f"接收到的 password 长度: {len(form_data.password)}")
    logger.info(f"接收到的 password 内容: '{form_data.password}'")
    
    # OAuth2PasswordRequestForm uses "username" field — we treat it as email
    email = form_data.username.strip().lower()
    result = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()
    
    # 调试日志：打印查询结果
    logger.info(f"数据库查询到的用户: {user}")
    if user:
        logger.info(f"用户ID: {user.id}, 用户名: {user.username}, 邮箱: {user.email}")
        logger.info(f"数据库中的哈希密码: {user.hashed_password}")
    
    # 调试：单独验证密码
    if user:
        verify_result = verify_password(form_data.password, user.hashed_password)
        logger.info(f"密码验证结果: {verify_result}")

    if not user or not verify_password(form_data.password, user.hashed_password):
        logger.warning(f"登录失败: 用户不存在或密码错误")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    logger.info(f"登录成功，生成 token")

    token = create_access_token({"sub": str(user.id)})
    return Token(access_token=token)
