## 一、项目简介

这是一个基于 Node.js + Express 的后台管理系统后端（轻量级），实现了用户认证、文件上传、日志记录、部门消息、产品管理、配置设置等典型管理平台功能。项目结构清晰，路由与处理器分离，使用 JWT 做认证，使用 MySQL 作为数据存储。

前端代码：https://github.com/Homfay-0903/manager_frontend

## 二、关键文件与目录

- `app.js` - 应用入口
- `package.json` - 依赖声明
- `db/` - 数据库连接（例如 `db/index.js`）
- `jwt_config/` - JWT 配置与秘钥（例如 `jwt_config/index.js`）
- `router/` - 路由注册文件（`login.js`, `product.js`, `overview.js` 等）
- `router-handle/` - 路由对应的处理逻辑（业务实现）
- `limit/` - 权限或限制中间件（如 `login.js`, `user.js`）
- `public/upload/` - 文件上传保存目录

## 三、技术栈

- Node.js (Express 5)
- MySQL（`mysql` 模块）
- JWT 认证（`jsonwebtoken`, `express-jwt`）
- 数据校验（`joi`, `@escook/express-joi`）
- 文件上传（`multer`）
- 密码哈希（`bcrypt` / `bcryptjs`）
- 日志/时间处理（`moment`）
- 开发工具：`nodemon`

（依赖来自 `package.json`）

## 四、安装与运行

在 Windows PowerShell 下：

```powershell
# 安装依赖
npm install

# 启动（生产）
node app.js

# 开发（自动重启）
npm i -g nodemon; nodemon app.js
```

注意：项目可能通过 `db/index.js` 和 `jwt_config/index.js` 从环境变量或本地配置文件读取 DB/SECRET 配置。运行前请确认数据库连接配置和 JWT 秘钥已正确设置。

示例常见环境变量（根据项目实际实现调整）：

- DB_HOST, DB_USER, DB_PASSWORD, DB_DATABASE
- JWT_SECRET, JWT_EXPIRES_IN

## 五、主要路由与接口

- /login
  - POST /login - 用户登录（返回 JWT）
  - POST /logout - 注销
- /userinfo
  - GET /userinfo - 获取当前用户信息
  - PUT /userinfo - 更新用户信息
- /product
  - GET /product/list - 产品列表
  - POST /product - 新增产品
  - PUT /product/:id - 更新产品
  - DELETE /product/:id - 删除产品
- /file
  - POST /file/upload - 文件上传（使用 multer，保存到 `public/upload/`）
  - GET /file/:name - 下载或访问文件
- /overview
  - GET /overview - 仪表盘/汇总信息
- /message
  - CRUD 接口管理站内消息或部门消息
- /login_log, /operation_log
  - 日志记录与查询接口（登录日志、操作日志）

实际接口及参数请参见 `router/` 与 `router-handle/` 对应实现文件。
