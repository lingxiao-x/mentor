            {
                id: 1612,
                title: 'Docker 入门',
                summary: 'Docker 从零基础到实战：镜像管理、容器操作、Dockerfile 编写、数据卷、网络、Docker Compose 编排。',
                content: `# Docker 入门完整教程

## 🎯 学习目标
- 理解 Docker 的核心概念：镜像、容器、仓库
- 掌握 Docker 基础命令：pull、run、ps、exec、build
- 学会编写 Dockerfile 构建自定义镜像
- 理解数据卷（Volume）和端口映射
- 掌握 Docker 网络配置
- 学会使用 Docker Compose 编排多服务
- 能够部署完整的容器化应用

## 📦 Docker 核心概念

### 什么是 Docker？
Docker 是一个开源的容器化平台，让开发者能够将应用及其依赖打包到可移植的容器中，然后在任何支持 Docker 的系统上运行。

### 核心概念
| 概念 | 说明 | 类比 |
|------|------|------|
| 镜像（Image） | 只读模板，包含创建容器的指令 | 类（Class） |
| 容器（Container） | 镜像的运行实例，可读写 | 对象（Object） |
| 仓库（Registry） | 存储和分发镜像的服务 | Docker Hub |
| Dockerfile | 构建镜像的脚本文件 | — |
| 数据卷（Volume） | 持久化存储 | — |
| 网络（Network） | 容器间通信 | — |

### Docker 架构
\`\`\`
┌──────────────┐     pull/push     ┌──────────────┐
│  Docker Hub   │ ◄──────────────► │  Registry    │
└──────────────┘                   └──────────────┘
        │                                  ▲
        │ pull                              │ push
        ▼                                  │
┌──────────────┐     build        ┌──────────────┐
│   镜像 Images  │ ◄────────────── │  Dockerfile  │
└──────────────┘                   └──────────────┘
        │ run
        ▼
┌──────────────┐
│  容器 Container │ ──► 停止/删除
└──────────────┘
\`\`\`

## 🔧 Docker 安装与配置

### Windows
\`\`\`
1. 访问 docker.com/products/docker-desktop 下载 Docker Desktop
2. 安装前确保已启用 WSL2
3. 安装时勾选 "Use WSL 2 instead of Hyper-V"
4. 安装完成后重启
5. 首次启动接受协议，完成初始化
\`\`\`

### macOS
\`\`\`bash
# 方式1: 官网下载
# docker.com/products/docker-desktop

# 方式2: Homebrew
brew install --cask docker

# 启动 Docker Desktop
open -a Docker
\`\`\`

### Linux (Ubuntu)
\`\`\`bash
# 官方安装方式
sudo apt-get update
sudo apt-get install -y ca-certificates curl gnupg

sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | \\
    sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

echo \\
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \\
  https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable" | \\
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
\`\`\`

### 配置权限（Linux）
\`\`\`bash
# 将当前用户加入 docker 组
sudo usermod -aG docker $USER

# 刷新组权限
newgrp docker

# 验证
docker run hello-world
\`\`\`

### 配置镜像加速器
\`\`\`bash
# Docker Desktop → Settings → Docker Engine
# 或编辑 /etc/docker/daemon.json

sudo mkdir -p /etc/docker
sudo tee /etc/docker/daemon.json << 'EOF'
{
    "registry-mirrors": [
        "https://docker.m.daocloud.io",
        "https://dockerproxy.com",
        "https://mirror.ccs.tencentyun.com",
        "https://registry.cn-hangzhou.aliyuncs.com"
    ],
    "log-driver": "json-file",
    "log-opts": {
        "max-size": "100m",
        "max-file": "3"
    },
    "storage-driver": "overlay2"
}
EOF

# 重启 Docker
sudo systemctl daemon-reload
sudo systemctl restart docker

# 验证
docker info | grep -A5 "Registry Mirrors"
\`\`\`

## 🏗️ 镜像管理

### 获取镜像
\`\`\`bash
# 从 Docker Hub 拉取
docker pull nginx
docker pull nginx:latest
docker pull nginx:1.25-alpine

# 从私有仓库拉取
docker pull registry.example.com/myapp:1.0.0

# 从 Dockerfile 构建
docker build -t myapp:1.0 .
docker build -t myapp:1.0 -f Dockerfile.prod .

# 多平台构建
docker buildx build --platform linux/amd64,linux/arm64 -t myapp:1.0 .
\`\`\`

### 查看镜像
\`\`\`bash
# 列出所有镜像
docker images
docker image ls

# 查看镜像详情
docker inspect nginx:latest

# 查看镜像层
docker history nginx:latest

# 搜索远程镜像
docker search nginx
\`\`\`

### 管理镜像
\`\`\`bash
# 标记镜像
docker tag nginx:latest my-nginx:latest

# 推送镜像到仓库
docker push my-nginx:latest
docker push registry.example.com/myapp:1.0.0

# 删除镜像
docker rmi myapp:1.0
docker image rm myapp:1.0

# 导出/导入镜像
docker save -o myapp.tar myapp:1.0
docker load -i myapp.tar

# 清理无用镜像
docker image prune                # 清理悬空镜像
docker image prune -a             # 清理所有未使用镜像
docker image prune -f             # 强制清理
\`\`\`

## 📦 容器操作

### 运行容器
\`\`\`bash
# 基础运行
docker run nginx
docker run -d nginx                    # 后台运行
docker run --name my-nginx nginx       # 指定名称

# 端口映射
docker run -p 8080:80 nginx            # 宿主机:容器
docker run -P nginx                    # 随机映射

# 环境变量
docker run -e NODE_ENV=production nginx
docker run --env-file .env nginx

# 数据卷
docker run -v /host/path:/container/path nginx
docker run -v mydata:/data nginx

# 网络
docker run --network my-network nginx

# 资源限制
docker run -m 512m --cpus=2 nginx

# 自动重启
docker run --restart always nginx
docker run --restart unless-stopped nginx
docker run --restart on-failure:3 nginx

# 高级选项
docker run -d \\
    --name my-app \\
    -p 8080:3000 \\
    -e NODE_ENV=production \\
    -v /data/app:/app/data \\
    --network app-network \\
    --memory=1g \\
    --cpus=2 \\
    --restart=unless-stopped \\
    nginx:alpine
\`\`\`

### 查看容器
\`\`\`bash
# 列出运行中的容器
docker ps
docker container ls

# 列出所有容器（含停止）
docker ps -a
docker ps -a --filter "name=myapp"
docker ps -a --filter "status=exited"

# 查看容器详情
docker inspect my-nginx

# 查看容器日志
docker logs my-nginx
docker logs -f my-nginx            # 实时跟踪
docker logs --tail 100 my-nginx   # 最后 100 行
docker logs --since 10m my-nginx  # 最近 10 分钟

# 查看容器资源使用
docker stats
docker stats my-nginx

# 查看容器进程
docker top my-nginx
\`\`\`

### 容器生命周期
\`\`\`bash
# 启动/停止/重启
docker start my-nginx
docker stop my-nginx
docker restart my-nginx

# 暂停/恢复
docker pause my-nginx
docker unpause my-nginx

# 进入容器
docker exec -it my-nginx bash
docker exec -it my-nginx sh
docker exec -it my-nginx mysql -u root -p

# 在容器内执行命令
docker exec my-nginx ls /
docker exec my-nginx cat /etc/nginx/nginx.conf

# 复制文件
docker cp ./local-file my-nginx:/container/path
docker cp my-nginx:/container/file ./local-path

# 删除容器
docker rm my-nginx                # 删除已停止的容器
docker rm -f my-nginx             # 强制删除运行中的容器
docker rm $(docker ps -aq)        # 删除所有容器
docker container prune            # 清理已停止的容器

# 导出容器为镜像
docker commit my-nginx my-nginx-custom:1.0
\`\`\`

## 💾 数据管理

### Docker Volume（推荐）
\`\`\`bash
# 创建数据卷
docker volume create mydata

# 列出数据卷
docker volume ls

# 查看数据卷详情
docker volume inspect mydata

# 使用数据卷
docker run -v mydata:/data nginx

# 挂载到专用路径
docker volume create --driver local \\
    --opt type=none \\
    --opt device=/mnt/ssd/data \\
    --opt o=bind \\
    mydata-ssd

# 删除数据卷
docker volume rm mydata
docker volume prune  # 清理未使用的数据卷
\`\`\`

### Bind Mount
\`\`\`bash
# 挂载主机目录
docker run -v /host/path:/container/path nginx

# 只读挂载
docker run -v /host/path:/container/path:ro nginx

# 使用绝对路径
docker run -v /home/user/data:/app/data nginx
\`\`\`

### 数据迁移
\`\`\`bash
# 备份数据卷
docker run --rm -v mydata:/data -v $(pwd):/backup alpine \\
    tar czf /backup/mydata-backup.tar.gz -C /data .

# 恢复数据卷
docker run --rm -v mydata:/data -v $(pwd):/backup alpine \\
    tar xzf /backup/mydata-backup.tar.gz -C /data
\`\`\`

## 🌐 网络配置

### Docker 网络模式
| 模式 | 说明 | 场景 |
|------|------|------|
| bridge | 默认模式，容器通过 veth pair 连接 | 单机通信 |
| host | 容器直接使用宿主机网络 | 性能敏感 |
| none | 无网络 | 安全隔离 |
| container: | 使用另一个容器的网络 | Sidecar 模式 |
| custom | 自定义网络 | 多容器编排 |

### 网络基本操作
\`\`\`bash
# 查看网络
docker network ls
docker network inspect bridge

# 创建自定义网络
docker network create my-network
docker network create --driver bridge --subnet 172.18.0.0/16 my-network

# 连接容器到网络
docker network connect my-network my-container

# 断开网络
docker network disconnect my-network my-container

# 使用网络
docker run --network my-network nginx

# 删除网络
docker network rm my-network
docker network prune
\`\`\`

### 端口映射
\`\`\`bash
# 基本映射
docker run -p 8080:80 nginx

# 多个端口
docker run -p 8080:80 -p 8443:443 nginx

# 指定协议
docker run -p 8080:80/tcp -p 53:53/udp nginx

# 范围映射
docker run -p 8080-8090:80-90 nginx

# 查看端口映射
docker port my-nginx
\`\`\`

## 📝 Dockerfile 编写

### Dockerfile 指令速查
| 指令 | 说明 | 示例 |
|------|------|------|
| FROM | 基础镜像 | FROM node:20-alpine |
| WORKDIR | 工作目录 | WORKDIR /app |
| COPY | 复制文件 | COPY package*.json ./ |
| ADD | 复制并解压 | ADD app.tar.gz /app |
| RUN | 构建时执行 | RUN npm install |
| CMD | 默认命令 | CMD ["node", "server.js"] |
| ENTRYPOINT | 入口点 | ENTRYPOINT ["node"] |
| ENV | 环境变量 | ENV NODE_ENV=production |
| EXPOSE | 暴露端口 | EXPOSE 3000 |
| VOLUME | 数据卷 | VOLUME ["/data"] |
| USER | 运行用户 | USER node |
| LABEL | 元数据 | LABEL maintainer="dev@example.com" |
| ARG | 构建参数 | ARG VERSION=1.0 |

### Node.js 应用 Dockerfile
\`\`\`dockerfile
# 多阶段构建
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# 运行阶段
FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/src ./src
COPY --from=builder /app/public ./public

EXPOSE 3000

USER node

CMD ["node", "dist/server.js"]
\`\`\`

### Python 应用 Dockerfile
\`\`\`dockerfile
FROM python:3.12-slim

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1 \\
    PIP_NO_CACHE_DIR=1

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
\`\`\`

### Java 应用 Dockerfile
\`\`\`dockerfile
# 构建阶段
FROM eclipse-temurin:17-jdk AS builder
WORKDIR /app
COPY . .
RUN ./mvnw clean package -DskipTests

# 运行阶段
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
\`\`\`

### .dockerignore 文件
\`\`\`dockerignore
node_modules
npm-debug.log
Dockerfile
.dockerignore
.git
.gitignore
.env
.env.local
dist
build
coverage
.vscode
.idea
*.log
README.md
\`\`\`

### 构建优化技巧
1. **多阶段构建** — 减小最终镜像体积
2. **合理排序 COPY** — 变化少的放前面，利用缓存
3. **使用 Alpine 基础镜像** — 减小体积
4. **合并 RUN 指令** — 减少层数
5. **清理缓存** — RUN 中清理 apt/lists、cache
6. **使用 .dockerignore** — 减少构建上下文
7. **利用构建缓存** — 依赖安装放前面

### 优化示例
\`\`\`dockerfile
# 不好：每个 RUN 一层
RUN apt update
RUN apt install -y curl
RUN apt install -y vim
RUN rm -rf /var/lib/apt/lists/*

# 好：合并为一层
RUN apt update && apt install -y \\
    curl \\
    vim \\
    && rm -rf /var/lib/apt/lists/*
\`\`\`

## 🎼 Docker Compose

### Docker Compose 基础
Docker Compose 是定义和运行多容器应用的工具，通过一个 YAML 文件配置。

### 安装 Docker Compose
\`\`\`bash
# Docker Desktop 已包含
# 独立安装
sudo curl -L "https://github.com/docker/compose/releases/download/v2.24.0/docker-compose-$(uname -s)-$(uname -m)" \\
    -o /usr/local/bin/docker-compose

sudo chmod +x /usr/local/bin/docker-compose

# 验证
docker compose version
\`\`\`

### docker-compose.yml 示例 - Web 应用
\`\`\`yaml
version: '3.8'

services:
  web:
    build: ./web
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgres://postgres:postgres@db:5432/myapp
    depends_on:
      - db
      - redis
    volumes:
      - web-data:/app/data
    networks:
      - app-network
    restart: unless-stopped

  api:
    build: ./api
    ports:
      - "8080:8080"
    environment:
      - SPRING_PROFILES_ACTIVE=prod
      - SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/myapp
      - REDIS_URL=redis://redis:6379
    depends_on:
      - db
      - redis
    networks:
      - app-network
    restart: unless-stopped

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: myapp
    ports:
      - "5432:5432"
    volumes:
      - postgres-data:/var/lib/postgresql/data
    networks:
      - app-network
    restart: unless-stopped
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    command: redis-server --requirepass redis123
    ports:
      - "6379:6379"
    volumes:
      - redis-data:/data
    networks:
      - app-network
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx/conf.d:/etc/nginx/conf.d
    depends_on:
      - web
      - api
    networks:
      - app-network
    restart: unless-stopped

volumes:
  postgres-data:
  redis-data:
  web-data:

networks:
  app-network:
    driver: bridge
\`\`\`

### Docker Compose 命令
\`\`\`bash
# 启动所有服务
docker compose up -d

# 启动指定服务
docker compose up -d web db

# 重新构建并启动
docker compose up -d --build

# 查看服务状态
docker compose ps

# 查看日志
docker compose logs
docker compose logs -f web
docker compose logs --tail=100 web

# 进入服务容器
docker compose exec web bash

# 运行一次性命令
docker compose run --rm web npm install

# 停止并删除
docker compose down

# 停止并删除（含数据卷）
docker compose down -v

# 重启服务
docker compose restart web

# 查看配置
docker compose config

# 拉取最新镜像
docker compose pull
\`\`\`

### 完整开发环境示例
\`\`\`yaml
# docker-compose.dev.yml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    container_name: dev-mysql
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: devdb
      MYSQL_USER: dev
      MYSQL_PASSWORD: dev123
    ports:
      - "3306:3306"
    volumes:
      - mysql-data:/var/lib/mysql
      - ./init-db:/docker-entrypoint-initdb.d
    command: --character-set-server=utf8mb4 --collation-server=utf8mb4_unicode_ci
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost"]
      interval: 5s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    container_name: dev-redis
    command: redis-server --appendonly yes --requirepass redis
    ports:
      - "6379:6379"
    volumes:
      - redis-data:/data

  mongodb:
    image: mongo:7
    container_name: dev-mongo
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: admin
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

  adminer:
    image: adminer:latest
    container_name: dev-adminer
    ports:
      - "8080:8080"
    environment:
      ADMINER_DEFAULT_SERVER: mysql

  redis-insight:
    image: redis/redisinsight:latest
    container_name: dev-ri
    ports:
      - "5540:5540"

volumes:
  mysql-data:
  redis-data:
  mongo-data:
\`\`\`

## 🔧 Docker 最佳实践

### 安全
1. 使用非 root 用户运行容器
2. 不要在镜像中存储密钥
3. 使用 --read-only 挂载根文件系统
4. 限制容器能力：--cap-drop ALL --cap-add NET_BIND_SERVICE
5. 使用 .dockerignore 排除敏感文件

### 性能
1. 使用 Alpine 或 slim 基础镜像
2. 合理使用多阶段构建
3. 利用构建缓存
4. 合理设置日志轮转
5. 使用 bind mount 替代 volume（IO 密集场景）

### 运维
1. 配置健康检查（HEALTHCHECK）
2. 设置重启策略
3. 日志持久化
4. 监控 docker stats
5. 定期 docker system prune

### 调试技巧
\`\`\`bash
# 交互式调试
docker run -it --rm --entrypoint sh nginx:alpine

# 查看容器内文件系统
docker export my-container | tar -tf -

# 对比容器和镜像差异
docker diff my-container

# 查看构建层
docker build -t test --progress=plain .
\`\`\`

## ⚠️ 常见问题排查

### 镜像相关
| 问题 | 解决方案 |
|------|----------|
| 镜像拉取慢 | 配置国内镜像加速器 |
| 镜像体积大 | 多阶段构建 + Alpine 基础镜像 |
| 镜像构建失败 | 查看构建日志，检查 Dockerfile |

### 容器相关
| 问题 | 解决方案 |
|------|----------|
| 容器无法启动 | 查看日志 docker logs |
| 端口冲突 | 换端口或停止占用进程 |
| 权限问题 | 检查文件权限，--user 指定用户 |
| 网络不通 | 检查网络配置和防火墙 |

### Docker Compose
| 问题 | 解决方案 |
|------|----------|
| 服务依赖顺序 | 使用 depends_on + healthcheck |
| 数据不持久 | 使用命名卷而非匿名卷 |
| 配置不生效 | docker compose down -v 重建 |

## ✅ 配置检查清单
- [ ] Docker 已安装并正常运行
- [ ] 镜像加速器已配置
- [ ] 学会 pull/run/stop/rm 基础命令
- [ ] 掌握 Dockerfile 编写
- [ ] 理解 Volume 和网络配置
- [ ] Docker Compose 已安装
- [ ] 能用 Compose 编排多服务
- [ ] 掌握多阶段构建优化
- [ ] 了解安全最佳实践

## 🎯 练习任务
1. 拉取 nginx 镜像，创建容器并配置端口映射
2. 编写 Node.js 应用的 Dockerfile，实现多阶段构建
3. 用 Docker Compose 搭建 Web + MySQL + Redis 三件套
4. 配置数据卷持久化 MySQL 数据
5. 创建自定义网络，让多个容器互相通信
6. 优化 Dockerfile，将镜像体积减小 50% 以上
7. 使用 docker compose 部署一个完整的博客系统（Ghost + MySQL）`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [182, 124, 165],
                createdAt: Date.now() - 15 * 86400000,
                updatedAt: Date.now() - 15 * 86400000
            },