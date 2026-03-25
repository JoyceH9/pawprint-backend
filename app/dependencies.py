import logging

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.user import User
from app.services.auth import decode_access_token

logger = logging.getLogger(__name__)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


async def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: AsyncSession = Depends(get_db),
) -> User:
    """Decode JWT and return the corresponding User, or raise 401."""
    logger.info(f"=== 认证调试开始 ===")
    logger.info(f"接收到的 token: {token[:50]}..." if token else "token 为空")
    
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    payload = decode_access_token(token)
    logger.info(f"解码后的 payload: {payload}")
    
    if payload is None:
        logger.warning("payload 为 None，token 可能无效或过期")
        raise credentials_exception

    user_id: int | None = payload.get("sub")
    logger.info(f"从 payload 中获取的 user_id: {user_id}")
    
    if user_id is None:
        logger.warning("user_id 为 None")
        raise credentials_exception

    result = await db.execute(select(User).where(User.id == int(user_id)))
    user = result.scalar_one_or_none()
    logger.info(f"数据库查询到的用户: {user}")
    
    if user is None:
        logger.warning(f"未找到 user_id={user_id} 对应的用户")
        raise credentials_exception

    logger.info(f"认证成功，用户: {user.username}")
    return user
