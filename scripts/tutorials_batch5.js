            {
                id: 1605,
                title: 'Git 完整教程',
                summary: '从零掌握 Git 版本控制：基础命令、分支管理、远程仓库、冲突解决、工作流、撤销操作、高级技巧。',
                content: `# Git 完整教程

## 🎯 学习目标
- 掌握 Git 核心概念：工作区、暂存区、本地仓库、远程仓库
- 熟练使用 Git 基础命令：init、add、commit、push、pull、clone
- 理解分支管理策略，掌握 merge 与 rebase 的区别
- 学会解决合并冲突
- 理解并使用 Git 工作流：Git Flow、GitHub Flow
- 掌握 Git 撤销操作：reset、revert、checkout
- 学会使用 Git 标签、子模块、钩子等高级特性

## 📦 Git 基础概念

### Git 是什么？
Git 是一个分布式版本控制系统，由 Linux 之父 Linus Torvalds 在 2005 年创建。它能够高效地管理从小型到大型项目的所有内容。

### 核心概念
| 概念 | 说明 |
|------|------|
| 工作区（Working Directory） | 你在电脑里能看到的目录 |
| 暂存区（Index/Stage） | 文件修改后通过 git add 放入暂存区 |
| 本地仓库（Repository） | 通过 git commit 把暂存区的内容正式存储到本地的 .git 目录 |
| 远程仓库（Remote） | 托管在 GitHub/GitLab/Gitee 等服务器上的仓库 |

### 状态流转图
\`\`\`
工作区 ──git add──▶ 暂存区 ──git commit──▶ 本地仓库 ──git push──▶ 远程仓库
   │                                                                    ▲
   │ git checkout/restore                                               │ git pull/fetch
   ▼                                                                    │
工作区 ◀──git checkout/restore── 暂存区 ◀──git reset── 本地仓库 ◀──git pull── 远程仓库
\`\`\`

## 🚀 Git 安装与配置

### 安装 Git
\`\`\`bash
# Windows：访问 git-scm.com/download/win
# macOS
brew install git

# Linux (Ubuntu)
sudo apt install -y git

# Linux (CentOS)
sudo dnf install -y git

# 验证
git --version
\`\`\`

### 全局配置
\`\`\`bash
# 用户信息（每个提交都会用到）
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# 默认编辑器
git config --global core.editor "code --wait"

# 差异工具
git config --global diff.tool vscode
git config --global difftool.vscode.cmd "code --wait --diff $LOCAL $REMOTE"

# 合并工具
git config --global merge.tool vscode
git config --global mergetool.vscode.cmd "code --wait $MERGED"

# 查看配置
git config --list
git config user.name
\`\`\`

### 配置 SSH 密钥
\`\`\`bash
# 生成密钥对
ssh-keygen -t ed25519 -C "your@email.com"
# 使用默认路径 ~/.ssh/id_ed25519
# 设置密码短语（推荐）

# 启动 ssh-agent 并添加密钥
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# 复制公钥
# macOS:
pbcopy < ~/.ssh/id_ed25519.pub
# Linux:
cat ~/.ssh/id_ed25519.pub

# 将公钥添加到 GitHub
# GitHub → Settings → SSH and GPG keys → New SSH key

# 测试连接
ssh -T git@github.com
# Hi username! You've successfully authenticated...
\`\`\`

## 🌱 Git 基础命令

### 创建/获取仓库
\`\`\`bash
# 在当前目录创建新仓库
git init

# 克隆远程仓库
git clone https://github.com/user/repo.git
git clone git@github.com:user/repo.git  # SSH 方式

# 克隆到指定目录
git clone https://github.com/user/repo.git my-project
\`\`\`

### 日常工作流
\`\`\`bash
# 查看状态（最常用的命令）
git status

# 添加文件到暂存区
git add filename.txt          # 添加单个文件
git add .                     # 添加所有修改和新增
git add -u                    # 添加修改和删除（不含新文件）
git add *.js                  # 添加所有 .js 文件
git add -i                    # 交互式添加

# 提交到本地仓库
git commit -m "feat: 添加用户登录功能"
git commit -am "快速提交"     # add + commit 合并
git commit --amend            # 修改最近一次提交
git commit --amend -m "新的提交信息"

# 查看差异
git diff                      # 工作区 vs 暂存区
git diff --staged             # 暂存区 vs 最新提交
git diff commit1 commit2      # 两个提交之间的差异
git diff file.txt             # 查看特定文件的修改
\`\`\`

### 远程仓库操作
\`\`\`bash
# 查看远程仓库
git remote -v

# 添加远程仓库
git remote add origin https://github.com/user/repo.git

# 推送到远程
git push origin main
git push -u origin main       # 首次推送，设置上游分支
git push --force              # 强制推送（谨慎使用）

# 从远程拉取
git pull origin main
git pull --rebase             # 使用 rebase 方式拉取

# 抓取更新（不合并）
git fetch origin
git fetch --prune             # 同时清理已删除的远程分支
\`\`\`

### 查看历史
\`\`\`bash
# 查看提交历史
git log
git log --oneline             # 单行显示
git log --graph --oneline     # 图形化显示
git log --all --graph         # 所有分支图形化
git log -n 10                 # 最近 10 条
git log --author="张三"       # 按作者筛选
git log --since="2024-01-01"  # 按时间筛选
git log --grep="fix"          # 按提交信息筛选

# 查看某次提交的详细内容
git show commit-hash
git show commit-hash --stat

# 查看文件的修改历史
git log -p file.txt
git blame file.txt            # 逐行查看谁修改的
\`\`\`

## 🌿 分支管理

### 分支基础
\`\`\`bash
# 查看分支
git branch                    # 本地分支
git branch -r                 # 远程分支
git branch -a                 # 所有分支
git branch -vv                # 详细信息（含最新提交）

# 创建分支
git branch feature-login
git checkout -b feature-login  # 创建并切换
git switch -c feature-login   # 同上（新语法）

# 切换分支
git checkout main
git switch main               # 同上（新语法）

# 重命名分支
git branch -m feature-login feature-auth

# 删除分支
git branch -d feature-login   # 安全删除（已合并才删）
git branch -D feature-login   # 强制删除
git push origin --delete feature-login  # 删除远程分支
\`\`\`

### 合并分支
\`\`\`bash
# 方法1: merge（保留完整历史）
git checkout main
git merge feature-login

# 方法2: rebase（保持线性历史）
git checkout feature-login
git rebase main
# 解决冲突后
git rebase --continue
# 放弃 rebase
git rebase --abort
# 跳过当前提交
git rebase --skip

# 交互式 rebase
git rebase -i HEAD~3
# 可选择 pick/reword/edit/squash/fixup/drop

# 方法3: squash merge（压缩合并）
git merge --squash feature-login
git commit -m "feat: 合并登录功能"
\`\`\`

### merge vs rebase 对比
| 特性 | merge | rebase |
|------|-------|--------|
| 历史记录 | 保留完整分支历史 | 线性干净的历史 |
| 合并提交 | 会产生合并提交 | 不产生合并提交 |
| 已推送提交 | 安全（不改历史） | 危险（改历史） |
| 适用场景 | 公共分支合并 | 个人功能分支整理 |

### 解决合并冲突
当 Git 无法自动合并时会产生冲突：
\`\`\`bash
# 1. 手动解决冲突
git merge feature-login
# Auto-merging file.txt...
# CONFLICT (content): Merge conflict in file.txt

# 2. 打开冲突文件，你会看到：
# <<<<<<< HEAD
# 当前分支的内容
# =======
# 合并分支的内容
# >>>>>>> feature-login

# 3. 手动编辑文件解决冲突
# 移除冲突标记，保留正确的代码

# 4. 标记为已解决
git add file.txt
git commit -m "解决合并冲突"

# 使用图形工具解决（推荐）
git mergetool  # 使用配置的合并工具
\`\`\`

## 🔄 撤销与恢复

### 撤销工作区修改
\`\`\`bash
# 撤销单个文件的修改
git checkout -- file.txt
git restore file.txt           # 新语法

# 撤销所有修改
git checkout .
git restore .

# 撤销指定文件到某个提交
git checkout commit-hash -- file.txt
\`\`\`

### 取消暂存
\`\`\`bash
# 取消暂存单个文件
git reset HEAD file.txt
git restore --staged file.txt  # 新语法

# 取消所有暂存
git reset HEAD
git restore --staged .
\`\`\`

### 撤销提交
\`\`\`bash
# 场景1: 修改了提交内容但还没 push
git commit --amend             # 修改最近一次提交
git commit --amend --no-edit  # 修改提交信息

# 场景2: 撤销最近的提交（保留修改在工作区）
git reset --soft HEAD~1       # 暂存区和工作区不变
git reset --mixed HEAD~1      # 默认，工作区保留修改
git reset --hard HEAD~1      # 工作区也回退（危险！）

# 场景3: 已经 push 的提交，安全撤销
git revert commit-hash        # 创建新的反向提交
git revert HEAD               # 撤销最近一次提交
git revert -n commit-hash     # 不自动提交

# 场景4: 撤销多个连续提交
git revert commit1^..commit3

# 场景5: 回到特定提交
git reset --hard commit-hash  # 危险！会丢失未提交的修改
# 如果已经 push，使用 revert 代替
\`\`\`

### 恢复丢失的提交
\`\`\`bash
# 查看所有操作记录
git reflog

# 找到丢失的提交哈希
# 恢复到该提交
git reset --hard commit-hash

# 恢复某个文件
git checkout commit-hash -- file.txt
\`\`\`

### reset 三个模式对比
| 模式 | HEAD | 暂存区 | 工作区 | 用途 |
|------|------|--------|--------|------|
| --soft | ✅ | ❌ | ❌ | 撤销 commit |
| --mixed | ✅ | ✅ | ❌ | 撤销 commit + add |
| --hard | ✅ | ✅ | ✅ | 完全回退（危险） |

## 🏷️ 标签管理

### 标签基础
\`\`\`bash
# 创建轻量标签
git tag v1.0.0

# 创建附注标签（推荐）
git tag -a v1.0.0 -m "版本1.0.0 正式发布"

# 查看标签
git tag
git tag -l "v1.*"             # 过滤显示
git show v1.0.0               # 查看标签详情

# 打标签到历史提交
git tag -a v0.9.0 commit-hash

# 推送标签
git push origin v1.0.0        # 推送单个
git push origin --tags        # 推送所有标签

# 删除标签
git tag -d v1.0.0             # 删除本地标签
git push origin --delete v1.0.0  # 删除远程标签
\`\`\`

## 🔧 Git 高级技巧

### 储藏工作（stash）
\`\`\`bash
# 储藏当前修改
git stash
git stash save "正在开发登录功能"

# 查看储藏列表
git stash list

# 恢复最近储藏
git stash pop                 # 恢复并删除
git stash apply               # 恢复但不删除

# 恢复指定储藏
git stash pop stash@{1}
git stash apply stash@{1}

# 从储藏中创建分支
git stash branch new-branch stash@{0}

# 删除储藏
git stash drop stash@{0}
git stash clear               # 清空所有储藏
\`\`\`

### 挑选提交（cherry-pick）
\`\`\`bash
# 将某个提交应用到当前分支
git cherry-pick commit-hash

# 挑选多个提交
git cherry-pick commit1 commit2

# 挑选范围
git cherry-pick commit1^..commit3

# 处理冲突
git cherry-pick --continue
git cherry-pick --abort

# 不自动提交
git cherry-pick -n commit-hash
\`\`\`

### 子模块（submodule）
\`\`\`bash
# 添加子模块
git submodule add https://github.com/library/lib.git libs/lib

# 克隆含子模块的仓库
git clone --recursive https://github.com/user/repo.git

# 初始化和更新子模块
git submodule init
git submodule update

# 拉取子模块最新代码
cd libs/lib && git checkout main && git pull
cd ../..
git submodule update
\`\`\`

### 压缩提交（squash）
\`\`\`bash
# 交互式 rebase 压缩多个提交
git rebase -i HEAD~5

# 在打开的编辑器中：
# pick abc1234 第一次提交
# squash def5678 第二次提交（合并到上一个）
# squash ghi9012 第三次提交（合并到上一个）

# 保存后编辑合并后的提交信息
\`\`\`

### 临时保存分支（worktree）
\`\`\`bash
# 创建临时工作目录
git worktree add ../hotfix-branch hotfix
cd ../hotfix-branch
# 完成修复后
cd ../main-repo
git worktree remove ../hotfix-branch
\`\`\`

## 🌊 Git 工作流

### Git Flow
\`\`\`
长期分支：main（生产）、develop（开发）
辅助分支：feature/*、release/*、hotfix/*

工作流程：
1. 从 develop 创建 feature 分支
2. 开发完成后合并回 develop
3. 定期从 develop 创建 release 分支
4. 测试通过后合并到 main 和 develop
5. 紧急修复从 main 创建 hotfix 分支
\`\`\`

### GitHub Flow
\`\`\`
简单工作流：
1. 从 main 创建 feature 分支
2. 在 feature 分支上开发和提交
3. 推送 feature 分支到 GitHub
4. 发起 Pull Request
5. 讨论、审查、CI 检查
6. 合并到 main
7. 部署
\`\`\`

### Fork + PR 工作流
\`\`\`bash
# 1. Fork 仓库到个人账号
# 2. 克隆 Fork 的仓库
git clone git@github.com:your-name/repo.git
cd repo

# 3. 添加上游仓库
git remote add upstream git@github.com:original/repo.git

# 4. 创建功能分支
git checkout -b feature/amazing-feature

# 5. 提交并推送到 Fork
git push origin feature/amazing-feature

# 6. 在 GitHub 上发起 Pull Request

# 7. 同步上游更新
git fetch upstream
git checkout main
git merge upstream/main
git push origin main
\`\`\`

## 📝 提交信息规范（Conventional Commits）

### 格式规范
\`\`\`
<type>(<scope>): <subject>

<body>

<footer>
\`\`\`

### Type 类型
| 类型 | 说明 | 示例 |
|------|------|------|
| feat | 新功能 | feat(auth): 添加微信登录 |
| fix | 修复 bug | fix(api): 修复用户列表排序错误 |
| docs | 文档 | docs(readme): 更新安装说明 |
| style | 格式调整（不影响功能） | style(js): 统一使用单引号 |
| refactor | 重构 | refactor(user): 提取用户服务类 |
| perf | 性能优化 | perf(list): 优化列表渲染性能 |
| test | 添加/修改测试 | test(auth): 添加登录单元测试 |
| build | 构建系统或外部依赖 | build(webpack): 升级 webpack 到 5.x |
| ci | CI 配置 | ci(github): 添加 GitHub Actions |
| chore | 其他杂项 | chore(deps): 更新依赖版本 |

### 提交信息示例
\`\`\`
feat(payment): 支持支付宝支付

- 添加支付宝支付渠道配置
- 实现支付回调通知处理
- 添加支付状态查询接口

Closes #1234
\`\`\`

## 🔐 Git 安全与规范

### .gitignore 配置
\`\`\`gitignore
# 依赖
node_modules/
__pycache__/
*.pyc

# 环境变量
.env
.env.local
.env.*.local

# 日志
*.log
npm-debug.log*

# 操作系统
.DS_Store
Thumbs.db
ehthumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# 构建产物
dist/
build/
*.egg-info/

# 临时文件
*.tmp
*.temp
\`\`\`

### 安全注意事项
1. **永远不要提交密码、密钥** — 使用 .gitignore 和环境变量
2. **使用 GPG 签名提交** — 确保提交来源可信
3. **定期审计权限** — 检查协作者权限
4. **使用 .gitattributes** — 统一行尾符
5. **配置分支保护规则** — 在 GitHub/GitLab 设置

### .gitattributes 配置
\`\`\`gitattributes
* text=auto eol=lf
*.bat text eol=crlf
*.cmd text eol=crlf
*.png binary
*.jpg binary
*.pdf binary
\`\`\`

## ⚠️ 常见问题排查

### 常见错误
| 问题 | 解决方案 |
|------|----------|
| 提交冲突 | 手动解决冲突 → git add → git commit |
| push 被拒绝 | 先 pull (带 --rebase) 再 push |
| 认证失败 | 检查 SSH 密钥配置或切换为 HTTPS + Token |
| 换行符问题 | 配置 core.autocrlf 和 .gitattributes |
| 大文件无法推送 | 使用 Git LFS 或拆分文件 |

### Git LFS（大文件存储）
\`\`\`bash
# 安装 Git LFS
git lfs install

# 跟踪大文件类型
git lfs track "*.psd"
git lfs track "*.zip"
git lfs track "*.mov"

# 查看 LFS 配置
git lfs track

# 推送 LFS 文件
git add .gitattributes
git add large-file.psd
git commit -m "添加设计稿"
git push
\`\`\`

## ✅ 学习检查清单
- [ ] 理解 Git 四个区域（工作区、暂存区、本地、远程）
- [ ] 掌握 git init、add、commit、push、pull、clone
- [ ] 熟练使用 git branch、checkout、merge
- [ ] 理解 merge 与 rebase 的区别
- [ ] 能解决合并冲突
- [ ] 掌握 reset、revert、restore 的使用场景
- [ ] 学会使用 stash、cherry-pick、rebase -i
- [ ] 了解 Git Flow 和 GitHub Flow
- [ ] 掌握 Conventional Commits 提交规范
- [ ] 配置好 .gitignore 和 SSH 密钥

## 🎯 练习任务
1. 创建一个新项目，完整经历 init → add → commit → push 流程
2. 在 GitHub 上 Fork 一个开源项目，提交一个 Pull Request
3. 使用 rebase 整理 5 个杂乱的提交为 3 个有意义的提交
4. 模拟合并场景，手动解决至少 3 种不同类型的冲突
5. 使用 stash 实现"中断当前开发 → 切换分支 → 恢复开发"的流程
6. 使用 Conventional Commits 规范，为你的项目写一个完整的提交历史
7. 配置 Git GPG 签名，实现提交验证`,
                difficulty: 2,
                status: 'PUBLISHED',
                categoryId: 8,
                tagIds: [98, 181, 165],
                createdAt: Date.now() - 20 * 86400000,
                updatedAt: Date.now() - 20 * 86400000
            },