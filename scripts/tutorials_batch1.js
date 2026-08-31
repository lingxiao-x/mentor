            {
                id: 1601,
                title: 'Windows 开发环境配置',
                summary: '从零开始在 Windows 上搭建完整开发环境，涵盖 WSL2、Git、Python、Node.js、Java 等核心工具链配置。',
                content: `# Windows 开发环境配置完整指南

## 🎯 学习目标
- 掌握 Windows 开发环境的核心组件安装与配置
- 理解并安装 WSL2（Windows Subsystem for Linux）
- 学会配置 Git、Python、Node.js、Java 等常用开发工具
- 掌握环境变量的配置与管理
- 了解 Windows 下常见开发问题的排查与解决
- 能够独立搭建完整的 Windows 开发工作站

## 📋 环境总览

### Windows 开发环境组件清单

| 类别 | 工具 | 用途 | 优先级 |
|------|------|------|--------|
| 系统层 | WSL2 + Ubuntu | Linux 子系统 | ⭐⭐⭐ |
| 系统层 | Windows Terminal | 终端管理 | ⭐⭐⭐ |
| 版本控制 | Git for Windows | 版本管理 | ⭐⭐⭐ |
| 语言 | Python 3.12 | Python 开发 | ⭐⭐⭐ |
| 语言 | Node.js 20 LTS | Web 开发 | ⭐⭐⭐ |
| 语言 | JDK 17 | Java 开发 | ⭐⭐ |
| IDE | VS Code | 代码编辑器 | ⭐⭐⭐ |
| IDE | JetBrains Toolbox | IDE 管理 | ⭐⭐ |
| 数据库 | DB Browser for SQLite | 数据库浏览 | ⭐⭐ |
| 容器 | Docker Desktop | 容器化 | ⭐⭐ |

## 🖥️ WSL2 安装与配置

### 什么是 WSL2？
WSL2（Windows Subsystem for Linux 2）允许在 Windows 上原生运行 Linux，无需虚拟机，性能接近原生。

### 安装 WSL2
\`\`\`powershell
# 以管理员身份运行 PowerShell
wsl --install

# 重启电脑后，首次启动 Ubuntu 会要求设置用户名和密码

# 验证安装
wsl --list --verbose
#  NAME      STATE           VERSION
# * Ubuntu    Running         2

# 设置 WSL2 为默认版本
wsl --set-default-version 2
\`\`\`

### 手动启用 WSL（如果 wsl --install 失败）
\`\`\`powershell
# 启用 WSL 功能
dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart

# 启用虚拟机平台
dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart

# 重启电脑
Restart-Computer

# 下载并安装 WSL2 Linux 内核更新包
# https://wslstorestorage.blob.core.windows.net/wslblob/wsl_update_x64.msi

# 设置 WSL2 为默认版本
wsl --set-default-version 2

# 从 Microsoft Store 安装 Ubuntu
# 打开 Microsoft Store → 搜索 "Ubuntu" → 安装
\`\`\`

### WSL2 常用命令
\`\`\`powershell
# 查看已安装的发行版
wsl --list

# 启动指定发行版
wsl -d Ubuntu

# 关闭所有 WSL 实例
wsl --shutdown

# 将发行版迁移到其他磁盘（解决 C 盘空间不足）
wsl --export Ubuntu D:\backup\ubuntu.tar
wsl --import Ubuntu D:\wsl\Ubuntu D:\backup\ubuntu.tar --version 2

# 设置 WSL 内存限制
# 创建 %USERPROFILE%\\.wslconfig
\`\`\`

### .wslconfig 配置示例
\`\`\`ini
# C:\\Users\\<用户名>\\.wslconfig
[wsl2]
memory=8GB        # 最大内存
processors=4      # 最大 CPU 核心数
swap=4GB          # 交换空间
swapFile=C:\\temp\\wsl-swap.vhdx
localhostForwarding=true

[experimental]
autoMemoryReclaim=gradual    # 自动回收内存
\`\`\`

### 在 WSL2 内安装开发工具
\`\`\`bash
# 进入 WSL2
wsl

# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装基础开发工具
sudo apt install -y build-essential git curl wget vim zip unzip

# 安装 Python 开发环境
sudo apt install -y python3 python3-pip python3-venv python3-dev

# 安装 Node.js（通过 nvm）
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
source ~/.bashrc
nvm install 20
nvm use 20

# 配置 Git
git config --global user.name "YourName"
git config --global user.email "your@email.com"
\`\`\`

### Windows 与 WSL2 文件互通
\`\`\`bash
# 在 WSL2 中访问 Windows 文件
cd /mnt/c/Users/<用户名>/Desktop

# 在 Windows 资源管理器中打开当前 WSL2 目录
explorer.exe .

# 在 WSL2 中调用 Windows 命令
notepad.exe test.txt
code .  # 用 VS Code 打开当前目录
\`\`\`

## 🟢 Windows Terminal 配置

### 安装 Windows Terminal
1. Microsoft Store 搜索 "Windows Terminal" → 安装
2. 或 winget install Microsoft.WindowsTerminal

### 配置 profile.json
\`\`\`json
{
    "defaultProfile": "{你的WSL发行版GUID}",
    "profiles": {
        "list": [
            {
                "guid": "{你的WSL发行版GUID}",
                "name": "Ubuntu",
                "source": "Windows.Terminal.Wsl",
                "colorScheme": "One Half Dark",
                "fontSize": 12,
                "opacity": 90,
                "startingDirectory": "\\\\wsl$\\Ubuntu\\home\\<用户名>"
            },
            {
                "guid": "{PowerShell GUID}",
                "name": "PowerShell",
                "commandline": "%SystemRoot%\\System32\\WindowsPowerShell\\v1.0\\powershell.exe"
            }
        ]
    },
    "schemes": [{
        "name": "One Half Dark",
        "background": "#1E2127",
        "foreground": "#ABB2BF",
        "cursorColor": "#FFFFFF",
        "selectionBackground": "#3E4451",
        "black": "#282C34",
        "red": "#E06C75",
        "green": "#98C379",
        "yellow": "#E5C07B",
        "blue": "#61AFEF",
        "purple": "#C678DD",
        "cyan": "#56B6C2",
        "white": "#ABB2BF",
        "brightBlack": "#5C6370",
        "brightRed": "#E06C75",
        "brightGreen": "#98C379",
        "brightYellow": "#E5C07B",
        "brightBlue": "#61AFEF",
        "brightPurple": "#C678DD",
        "brightCyan": "#56B6C2",
        "brightWhite": "#FFFFFF"
    }]
}
\`\`\`

### Windows Terminal 快捷键
| 快捷键 | 功能 |
|--------|------|
| Ctrl+Shift+T | 新建标签页 |
| Ctrl+Shift+W | 关闭标签页 |
| Alt+Shift++ | 垂直分割面板 |
| Alt+- | 水平分割面板 |
| Ctrl+Shift+P | 命令面板 |
| Alt+左右箭头 | 切换标签页 |
| Ctrl+Shift+F | 查找 |

## 📦 Git for Windows 配置

### 安装 Git
1. 访问 git-scm.com/download/win 下载最新版
2. 或使用 winget：\`winget install Git.Git\`

### 安装选项（推荐配置）
\`\`\`
- 选择 "Git from the command line and also from 3rd-party software"
- 选择 "Use the OpenSSL library"（HTTPS 传输更安全）
- 选择 "Checkout Windows-style, commit Unix-style line endings"
- 选择 "Use Windows' default console window"
- 选择 "Enable file system caching" 和 "Enable Git Credential Manager"
\`\`\`

### Git 全局配置
\`\`\`bash
# 用户名和邮箱
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# 默认编辑器为 VS Code
git config --global core.editor "code --wait"

# 默认合并工具
git config --global merge.tool vscode
git config --global mergetool.vscode.cmd "code --wait $MERGED"

# 默认差异工具
git config --global diff.tool vscode
git config --global difftool.vscode.cmd "code --wait --diff $LOCAL $REMOTE"

# 换行符处理
git config --global core.autocrlf true
git config --global core.safecrlf warn

# 配置别名
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.lg "log --oneline --graph --all"

# 配置 pull 默认行为
git config --global pull.rebase true
\`\`\`

### 配置 SSH 密钥
\`\`\`bash
# 生成 SSH 密钥
ssh-keygen -t ed25519 -C "your@email.com"

# 查看公钥
cat ~/.ssh/id_ed25519.pub

# 将公钥添加到 GitHub/GitLab
# GitHub → Settings → SSH and GPG keys → New SSH key

# 测试连接
ssh -T git@github.com
\`\`\`

## 🐍 Python 环境配置

### 安装 Python
1. 访问 python.org/downloads 下载 Python 3.12+
2. **重要**：安装时必须勾选 "Add Python to PATH"
3. 选择 "Customize installation" 可自定义路径

### 验证安装
\`\`\`cmd
python --version
# Python 3.12.x
pip --version
# pip 24.x
\`\`\`

### 使用 venv 创建虚拟环境
\`\`\`cmd
mkdir MyProject && cd MyProject
python -m venv venv

# 激活虚拟环境
venv\\Scripts\\activate.bat
# 或 PowerShell: venv\\Scripts\\Activate.ps1

# 安装常用包
pip install requests numpy pandas matplotlib flask django

# 保存依赖
pip freeze > requirements.txt

# 退出虚拟环境
deactivate
\`\`\`

### 使用 conda（推荐数据科学场景）
\`\`\`bash
# 安装 Miniconda（更轻量）
# 下载地址：docs.conda.io/en/latest/miniconda.html

# 创建 conda 环境
conda create -n data-science python=3.12
conda activate data-science
conda install numpy pandas matplotlib jupyter

# 配置国内镜像
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/free/
conda config --set show_channel_urls yes
\`\`\`

### pip 国内镜像配置
\`\`\`bash
# 临时使用
pip install django -i https://pypi.tuna.tsinghua.edu.cn/simple

# 永久配置
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
pip config set global.trusted-host pypi.tuna.tsinghua.edu.cn
\`\`\`

## 🟢 Node.js 环境配置

### 安装 Node.js（推荐使用 nvm-windows）
1. 访问 github.com/coreybutler/nvm-windows/releases 下载 nvm-setup.exe
2. 安装后在 PowerShell 中使用

### nvm-windows 常用命令
\`\`\`powershell
# 安装指定版本
nvm install 20.11.0
nvm install 18.19.0

# 切换版本
nvm use 20.11.0

# 查看已安装版本
nvm list

# 查看可安装版本
nvm list available

# 卸载指定版本
nvm uninstall 18.19.0
\`\`\`

### 配置 npm 国内镜像
\`\`\`powershell
# 淘宝镜像
npm config set registry https://registry.npmmirror.com

# 验证
npm config get registry

# 安装常用全局工具
npm install -g typescript nodemon pm2 yarn
\`\`\`

### 创建第一个 Node.js 项目
\`\`\`bash
mkdir my-app && cd my-app
npm init -y
npm install express
npm install -D nodemon

# 创建 index.js
\`\`\`javascript
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.json({ message: 'Hello, Windows Dev!' });
});

app.listen(port, () => {
    console.log(\`Server running at http://localhost:\${port}\`);
});
\`\`\`

# 运行
npx nodemon index.js
\`\`\`

## ☕ Java 环境配置

### 安装 JDK 17（LTS 推荐）
1. 下载 Eclipse Temurin JDK：adoptium.net
2. 或使用 SDKMAN 管理多版本

### 配置环境变量
\`\`\`
JAVA_HOME = C:\\Program Files\\Eclipse Adoptium\\jdk-17.0.9.7-hotspot
Path 添加 %JAVA_HOME%\\bin
\`\`\`

### 验证安装
\`\`\`cmd
java -version
# openjdk version "17.0.9" 2024-01-16
javac -version
# javac 17.0.9
\`\`\`

### 安装 Maven
\`\`\`bash
# 下载 Maven
# dlcdn.apache.org/maven/maven-3/3.9.6/binaries/

# 解压到 C:\\dev\\apache-maven-3.9.6

# 配置环境变量
\`\`\`
MAVEN_HOME = C:\\dev\\apache-maven-3.9.6
Path 添加 %MAVEN_HOME%\\bin
\`\`\`

# 配置国内镜像（%USERPROFILE%\\.m2\\settings.xml）
\`\`\`xml
<settings>
  <mirrors>
    <mirror>
      <id>aliyun</id>
      <mirrorOf>central</mirrorOf>
      <url>https://maven.aliyun.com/repository/central</url>
    </mirror>
  </mirrors>
</settings>
\`\`\`

## 📝 环境变量管理

### Windows 环境变量 GUI 配置
1. 右键 "此电脑" → 属性 → 高级系统设置
2. 点击 "环境变量" 按钮
3. 在 "用户变量" 或 "系统变量" 中新建/编辑

### 常用环境变量
| 变量名 | 示例值 | 说明 |
|--------|--------|------|
| JAVA_HOME | C:\\Program Files\\Java\\jdk-17 | JDK 根目录 |
| PYTHON_HOME | C:\\Python312 | Python 安装路径 |
| NODE_HOME | C:\\Program Files\\nodejs | Node.js 路径 |
| MAVEN_HOME | C:\\dev\\apache-maven-3.9.6 | Maven 路径 |
| GRADLE_HOME | C:\\dev\\gradle-8.5 | Gradle 路径 |
| Path | 添加各工具的 bin 目录 | 系统 PATH |

### PowerShell 中快速配置
\`\`\`powershell
# 设置用户环境变量
[Environment]::SetEnvironmentVariable("JAVA_HOME", "C:\\Program Files\\Java\\jdk-17", "User")

# 添加到 PATH
$currentPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", $currentPath + ";%JAVA_HOME%\\bin", "User")

# 刷新当前会话的环境变量
$env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
\`\`\`

## 🐳 Docker Desktop 配置

### 安装 Docker Desktop
1. 访问 docker.com/products/docker-desktop 下载
2. 安装时确保已启用 WSL2

### 配置 Docker 使用 WSL2 后端
1. 打开 Docker Desktop
2. Settings → General → 勾选 "Use the WSL 2 based engine"
3. Settings → Resources → WSL Integration → 选择要集成的发行版

### 配置镜像加速器
1. Settings → Docker Engine
2. 添加国内镜像源：
\`\`\`json
{
    "registry-mirrors": [
        "https://docker.m.daocloud.io",
        "https://dockerproxy.com",
        "https://mirror.ccs.tencentyun.com"
    ]
}
\`\`\`

### 验证 Docker
\`\`\`bash
docker version
docker run hello-world
\`\`\`

## ⚠️ 常见问题排查

### Python 安装后命令找不到
| 问题 | 解决方案 |
|------|----------|
| python 命令不存在 | 重装时勾选 "Add Python to PATH"，或手动添加 PATH |
| pip 命令不存在 | 使用 python -m pip 代替 pip |
| 多个 Python 版本冲突 | 使用 py -3.12 明确指定版本 |

### Git 相关问题
| 问题 | 解决方案 |
|------|----------|
| 中文乱码 | 配置 git config --global core.quotepath false |
| 换行符问题 |  autocrlf 设置为 true |
| SSH 连接失败 | 检查 ~/.ssh 权限，重新生成密钥 |

### WSL2 问题
| 问题 | 解决方案 |
|------|----------|
| WSL2 无法启动 | 确认虚拟机平台功能已启用 |
| 内存占用过高 | 配置 .wslconfig 限制内存 |
| 文件操作慢 | 避免在 /mnt/c 中进行大量 IO 操作 |

### Node.js 问题
| 问题 | 解决方案 |
|------|----------|
| npm install 权限错误 | 不要用管理员权限运行 nvm，重置 nvm |
| 模块下载慢 | 切换到淘宝镜像 |
| 端口被占用 | netstat -ano 查找占用进程 |

## ✅ 配置检查清单
- [ ] WSL2 已安装并正常运行 Ubuntu
- [ ] Windows Terminal 已配置并设置默认 profile
- [ ] Git for Windows 已安装并配置用户名/邮箱
- [ ] SSH 密钥已生成并添加到 GitHub
- [ ] Python 3.12 已安装并添加到 PATH
- [ ] Python 虚拟环境创建和使用正常
- [ ] Node.js 20 LTS 通过 nvm 安装
- [ ] npm 国内镜像已配置
- [ ] JDK 17 已安装并配置 JAVA_HOME
- [ ] Maven 已安装并配置阿里云镜像
- [ ] VS Code 已安装并配置 C/C++/Python 插件
- [ ] Docker Desktop 已安装并使用 WSL2 后端
- [ ] 环境变量已正确配置

## 🎯 练习任务
1. 在 WSL2 中创建一个 Python 项目，使用 venv 管理依赖，创建 requirements.txt
2. 配置 Git 的 VS Code 作为 merge/diff 工具，测试解决冲突
3. 使用 nvm 安装两个不同版本的 Node.js，实现版本切换
4. 用 JDK 17 和 Maven 创建一个 Spring Boot 项目并运行
5. 在 Docker Desktop 中拉取 nginx 镜像，创建容器并配置端口映射
6. 编写一份个人开发环境文档，记录所有工具的版本和配置`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 13,
                tagIds: [177, 165, 166, 179, 180],
                createdAt: Date.now() - 30 * 86400000,
                updatedAt: Date.now() - 30 * 86400000
            },