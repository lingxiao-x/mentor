            {
                id: 1602,
                title: 'macOS 开发环境配置',
                summary: '在 macOS 上搭建完整开发环境，涵盖 Homebrew、iTerm2、zsh、Python、Node.js、Java、Docker 等工具链。',
                content: `# macOS 开发环境配置完整指南

## 🎯 学习目标
- 掌握 macOS 开发环境的核心组件安装与配置
- 熟练使用 Homebrew 包管理器
- 配置 iTerm2 + zsh 高效终端环境
- 学会配置 Git、Python、Node.js、Java 等开发工具
- 理解 macOS 特有的开发配置与技巧
- 能够独立搭建完整的 macOS 开发工作站

## 📋 环境总览

### macOS 开发环境组件清单

| 类别 | 工具 | 用途 | 优先级 |
|------|------|------|--------|
| 包管理 | Homebrew | 软件包管理 | ⭐⭐⭐ |
| 终端 | iTerm2 | 增强型终端 | ⭐⭐⭐ |
| Shell | zsh + Oh My Zsh | Shell 环境 | ⭐⭐⭐ |
| 版本控制 | Git | 版本管理 | ⭐⭐⭐ |
| 语言 | Python 3.12 | Python 开发 | ⭐⭐⭐ |
| 语言 | Node.js 20 LTS | Web 开发 | ⭐⭐⭐ |
| 语言 | JDK 17 | Java 开发 | ⭐⭐ |
| IDE | VS Code | 代码编辑器 | ⭐⭐⭐ |
| 容器 | Docker Desktop | 容器化 | ⭐⭐ |
| 数据库 | TablePlus | 数据库 GUI | ⭐⭐ |

## 🍺 Homebrew 安装与配置

### 安装 Homebrew
\`\`\`bash
# 官方安装脚本
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Apple Silicon (M1/M2/M3) 需要额外配置
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"

# Intel Mac 需要配置
echo 'eval "$(/usr/local/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/usr/local/bin/brew shellenv)"
\`\`\`

### 验证与基本使用
\`\`\`bash
# 验证安装
brew --version

# 更新 Homebrew
brew update

# 查看可升级的包
brew outdated

# 升级所有包
brew upgrade

# 搜索、安装、卸载
brew search wget
brew install wget
brew uninstall wget

# 查看包信息
brew info python

# 清理缓存
brew cleanup
\`\`\`

### Homebrew Cask 安装 GUI 应用
\`\`\`bash
# 搜索 GUI 应用
brew search --casks visual-studio-code

# 安装 GUI 应用
brew install --cask visual-studio-code
brew install --cask google-chrome
brew install --cask iterm2
brew install --cask docker
brew install --cask postgres
\`\`\`

### Homebrew 国内镜像配置
\`\`\`bash
# 中科大镜像（Intel Mac）
export HOMEBREW_API_DOMAIN="https://mirrors.ustc.edu.cn/homebrew-bottles/api"
export HOMEBREW_BOTTLE_DOMAIN="https://mirrors.ustc.edu.cn/homebrew-bottles"
export HOMEBREW_BREW_GIT_REMOTE="https://mirrors.ustc.edu.cn/git/homebrew/brew.git"
export HOMEBREW_CORE_GIT_REMOTE="https://mirrors.ustc.edu.cn/git/homebrew/homebrew-core.git"

# 将以上写入 ~/.zshrc
\`\`\`

## 🖥️ iTerm2 + zsh 配置

### 安装 iTerm2
\`\`\`bash
brew install --cask iterm2
\`\`\`

### iTerm2 推荐配置
1. **外观设置**：Preferences → Profiles → Colors → 选择配色方案（推荐 "Solarized Dark" 或 "One Dark"）
2. **字体设置**：Preferences → Profiles → Text → 选择等宽字体（推荐 JetBrains Mono 或 Fira Code）
3. **透明度**：Preferences → Profiles → Window → Transparency 设置为 15-20%
4. **快捷键**：Preferences → Keys → Hotkey → 设置全局快捷键（如 ⌥ Space）
5. **标签页**：Preferences → Appearance → 选择 "Hide tab bar when only one tab"

### JetBrains Mono 字体安装
\`\`\`bash
brew install --cask font-jetbrains-mono
# 或完整家族
brew install --cask font-jetbrains-mono-nerd-font
\`\`\`

### Oh My Zsh 安装
\`\`\`bash
# 安装 Oh My Zsh
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"

# 配置主题
# 编辑 ~/.zshrc，设置 ZSH_THEME
ZSH_THEME="agnoster"  # 推荐主题

# 安装 Powerline 字体（agnoster 主题需要）
brew install --cask font-powerline-symbols

# 安装常用插件
# 编辑 ~/.zshrc 中的 plugins
plugins=(
    git
    zsh-autosuggestions
    zsh-syntax-highlighting
    z
    docker
    kubectl
    python
    vscode
    macos
    colored-man-pages
)

# 安装插件
brew install zsh-autosuggestions zsh-syntax-highlighting z
\`\`\`

### 配置 ~/.zshrc 示例
\`\`\`bash
# Path 配置
export PATH="/opt/homebrew/bin:$PATH"
export PATH="/usr/local/bin:$PATH"

# Java
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export PATH="$JAVA_HOME/bin:$PATH"

# Maven
export MAVEN_HOME="/path/to/apache-maven-3.9.6"
export PATH="$MAVEN_HOME/bin:$PATH"

# Python
export PATH="$HOME/Library/Python/3.12/bin:$PATH"

# nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Go
export GOPATH=$HOME/go
export PATH=$GOPATH/bin:$PATH

# Rust
export PATH="$HOME/.cargo/bin:$PATH"

# Homebrew 国内镜像
export HOMEBREW_API_DOMAIN="https://mirrors.ustc.edu.cn/homebrew-bottles/api"

# 别名
alias ll="ls -lah"
alias la="ls -A"
alias ..="cd .."
alias ...="cd ../.."
alias grep="grep --color=auto"
alias c="clear"

# Git 别名
alias gs="git status"
alias gd="git diff"
alias gc="git commit"
alias gp="git push"
alias gl="git log --oneline --graph --all"

# Python 别名
alias py="python3"
alias pip="pip3"

# NPM 国内镜像
alias npm-cn="npm config set registry https://registry.npmmirror.com"

# 自动补全
autoload -Uz compinit && compinit
\`\`\`

## 🐍 Python 环境配置

### 安装 Python
\`\`\`bash
# 使用 Homebrew 安装
brew install python

# 验证
python3 --version
pip3 --version

# 配置 python 和 pip 命令别名
# 在 ~/.zshrc 中添加：
alias python="python3"
alias pip="pip3"
\`\`\`

### 使用 pyenv 管理多版本（推荐）
\`\`\`bash
# 安装 pyenv
brew install pyenv pyenv-virtualenv

# 配置 ~/.zshrc
export PYENV_ROOT="$HOME/.pyenv"
export PATH="$PYENV_ROOT/bin:$PATH"
eval "$(pyenv init -)"
eval "$(pyenv virtualenv-init -)"

# 安装 Python 版本
pyenv install 3.12.1
pyenv install 3.11.7
pyenv install 3.10.13

# 设置全局版本
pyenv global 3.12.1

# 设置项目版本
cd my-project
pyenv local 3.12.1

# 创建虚拟环境
pyenv virtualenv 3.12.1 my-project-env
pyenv activate my-project-env
pyenv deactivate
\`\`\`

### pip 国内镜像
\`\`\`bash
# 临时使用
pip3 install requests -i https://pypi.tuna.tsinghua.edu.cn/simple

# 永久配置
pip3 config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
pip3 config set global.trusted-host pypi.tuna.tsinghua.edu.cn
\`\`\`

### Conda 安装（数据科学推荐）
\`\`\`bash
# 安装 Miniconda
brew install --cask miniconda

# 初始化
conda init zsh

# 创建环境
conda create -n data-science python=3.12
conda activate data-science
conda install numpy pandas matplotlib jupyter scikit-learn

# 配置国内镜像
conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/free/
conda config --set show_channel_urls yes
\`\`\`

## 🟢 Node.js 环境配置

### 使用 nvm 安装 Node.js
\`\`\`bash
# 安装 nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# 配置 ~/.zshrc（通常自动添加）
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"

# 重新加载配置
source ~/.zshrc

# 安装 Node.js 版本
nvm install 20
nvm install 18

# 切换版本
nvm use 20

# 设置默认版本
nvm alias default 20

# 查看版本
nvm ls
nvm ls-remote
\`\`\`

### npm 配置与常用工具
\`\`\`bash
# 配置国内镜像
npm config set registry https://registry.npmmirror.com

# 安装全局工具
npm install -g typescript nodemon pm2 yarn pnpm http-server

# 安装 npx 工具
npx create-react-app my-app
npx create-next-app my-site
\`\`\`

## ☕ Java 环境配置

### 使用 SDKMAN 管理 Java 版本（推荐）
\`\`\`bash
# 安装 SDKMAN
curl -s "https://get.sdkman.io" | bash
source "$HOME/.sdkman/bin/sdkman-init.sh"

# 列出可用 Java 版本
sdk list java

# 安装 JDK 17
sdk install java 17.0.10-tem

# 安装 JDK 21
sdk install java 21.0.2-tem

# 切换版本
sdk use java 17.0.10-tem

# 设置默认版本
sdk default java 17.0.10-tem
\`\`\`

### 或使用 Homebrew 安装
\`\`\`bash
# 安装 JDK 17
brew install openjdk@17

# 创建符号链接（系统级别）
sudo ln -sfn $(brew --prefix openjdk@17)/libexec/openjdk.jdk /Library/Java/JavaVirtualMachines/openjdk-17.jdk

# 配置 JAVA_HOME
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export PATH="$JAVA_HOME/bin:$PATH"

# 验证
java -version
javac -version
\`\`\`

### Maven 配置
\`\`\`bash
brew install maven

# 配置国内镜像（~/.m2/settings.xml）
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

### Gradle 配置
\`\`\`bash
brew install gradle

# 或使用 Gradle Wrapper（推荐每个项目使用）
gradle wrapper
./gradlew build
\`\`\`

## 🔧 Git 配置

### Git 全局配置
\`\`\`bash
# 基础配置
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# 默认编辑器
git config --global core.editor "code --wait"

# 差异和合并工具
git config --global diff.tool vscode
git config --global difftool.vscode.cmd "code --wait --diff $LOCAL $REMOTE"
git config --global merge.tool vscode
git config --global mergetool.vscode.cmd "code --wait $MERGED"

# 配置别名
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.ca "commit --amend"
git config --global alias.lg "log --oneline --graph --all"
git config --global alias.unstage "reset HEAD --"
git config --global alias.last "log -1 HEAD"

# 拉取配置
git config --global pull.rebase true
git config --global fetch.prune true

# 换行符
git config --global core.autocrlf input
\`\`\`

### SSH 密钥配置
\`\`\`bash
# 生成 SSH 密钥
ssh-keygen -t ed25519 -C "your@email.com"

# 添加到 ssh-agent
eval "$(ssh-agent -s)"
ssh-add --apple-use-keychain ~/.ssh/id_ed25519

# 复制公钥
pbcopy < ~/.ssh/id_ed25519.pub

# 在 GitHub/GitLab 添加后测试
ssh -T git@github.com
\`\`\`

## 🐳 Docker Desktop 配置

### 安装 Docker Desktop
\`\`\`bash
brew install --cask docker

# 打开 Docker Desktop 完成初始化
open -a Docker
\`\`\`

### 配置 Docker
1. Docker Desktop → Settings → General
   - 勾选 "Start Docker Desktop when you log in"
   - 勾选 "Use the new Virtualization framework"
2. Settings → Resources
   - 调整 CPU、内存、磁盘镜像大小
3. Settings → Docker Engine
   - 添加国内镜像：
\`\`\`json
{
    "registry-mirrors": [
        "https://docker.m.daocloud.io",
        "https://dockerproxy.com"
    ]
}
\`\`\`

### Docker 常用命令
\`\`\`bash
# 查看版本
docker version

# 拉取镜像
docker pull nginx:latest

# 运行容器
docker run -d -p 8080:80 --name my-nginx nginx

# 查看容器
docker ps
docker ps -a

# 停止/启动容器
docker stop my-nginx
docker start my-nginx

# 进入容器
docker exec -it my-nginx bash

# 删除容器
docker rm -f my-nginx

# 清理所有无用资源
docker system prune -a
\`\`\`

## 🗄️ 数据库工具

### MySQL
\`\`\`bash
brew install mysql

# 启动服务
brew services start mysql

# 设置密码
mysql_secure_installation

# 连接
mysql -u root -p

# 安装 GUI 工具
brew install --cask tableau
\`\`\`

### PostgreSQL
\`\`\`bash
brew install postgresql@16

# 启动服务
brew services start postgresql@16

# 创建数据库
createdb mydb

# 连接
psql mydb
\`\`\`

### Redis
\`\`\`bash
brew install redis

# 启动服务
brew services start redis

# 连接
redis-cli

# 安装 Redis Insight（GUI）
brew install --cask redis-insight
\`\`\`

### TablePlus（推荐 GUI 工具）
\`\`\`bash
brew install --cask tableplus
\`\`\`

## ⌨️ macOS 开发技巧

### 快捷键
| 快捷键 | 功能 |
|--------|------|
| ⌘ + Space | Spotlight 搜索 |
| ⌃ + Cmd + Space | 字符/emoji 选择器 |
| Cmd + Tab | 切换应用 |
| Cmd + ` | 同一应用内切换窗口 |
| Cmd + ↑ | 回到行首 |
| Cmd + ↓ | 回到行尾 |
| Opt + ←/→ | 按单词移动 |
| Cmd + Delete | 删除到行首 |
| Ctrl + K | 删除到行尾 |

### 显示隐藏文件
\`\`\`bash
# 显示
defaults write com.apple.finder AppleShowAllFiles -bool true
killall Finder

# 隐藏
defaults write com.apple.finder AppleShowAllFiles -bool false
killall Finder
\`\`\`

### 修改截图保存位置
\`\`\`bash
defaults write com.apple.screencapture location ~/Desktop/Screenshots
killall SystemUIServer
\`\`\`

## ⚠️ 常见问题排查

### Homebrew 问题
| 问题 | 解决方案 |
|------|----------|
| brew 命令找不到 | 检查 PATH 配置，Apple Silicon 用 /opt/homebrew/bin |
| 下载速度慢 | 配置国内镜像源 |
| 权限错误 | 检查 /usr/local 或 /opt/homebrew 权限 |
| 依赖冲突 | brew cleanup && brew upgrade |

### Python 问题
| 问题 | 解决方案 |
|------|----------|
| python3 命令找不到 | 确认 alias python=python3 已设置 |
| SSL 证书问题 | 运行 /Applications/Python\\ 3.12/Install\\ Certificates.command |
| pip 安装权限错误 | 使用 virtualenv 或 --user 标志 |

### Node.js 问题
| 问题 | 解决方案 |
|------|----------|
| nvm 命令找不到 | 检查 ~/.zshrc 中 NVM_DIR 配置 |
| npm install 权限错误 | 不要用 sudo，用 nvm 管理版本 |
| Node 版本不一致 | 使用 nvmrc 文件指定版本 |

### Java 问题
| 问题 | 解决方案 |
|------|----------|
| JAVA_HOME 未设置 | export JAVA_HOME=$(/usr/libexec/java_home -v 17) |
| 多个 JDK 版本冲突 | 使用 SDKMAN 或 jenv 管理 |
| Maven 下载慢 | 配置阿里云镜像 |

## ✅ 配置检查清单
- [ ] Homebrew 已安装并正常使用
- [ ] iTerm2 已安装并配置好配色/字体
- [ ] Oh My Zsh 已安装并配置常用插件
- [ ] ~/.zshrc 配置完整且生效
- [ ] Python 3.12 已安装（通过 pyenv 管理多版本）
- [ ] pip 国内镜像已配置
- [ ] Node.js 20 通过 nvm 安装
- [ ] npm 国内镜像已配置
- [ ] JDK 17 已安装并配置 JAVA_HOME
- [ ] Maven 已安装并配置阿里云镜像
- [ ] Git 已配置用户名、邮箱和 SSH 密钥
- [ ] Docker Desktop 已安装并配置镜像加速器
- [ ] MySQL/PostgreSQL/Redis 至少安装一种
- [ ] VS Code 已安装并配置开发插件

## 🎯 练习任务
1. 使用 Homebrew 安装 Python、Node.js、Java，并配置好 PATH
2. 配置 Oh My Zsh，安装至少 5 个插件，自定义提示符
3. 使用 pyenv 安装两个 Python 版本，在不同项目中切换
4. 使用 nvm 管理两个 Node.js 版本，测试 nvmrc 文件
5. 在 Docker Desktop 中运行 MySQL 和 Redis 容器，连接测试
6. 编写一份个人开发环境文档，使用 Markdown 格式记录`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 13,
                tagIds: [178, 165, 166, 179, 180],
                createdAt: Date.now() - 28 * 86400000,
                updatedAt: Date.now() - 28 * 86400000
            },