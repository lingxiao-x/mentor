            {
                id: 1603,
                title: 'Linux 开发环境配置',
                summary: '在 Linux（Ubuntu/CentOS）上搭建完整开发环境，涵盖系统配置、软件源、开发工具链、服务管理等核心内容。',
                content: `# Linux 开发环境配置完整指南

## 🎯 学习目标
- 掌握 Linux（Ubuntu/CentOS）开发环境的核心组件安装与配置
- 理解 Linux 文件系统结构与权限管理
- 学会配置软件源、安装开发工具链
- 掌握 systemd 服务管理与 shell 脚本编写
- 理解 Docker、Nginx、MySQL 等服务的部署与配置
- 能够独立搭建完整的 Linux 开发服务器

## 📋 环境总览

### Linux 发行版选择

| 发行版 | 适用场景 | 包管理器 | 推荐指数 |
|--------|----------|----------|----------|
| Ubuntu 22.04/24.04 | 桌面/服务器通用 | apt | ⭐⭐⭐⭐⭐ |
| CentOS Stream 9 | 企业级服务器 | dnf | ⭐⭐⭐⭐ |
| Debian 12 | 稳定服务器 | apt | ⭐⭐⭐⭐ |
| Arch Linux | 滚动发布/桌面 | pacman | ⭐⭐⭐ |
| openSUSE Leap | 企业级 | zypper | ⭐⭐⭐ |

### 开发环境组件清单

| 类别 | 工具 | 用途 | 优先级 |
|------|------|------|--------|
| 系统 | build-essential | 编译工具链 | ⭐⭐⭐ |
| 系统 | curl/wget/htop | 系统工具 | ⭐⭐⭐ |
| 版本控制 | Git | 版本管理 | ⭐⭐⭐ |
| 语言 | Python 3.12 | Python 开发 | ⭐⭐⭐ |
| 语言 | Node.js 20 LTS | Web 开发 | ⭐⭐⭐ |
| 语言 | OpenJDK 17 | Java 开发 | ⭐⭐ |
| 语言 | Go 1.22 | Go 开发 | ⭐⭐ |
| 数据库 | MySQL 8.0 | 关系数据库 | ⭐⭐ |
| 数据库 | Redis 7 | 缓存数据库 | ⭐⭐ |
| 容器 | Docker + Docker Compose | 容器化 | ⭐⭐ |
| Web 服务器 | Nginx | 反向代理 | ⭐⭐ |

## 💿 系统初始化配置

### Ubuntu 22.04/24.04 初始化
\`\`\`bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装基础开发工具
sudo apt install -y \\
    build-essential \\
    curl wget vim git \\
    zsh htop tree \\
    unzip zip rar \\
    net-tools

# 安装编译工具链
sudo apt install -y \\
    gcc g++ make cmake \\
    gdb valgrind

# 配置防火墙
sudo ufw enable
sudo ufw allow 22/tcp      # SSH
sudo ufw allow 80/tcp      # HTTP
sudo ufw allow 443/tcp     # HTTPS
sudo ufw allow 3000/tcp    # 开发
sudo ufw allow 8080/tcp    # 开发

# 设置时区
sudo timedatectl set-timezone Asia/Shanghai

# 设置主机名
sudo hostnamectl set-hostname dev-server

# 添加开发用户
sudo useradd -m -s /bin/bash devuser
sudo passwd devuser
sudo usermod -aG sudo devuser
\`\`\`

### CentOS Stream 9 初始化
\`\`\`bash
# 更新系统
sudo dnf update -y

# 安装 EPEL 仓库
sudo dnf install -y epel-release

# 安装基础工具
sudo dnf groupinstall -y "Development Tools"
sudo dnf install -y \\
    curl wget vim git \\
    zsh htop tree \\
    unzip zip \\
    net-tools

# 配置防火墙
sudo firewall-cmd --permanent --add-port=22/tcp
sudo firewall-cmd --permanent --add-port=80/tcp
sudo firewall-cmd --permanent --add-port=443/tcp
sudo firewall-cmd --reload

# SELinux 设置（开发环境建议 permissive）
sudo setenforce 0
sudo sed -i 's/SELINUX=enforcing/SELINUX=permissive/' /etc/selinux/config
\`\`\`

### 配置国内镜像源

#### Ubuntu 阿里云镜像
\`\`\`bash
# 备份原配置
sudo cp /etc/apt/sources.list /etc/apt/sources.list.bak

# 替换为阿里云镜像（Ubuntu 24.04）
sudo tee /etc/apt/sources.list << 'EOF'
deb http://mirrors.aliyun.com/ubuntu/ noble main restricted universe multiverse
deb http://mirrors.aliyun.com/ubuntu/ noble-updates main restricted universe multiverse
deb http://mirrors.aliyun.com/ubuntu/ noble-security main restricted universe multiverse
EOF

sudo apt update
\`\`\`

#### CentOS 阿里云镜像
\`\`\`bash
sudo dnf install -y https://mirrors.aliyun.com/repo/centos9-aliyun.repo
sudo dnf clean all
sudo dnf makecache
\`\`\`

## 🐚 Shell 环境配置

### 切换到 zsh 并安装 Oh My Zsh
\`\`\`bash
# 安装 zsh
sudo apt install -y zsh

# 安装 Oh My Zsh
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"

# 设置默认 shell
chsh -s $(which zsh)

# 安装插件
brew install zsh-autosuggestions zsh-syntax-highlighting

# 创建软链接
ln -s $(brew --prefix)/share/zsh-autosuggestions $ZSH_CUSTOM/plugins/zsh-autosuggestions
ln -s $(brew --prefix)/share/zsh-syntax-highlighting $ZSH_CUSTOM/plugins/zsh-syntax-highlighting
\`\`\`

### ~/.zshrc 配置示例
\`\`\`bash
export ZSH="$HOME/.oh-my-zsh"

# 主题
ZSH_THEME="robbyrussell"

# 插件
plugins=(
    git
    zsh-autosuggestions
    zsh-syntax-highlighting
    docker
    kubectl
    python
    colored-man-pages
    history
    sudo
    command-not-found
)

source $ZSH/oh-my-zsh.sh

# PATH 配置
export PATH="$HOME/.local/bin:$PATH"
export PATH="$HOME/bin:$PATH"

# Python
export PATH="$HOME/.pyenv/bin:$PATH"
eval "$(pyenv init -)"
eval "$(pyenv virtualenv-init -)"

# nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Java
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk
export PATH="$JAVA_HOME/bin:$PATH"

# Maven
export MAVEN_HOME="/opt/apache-maven-3.9.6"
export PATH="$MAVEN_HOME/bin:$PATH"

# Go
export GOROOT=/usr/local/go
export GOPATH=$HOME/go
export PATH=$GOROOT/bin:$GOPATH/bin:$PATH

# Rust
export PATH="$HOME/.cargo/bin:$PATH"

# 别名
alias ll="ls -lah"
alias la="ls -A"
alias gs="git status"
alias gd="git diff"
alias gl="git log --oneline --graph --all"
alias py="python3"
alias py3="python3"
alias pip="pip3"
alias c="clear"
\`\`\`

## 🐍 Python 环境配置

### 系统 Python 开发环境
\`\`\`bash
# Ubuntu
sudo apt install -y \\
    python3 \\
    python3-pip \\
    python3-venv \\
    python3-dev \\
    python3-tk

# CentOS
sudo dnf install -y \\
    python3 \\
    python3-pip \\
    python3-devel

# 设置 python3 为默认 python
sudo update-alternatives --install /usr/bin/python python /usr/bin/python3 1
sudo update-alternatives --install /usr/bin/pip pip /usr/bin/pip3 1

# 验证
python --version
pip --version
\`\`\`

### 使用 pyenv 管理多版本
\`\`\`bash
# 安装编译依赖
# Ubuntu
sudo apt install -y make build-essential libssl-dev zlib1g-dev \\
    libbz2-dev libreadline-dev libsqlite3-dev wget curl llvm \\
    libncursesw5-dev xz-utils tk-dev libxml2-dev libxmlsec1-dev \\
    libffi-dev liblzma-dev

# CentOS
sudo dnf install -y openssl-devel bzip2-devel readline-devel sqlite-devel \\
    xz-devel zlib-devel gcc make

# 安装 pyenv
curl https://pyenv.run | bash

# 安装 Python 版本
pyenv install 3.12.1
pyenv install 3.11.7

# 设置全局版本
pyenv global 3.12.1

# 创建虚拟环境
python -m venv ~/venvs/myproject
source ~/venvs/myproject/bin/activate
\`\`\`

### pip 国内镜像
\`\`\`bash
# 永久配置
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
pip config set global.trusted-host pypi.tuna.tsinghua.edu.cn

# 安装常用包
pip install -U pip setuptools wheel
pip install requests numpy pandas matplotlib flask django fastapi uvicorn
\`\`\`

## 🟢 Node.js 环境配置

### 使用 NodeSource 安装
\`\`\`bash
# Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# 验证
node --version
npm --version
\`\`\`

### 使用 nvm 管理版本（推荐）
\`\`\`bash
# 安装 nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.zshrc

# 安装 Node.js 版本
nvm install 20
nvm install 18
nvm use 20
nvm alias default 20
\`\`\`

### npm 配置
\`\`\`bash
# 淘宝镜像
npm config set registry https://registry.npmmirror.com

# 安装全局工具
npm install -g typescript nodemon pm2 yarn pnpm

# 安装 nrm 管理镜像
npm install -g nrm
nrm ls
nrm use taobao
\`\`\`

## ☕ Java 环境配置

### 安装 OpenJDK 17
\`\`\`bash
# Ubuntu
sudo apt install -y openjdk-17-jdk openjdk-17-jre

# CentOS
sudo dnf install -y java-17-openjdk java-17-openjdk-devel

# 配置环境变量
# 在 ~/.zshrc 中添加：
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
export PATH="$JAVA_HOME/bin:$PATH"

# 验证
java -version
javac -version
\`\`\`

### 安装 Maven
\`\`\`bash
# 下载 Maven
cd /opt
sudo wget https://dlcdn.apache.org/maven/maven-3/3.9.6/binaries/apache-maven-3.9.6-bin.tar.gz
sudo tar -xzf apache-maven-3.9.6-bin.tar.gz
sudo ln -s /opt/apache-maven-3.9.6 /opt/maven

# 配置环境变量
# 在 ~/.zshrc 中添加：
export MAVEN_HOME=/opt/maven
export PATH="$MAVEN_HOME/bin:$PATH"

# 配置阿里云镜像
mkdir -p ~/.m2
cat > ~/.m2/settings.xml << 'EOF'
<settings>
  <mirrors>
    <mirror>
      <id>aliyun</id>
      <mirrorOf>central</mirrorOf>
      <url>https://maven.aliyun.com/repository/central</url>
    </mirror>
  </mirrors>
</settings>
EOF

mvn --version
\`\`\`

### 安装 Gradle
\`\`\`bash
# 下载安装
cd /opt
sudo wget https://services.gradle.org/distributions/gradle-8.5-bin.zip
sudo unzip gradle-8.5-bin.zip
sudo ln -s /opt/gradle-8.5 /opt/gradle

# 配置环境变量
export GRADLE_HOME=/opt/gradle
export PATH="$GRADLE_HOME/bin:$PATH"

gradle --version
\`\`\`

## 🟦 Go 环境配置

### 安装 Go
\`\`\`bash
cd /tmp
wget https://go.dev/dl/go1.22.2.linux-amd64.tar.gz
sudo rm -rf /usr/local/go
sudo tar -C /usr/local -xzf go1.22.2.linux-amd64.tar.gz

# 配置环境变量
# 在 ~/.zshrc 中添加：
export GOROOT=/usr/local/go
export GOPATH=$HOME/go
export PATH=$GOROOT/bin:$GOPATH/bin:$PATH

# 启用 Go modules
go env -w GO111MODULE=on
go env -w GOPROXY=https://goproxy.cn,direct

# 验证
go version
\`\`\`

## 🗄️ 数据库配置

### MySQL 8.0
\`\`\`bash
# Ubuntu
sudo apt install -y mysql-server

# CentOS
sudo dnf install -y mysql-server

# 启动并设置开机自启
sudo systemctl start mysql
sudo systemctl enable mysql

# 安全初始化
sudo mysql_secure_installation

# 配置远程访问
sudo mysql -u root -p
ALTER USER 'root'@'localhost' IDENTIFIED BY 'StrongPassword123!';
CREATE USER 'devuser'@'%' IDENTIFIED BY 'DevPassword123!';
GRANT ALL PRIVILEGES ON *.* TO 'devuser'@'%';
FLUSH PRIVILEGES;
EXIT;

# 修改配置文件允许远程连接
sudo sed -i 's/bind-address.*=.*/bind-address = 0.0.0.0/' /etc/mysql/mysql.conf.d/mysqld.cnf
sudo systemctl restart mysql

# 常用管理命令
sudo systemctl status mysql
sudo systemctl restart mysql
mysql -u devuser -p
\`\`\`

### Redis 7
\`\`\`bash
# 安装
sudo apt install -y redis-server

# 配置
sudo vi /etc/redis/redis.conf
# 修改以下配置：
bind 0.0.0.0
requirepass your_redis_password
maxmemory 256mb
maxmemory-policy allkeys-lru

# 启动
sudo systemctl start redis-server
sudo systemctl enable redis-server

# 连接
redis-cli -a your_redis_password
\`\`\`

### PostgreSQL 16
\`\`\`bash
# 安装
sudo apt install -y postgresql-16

# 启动
sudo systemctl start postgresql
sudo systemctl enable postgresql

# 切换 postgres 用户
sudo -u postgres psql

# 创建用户和数据库
CREATE USER devuser WITH PASSWORD 'DevPassword123!';
CREATE DATABASE devdb OWNER devuser;
GRANT ALL PRIVILEGES ON DATABASE devdb TO devuser;
\`\`\`

## 🐳 Docker 与 Docker Compose

### 安装 Docker
\`\`\`bash
# Ubuntu 官方方式
sudo apt-get update
sudo apt-get install -y ca-certificates curl gnupg

sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

echo \\
  "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \\
  $(. /etc/os-release && echo $VERSION_CODENAME) stable" | \\
  sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin

# CentOS
sudo dnf install -y dnf-plugins-core
sudo dnf config-manager --add-repo https://download.docker.com/linux/centos/docker-ce.repo
sudo dnf install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin

# 启动
sudo systemctl start docker
sudo systemctl enable docker

# 将当前用户加入 docker 组
sudo usermod -aG docker $USER
newgrp docker
\`\`\`

### 配置 Docker 镜像加速器
\`\`\`bash
sudo mkdir -p /etc/docker
sudo tee /etc/docker/daemon.json << 'EOF'
{
    "registry-mirrors": [
        "https://docker.m.daocloud.io",
        "https://dockerproxy.com",
        "https://mirror.ccs.tencentyun.com"
    ],
    "log-driver": "json-file",
    "log-opts": {
        "max-size": "100m",
        "max-file": "3"
    }
}
EOF

sudo systemctl daemon-reload
sudo systemctl restart docker
\`\`\`

### Docker Compose 实战
\`\`\`yaml
# docker-compose.yml - 开发环境示例
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    container_name: dev-mysql
    environment:
      MYSQL_ROOT_PASSWORD: root123
      MYSQL_DATABASE: devdb
      MYSQL_USER: devuser
      MYSQL_PASSWORD: dev123
    ports:
      - "3306:3306"
    volumes:
      - mysql-data:/var/lib/mysql
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    container_name: dev-redis
    command: redis-server --requirepass redis123
    ports:
      - "6379:6379"
    volumes:
      - redis-data:/data
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    container_name: dev-nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/conf.d:/etc/nginx/conf.d
      - ./html:/usr/share/nginx/html
    restart: unless-stopped

  mongodb:
    image: mongo:7
    container_name: dev-mongo
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: mongo123
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db
    restart: unless-stopped

volumes:
  mysql-data:
  redis-data:
  mongo-data:
\`\`\`

### Docker Compose 命令
\`\`\`bash
# 启动所有服务
docker compose up -d

# 查看服务状态
docker compose ps

# 查看日志
docker compose logs -f mysql

# 进入容器
docker compose exec mysql bash

# 停止并删除
docker compose down

# 重建
docker compose up -d --build
\`\`\`

## 🌐 Nginx 配置

### 安装 Nginx
\`\`\`bash
sudo apt install -y nginx

# 启动并开机自启
sudo systemctl start nginx
sudo systemctl enable nginx

# 配置文件结构
# /etc/nginx/
# ├── nginx.conf          # 主配置
# ├── conf.d/             # 额外配置
# ├── sites-available/    # 可用站点
# └── sites-enabled/      # 启用站点（符号链接）
\`\`\`

### 常用 Nginx 配置
\`\`\`nginx
# /etc/nginx/conf.d/dev.conf

# 开发环境反向代理
server {
    listen 80;
    server_name dev.example.com;

    # 日志
    access_log /var/log/nginx/dev_access.log;
    error_log /var/log/nginx/dev_error.log;

    # 静态文件
    location /static/ {
        alias /var/www/static/;
        expires 7d;
    }

    # API 代理
    location /api/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # WebSocket 代理
    location /ws/ {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }

    # 前端开发服务器
    location / {
        proxy_pass http://127.0.0.1:5173;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
\`\`\`

### Nginx 常用命令
\`\`\`bash
# 测试配置
sudo nginx -t

# 重新加载配置
sudo nginx -s reload

# 启动/停止
sudo systemctl start nginx
sudo systemctl stop nginx

# 查看状态
sudo systemctl status nginx
\`\`\`

## 🔒 SSH 安全配置

### SSH 基础安全配置
\`\`\`bash
# 编辑 SSH 配置
sudo vi /etc/ssh/sshd_config

# 推荐配置
Port 2222                    # 修改默认端口
PermitRootLogin no           # 禁止 root 登录
PasswordAuthentication no    # 禁止密码登录
PubkeyAuthentication yes    # 启用公钥认证
MaxAuthTries 3               # 最大尝试次数
ClientAliveInterval 300      # 存活检测间隔
ClientAliveCountMax 2        # 最大存活次数

# 配置公钥认证
mkdir -p ~/.ssh
chmod 700 ~/.ssh
cat id_rsa.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys

# 重启 SSH
sudo systemctl restart sshd
\`\`\`

## 📦 软件包管理速查

### apt 命令速查
\`\`\`bash
# 更新索引
sudo apt update

# 升级系统
sudo apt upgrade -y
sudo apt dist-upgrade -y

# 安装包
sudo apt install -y package1 package2

# 卸载包
sudo apt remove package
sudo apt purge package  # 含配置文件

# 搜索包
apt search keyword

# 查看包信息
apt show package

# 清理
sudo apt autoclean
sudo apt autoremove -y

# 查看已安装包
dpkg -l | grep keyword
\`\`\`

### dnf 命令速查（CentOS/RHEL）
\`\`\`bash
# 基本操作与 apt 类似
sudo dnf install -y package
sudo dnf remove package
sudo dnf search keyword
sudo dnf update -y

# 包组管理
sudo dnf group list
sudo dnf groupinstall "Development Tools"
\`\`\`

## ⚠️ 常见问题排查

### 权限问题
| 问题 | 解决方案 |
|------|----------|
| Permission denied | 检查文件/目录权限，使用 chmod/chown |
| sudo 命令找不到 | 确认用户在 sudo 组 |
| 文件无法删除 | 检查是否被占用，fuser -k 文件 |

### 网络问题
| 问题 | 解决方案 |
|------|----------|
| 无法联网 | 检查 DNS 配置 /etc/resolv.conf |
| 下载速度慢 | 配置国内镜像源 |
| 端口被占用 | ss -tlnp 或 netstat -tlnp 查看 |

### 服务问题
| 问题 | 解决方案 |
|------|----------|
| 服务无法启动 | journalctl -u 服务名 查看日志 |
| 端口冲突 | 修改配置文件或停止冲突服务 |
| 内存不足 | free -m 检查，增加 swap 或优化配置 |

### Docker 问题
| 问题 | 解决方案 |
|------|----------|
| 权限拒绝 | usermod -aG docker $USER，重新登录 |
| 镜像拉取慢 | 配置国内镜像加速器 |
| 容器无法联网 | 检查 Docker 网络配置 |

## ✅ 配置检查清单
- [ ] 系统已更新到最新
- [ ] 国内镜像源已配置
- [ ] zsh + Oh My Zsh 已安装
- [ ] ~/.zshrc 配置完整
- [ ] Python 3.12 + venv 已安装
- [ ] Node.js 20 LTS 已安装
- [ ] JDK 17 已安装并配置
- [ ] Maven 已安装并配置阿里云镜像
- [ ] Git 已配置
- [ ] Docker + Docker Compose 已安装
- [ ] MySQL/Redis 至少安装一种并启动
- [ ] Nginx 已安装并配置
- [ ] 防火墙已配置必要端口
- [ ] SSH 已配置公钥认证

## 🎯 练习任务
1. 在 Ubuntu 上完成全部开发环境搭建，编写一份自动化安装脚本
2. 使用 Docker Compose 搭建 MySQL + Redis + Nginx 三件套
3. 配置 Nginx 反向代理，将 API 请求转发到后端服务
4. 使用 pyenv 管理 Python 版本，创建虚拟环境并安装依赖
5. 配置 SSH 公钥认证，实现免密登录远程服务器
6. 编写 systemd 服务文件，将自定义应用注册为系统服务`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 18,
                tagIds: [176, 165, 166, 179, 180],
                createdAt: Date.now() - 25 * 86400000,
                updatedAt: Date.now() - 25 * 86400000
            },