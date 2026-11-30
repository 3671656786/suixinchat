# 💬 随心聊 SuixinChat v5.0.0

基于 **Node.js** 的实时聊天与讨论社区：聊天室、论坛、圈子/群组、家园、排行榜、文档文库、交友系统、管理后台。响应式设计，手机与电脑自适应。

> **当前版本：v5.0.0** ｜ 许可证：**MIT** ｜ Node.js ≥ 18
>
> **v4.0（PHP 版）已停更**。v5 回到 Node.js 路线，以 v3.0.0 的 100+ 项修复为基础，并补上中文文件名上传修复。v4 代码完整保留在 git 历史与 `v4.0.0` 标签中，可随时回退。

---

## ✨ 核心功能

### 👤 用户系统
- 邮箱验证码注册/登录（用户名或邮箱），忘记密码重置
- 个人资料、头像上传/预设/URL、密码修改
- 用户协议版本管理与强制确认
- 邮件公告接收偏好（自主开启/关闭）

### 💬 聊天室与讨论
- 实时群聊（Emoji 快捷替换 `:smile:` → 😊）
- 私聊、群聊（创建/加入/管理/转让群主）、已读回执
- 文件上传（图片/视频/文档），引用回复、2 分钟内撤回、管理员任意撤回
- 历史消息无限滚动、消息搜索（关键词/用户名/日期）

### 🔗 社区模块
- **圈子/群组**：按兴趣聚合，创建、加入、圈内话题
- **家园**：个人空间、动态、访客、签名
- **排行榜**：积分、活跃、文档等多维度贡献榜
- **文档文库**：分类、投稿、在线阅读与下载
- **交友系统**：关注、好友、私信

### 📁 网盘与笔记
- 个人网盘（普通用户 100MB，管理员不限），全局容量 10GB 可配
- 文件夹/文件管理、批量操作、星标、视频专属播放器
- 云笔记：管理员增删改查、多附件、多级文件夹、Markdown 增强

### ⚙️ 管理后台
- 用户管理（踢出/封禁）、消息与公告管理、邮件公告群发
- 封禁管理（登录/聊天/上传/下载/笔记/全部，支持到期）
- 日志查看、在线时长与流量统计、容量管理、数据报表
- 用户协议管理、文件清理工具、数据库只读查询

### 📊 运营数据
- 独立页面 `/operations`，统计用户/消息/文件/在线时长/流量/容量/封禁

---

## 🛠️ 技术栈

| 类别 | 技术 |
|------|------|
| 后端 | Node.js ≥ 18 + Express 5 |
| 实时 | Socket.IO |
| 数据库 | SQLite（sql.js），按模块分文件：`chat.db` / `notes.db` / `updates.db` |
| 认证 | express-session + bcrypt |
| 上传 | multer（含中文/非 ASCII 文件名修复） |
| 邮件 | nodemailer（QQ 邮箱 SMTP） |
| 日志 | winston + DailyRotateFile |
| 定时任务 | node-schedule |
| 前端 | 原生 HTML/CSS/JS（`public/`） |
| 部署 | PM2 |

---

## 🗂️ 项目结构

```
server.js                 # 主入口
config/                   # 全局配置、multer 上传配置
db/                       # 三个 SQLite 连接与初始化
middleware/               # 管理员/登录/封禁/文件权限
routes/                   # API 路由（12 个模块）
socket/                   # Socket.IO 事件处理（5 个模块）
utils/                    # 邮件/校验/日志/安全路径等工具
public/                   # 前端页面与静态资源
migrate.js                # 数据库迁移脚本
ecosystem.config.js       # PM2 配置
```

---

## 🚀 快速开始

前置：Node.js ≥ 18，npm。

```bash
npm ci                    # 安装依赖
cp .env.example .env      # 配置环境变量（见下）
npm run dev               # 开发模式（nodemon）
# 或
npm start                 # 生产启动
```

访问 `http://localhost:3000`。默认管理员：`admin / admin123`（**部署前请修改**）。

`.env` 关键项：

```env
PORT=3000
SESSION_SECRET=your_random_secret
NODE_ENV=production
USE_SQLITE_SESSION=true
EMAIL_HOST=smtp.qq.com
EMAIL_PORT=465
EMAIL_SECURE=true
EMAIL_USER=your_email@qq.com
EMAIL_PASS=your_smtp_auth_code
```

> 邮件服务未配置时程序仍可启动，但注册验证码、公告、报表邮件不可用（日志会给出警告）。

数据库首次启动自动创建，无需手动初始化；旧版本升级请先运行 `node migrate.js`。

PM2 部署：
```bash
pm2 start ecosystem.config.js --env production
pm2 save
```

---

## 📄 版本与维护状态

| 版本 | 技术 | 状态 |
|------|------|------|
| **v5.0.0** | Node.js + Express 5 | ✅ 当前版本，基于 v3 修复线，MIT |
| v4.0.0 | PHP 8 + MariaDB 九库 | ⛔ **已停更**，代码保留在 `v4.0.0` 标签 |
| v3.0.0 | Node.js + Express 5 | ✅ 稳定基线，100+ 项修复 |
| v2.x | Node.js | 历史版本 |

回退：`git checkout v3.0.0` 或 `git checkout v4.0.0`。

**许可证：MIT License**（见 `LICENSE.md`）。

---

## ✅ 本版修复与变更

- 回到 Node.js 路线，v4 PHP 版停更
- 从 v3.0.0 恢复全部代码，并补上 `be3e191` 中文/非 ASCII 文件名上传乱码修复
- 版本号升级至 5.0.0，许可证恢复 MIT
- 依赖锁定文件 `package-lock.json` 保留，确保可复现安装

**该网站仅在 Windows 11 23H2 上测试过，其他系统不保证可用。默认基于 QQ 邮箱服务，其他邮箱请自行修改配置。**
