# PawPrint 后端

**PawPrint** 宠物管理应用的生产级 REST API，基于 FastAPI 和 SQLAlchemy 2.0 (async) 构建。

---

## 技术栈

| 层级 | 技术 |
|-------|-----------|
| 框架 | FastAPI 0.111 |
| ORM | SQLAlchemy 2.0 (async) |
| 数据库 | MySQL via aiomysql |
| 认证 | JWT (python-jose) + bcrypt (passlib) |
| 数据迁移 | Alembic |
| 图片处理 | Pillow |
| 文件上传 | python-multipart |

---

## 项目结构

```
pawprint_backend/
├── app/
│   ├── main.py          # FastAPI 入口
│   ├── config.py        # 配置（环境变量驱动）
│   ├── database.py      # 异步引擎 + 会话
│   ├── dependencies.py  # get_current_user
│   ├── models/          # SQLAlchemy 模型
│   ├── schemas/         # Pydantic v2 schemas
│   ├── routers/         # API 路由处理器
│   └── services/        # 业务逻辑（认证、图片）
├── uploads/             # 存储的图片
├── alembic/             # 数据库迁移
├── requirements.txt
├── .env.example
└── alembic.ini
```

---

## 快速开始

### 1. 克隆并安装

```bash
cd pawprint_backend
python -m venv venv
source venv/bin/activate   # Windows: venv\\Scripts\\activate
pip install -r requirements.txt
```

### 2. 配置环境

```bash
cp .env.example .env
# 编辑 .env 文件，填入你的数据库凭据和一个强密码 SECRET_KEY
```

### 3. 创建数据库

```sql
CREATE DATABASE pawprint CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 4. 运行迁移

```bash
alembic revision --autogenerate -m "initial schema"
alembic upgrade head
```

### 5. 启动服务器

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

访问 **http://localhost:8000/docs** 查看交互式 Swagger UI。

---

## API 概览

### 认证
| 方法 | 端点 | 描述 |
|--------|----------|-------------|
| POST | `/auth/register` | 注册新用户 |
| POST | `/auth/login` | 登录（返回 JWT） |

### 宠物
| 方法 | 端点 | 描述 |
|--------|----------|-------------|
| GET | `/pets` | 获取用户的宠物列表 |
| POST | `/pets` | 创建宠物 |
| GET | `/pets/{id}` | 获取宠物详情 |
| PUT | `/pets/{id}` | 更新宠物 |
| DELETE | `/pets/{id}` | 删除宠物 |

### 医疗记录
| 方法 | 端点 | 描述 |
|--------|----------|-------------|
| GET/POST | `/pets/{id}/medical/vaccinations` | 疫苗记录 |
| DELETE | `/pets/{id}/medical/vaccinations/{id}` | 删除疫苗记录 |
| GET/POST | `/pets/{id}/medical/dewormings` | 驱虫记录 |
| DELETE | `/pets/{id}/medical/dewormings/{id}` | 删除驱虫记录 |
| GET/POST | `/pets/{id}/medical/vet-visits` | 就诊记录 |
| GET/PUT/DELETE | `/pets/{id}/medical/vet-visits/{id}` | 单条就诊记录 |

### 日常日志
| 方法 | 端点 | 描述 |
|--------|----------|-------------|
| GET | `/pets/{id}/logs?date=YYYY-MM-DD` | 获取日志列表（可按日期筛选） |
| POST | `/pets/{id}/logs` | 创建日志 |
| POST | `/pets/{id}/logs/{log_id}/activities` | 添加活动 |
| DELETE | `/pets/{id}/logs/{log_id}/activities/{act_id}` | 删除活动 |

### 提醒
| 方法 | 端点 | 描述 |
|--------|----------|-------------|
| GET/POST | `/pets/{id}/reminders` | 列表/创建 |
| PUT/DELETE | `/pets/{id}/reminders/{id}` | 更新/删除 |
| PATCH | `/pets/{id}/reminders/{id}/toggle` | 切换启用状态 |

### 上传
| 方法 | 端点 | 描述 |
|--------|----------|-------------|
| POST | `/upload/image` | 上传图片（JPEG/PNG/WebP，≤10MB） |

---

## 认证

所有端点（除 `/auth/*` 外）都需要在 `Authorization` 请求头中携带 **Bearer token**：

```
Authorization: Bearer <your_jwt_token>
```

---

## 图片上传

- **支持的格式：** JPEG、PNG、WebP
- **最大大小：** 10 MB
- **自动处理：** 调整宽度至 ≤1200px，以 JPEG 格式保存，质量 85%
- **访问方式：** 上传的文件通过 `/uploads/<filename>` 访问

---

## 环境变量

| 变量 | 默认值 | 描述 |
|----------|---------|-------------|
| `DATABASE_URL` | `mysql+aiomysql://root:password@localhost:3306/pawprint` | MySQL 连接 URL |
| `SECRET_KEY` | `your-secret-key-change-in-production` | JWT 签名密钥 |
| `ALGORITHM` | `HS256` | JWT 算法 |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `10080`（7天） | Token 有效期 |
| `UPLOAD_DIR` | `uploads` | 上传图片的存储目录 |
| `MAX_IMAGE_SIZE` | `10485760`（10 MB） | 最大上传大小（字节） |
