# 南京依维柯车主俱乐部 (Nanjing Iveco Owners Club)

这是一个基于 React + Node.js + PostgreSQL 的全栈车主俱乐部官方网站原型。项目采用 Docker 容器化部署，集成了资讯发布、积分商城、车辆展示、经销商查询及车主服务等功能。

## 🌟 最新功能特性 (2025.11 更新)

### 1. 前台用户功能
*   **用户认证体系**: 完整的登录与注册流程，支持二次密码确认。
*   **积分商城**:
    *   登录用户可查看个人实时积分余额（数据库实时存取）。
    *   提供多样化的积分兑换商品（车模、户外用品、数码家电等）。
    *   未登录状态自动隐藏积分显示。
*   **车主专属服务**:
    *   `/services` 页面增加了权限控制，未登录用户显示权益引导，登录后展示车辆健康状态及行驶数据图表。
*   **活动专区**: 首页及导航栏展示最新车友会活动，支持状态显示（报名中/进行中/已结束）。
*   **视觉优化**: 全站图片已替换为高质量真实素材，提升视觉体验。

### 2. 后台管理系统
*   **全模块 CRUD**: 支持对新闻、轮播图、商品、经销商、活动进行增删改查。
*   **增强型车型管理**:
    *   支持编辑车辆基础信息（价格、图片）。
    *   新增详细参数配置：最大功率、峰值扭矩、座位数。
    *   支持多行文本方式快速编辑车辆配置列表 (Features)。
*   **活动管理**: 新增独立的活动发布模块，可设置时间、地点、状态及标签。
*   **输入提示**: 所有表单输入框均增加了详细的 Placeholder 提示，指导管理员填写。

## 🛠️ 技术栈

*   **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Recharts, Lucide Icons
*   **Backend**: Node.js, Express.js
*   **Database**: PostgreSQL 15
*   **Infrastructure**: Docker, Docker Compose, Nginx

## 🚀 快速开始 (部署指南)

本项目完全容器化，只需安装 Docker Desktop 即可一键运行。

### 1. 启动服务

在项目根目录下运行终端命令：

```bash
docker-compose up --build -d
```

该命令将自动构建前端和后端镜像，启动数据库，并初始化演示数据。

### 2. 访问应用

*   **前台首页**: [http://localhost](http://localhost)
*   **后台管理**: [http://localhost/#/admin/login](http://localhost/#/admin/login)

### 3. 重置数据

如果您修改了数据库配置 (`database/init.sql`) 或需要清空所有数据恢复初始状态（推荐在首次运行或遇到数据问题时执行）：

```bash
docker-compose down -v
docker-compose up --build -d
```

## 🔑 默认账号

### 管理员 (Admin)
*   **用户名**: `admin`
*   **密码**: `admin`
*   *权限*: 拥有后台所有模块的编辑权限。

### 演示用户 (User)
*   **用户名**: `user`
*   **密码**: `123456`
*   *初始积分*: 12,580
*   *权限*: 可登录前台，查看车主服务及积分。

## 📂 项目结构

```
.
├── backend/            # Node.js 后端 API 服务
├── components/         # React 公共组件 (Navbar, Footer等)
├── context/            # 全局状态管理 (User, Data)
├── database/           # 数据库初始化脚本 (init.sql)
├── pages/              # 前台及后台页面视图
│   ├── admin/          # 后台管理页面
│   └── ...             # 前台业务页面
├── docker-compose.yml  # 容器编排配置
├── Dockerfile          # 前端构建镜像配置
└── nginx.conf          # Nginx 反向代理配置
```

## 📝 注意事项

*   **图片资源**: 项目演示图片使用了 Unsplash 的源链接，需要保持网络畅通以加载图片。
*   **数据库持久化**: 默认配置下，Docker Volume 会持久化保存 PostgreSQL 的数据。若需彻底重置，请使用 `docker-compose down -v`。"# nanjing-iveco-owners-club" 
